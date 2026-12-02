---
title: How we filter 400,000 emails in 2 ms on macOS
seoTitle: "Filtering 400,000 Emails in 2 ms with Rust & SQLite"
description: Architecture, SQLite partial indexes, adaptive query plans, WAL read pool, and reproducible benchmark methodology behind NiceMailer's 2 ms mailbox queries.
date: 2026-11-24
author: Achille Berès
---

NiceMailer's homepage makes two concrete claims: **2 ms** to display a folder even while new mail is downloading, and **2 ms** to show only emails from real people among **400,000 messages**.

Those numbers do not come from loading your entire mailbox into RAM or hiding behind a cloud cache. They come from a set of deliberate storage decisions — and a few very real SQLite pitfalls uncovered by benchmarking against a real mailbox of 400,000 emails (296,000 conversations) on a MacBook Pro M1. Here is how it works in the [source code](https://github.com/nicemailer/nicemailer), and how you can reproduce every measurement yourself.

## 1. Separate hot from cold: two SQLite databases and immutable raw files

The first reason local email clients slow down is mixing list metadata with gigabytes of HTML bodies and full-text search tokens. When the database serving your Inbox weighs 12 GB, every query evicts hot index pages from the OS page cache.

NiceMailer splits local storage into three layers (`docs/backup.md`):

| Store | Contents | Size at 400,000 emails |
| --- | --- | --- |
| `nicemailer.db` | Narrow headers, conversations (`thread`), folders, addresses, tags, groups, drafts, history | **516 MB** |
| `nicemailer_body.db` | Email bodies (`message_body`: plain text and sanitized HTML) and FTS5 index (`message_fts`) | **11.7 GB** |
| `raw.noindex/` | Immutable raw messages, content-addressed by SHA-256 and compressed with zstd | **23 GB** |

Both SQLite files are attached on every connection (`ATTACH DATABASE … AS body`), so queries stay transparent. Yet `nicemailer.db` is only **516 MB** for 400,000 emails: the hot pages of the `thread` indexes stay comfortably warm in macOS's page cache.

Better still, `nicemailer_body.db` is 100% derived from `raw.noindex/` and `nicemailer.db`: you can exclude it from Time Machine and rebuild it completely in the background if needed.

## 2. One writer, a pool of WAL readers

The Rust core (`nicemailer-core`) serves clients (the SwiftUI app, CLI, and MCP server) over a Unix socket in JSON-RPC 2.0. Since SQLite allows one writer at a time anyway, the core keeps **a single writing connection** behind a mutex — which also guarantees that emitted change events match commit order.

Meanwhile, every read query (`list_threads`, `get_thread`, `search`…) runs on a dedicated **read-only connection pool** (`crates/nm-store/src/pool.rs`) with `PRAGMA journal_mode = WAL`:

- Readers never block the writer, and the writer never blocks readers — even when IMAP sync commits batches of 500 messages.
- Every `ReadPool::read` call wraps its work in a read transaction (`BEGIN` … `COMMIT`), ensuring multi-statement views (a page of threads followed by their tags) observe a single consistent snapshot.

That read pool is why Inbox listing averages **2 ms** right in the middle of a 100,000-email initial sync.

## 3. The golden rule of lists: read only `thread` (and its partial indexes)

In a naive email schema, rendering a thread list joins `thread`, `message`, and a `thread_folder` bridge table, then runs a `GROUP BY` and `ORDER BY` over hundreds of thousands of rows.

Since schema version 9 (`specifications/schema.sql`, embedded verbatim at compile time), `thread_folder` is gone. **Every thread list reads the `thread` table alone**, where each conversation carries:

- `folder`: a one-letter role code (`'i'` Inbox, `'t'` Todo, `'w'` Waiting, `'a'` Archive, `'n'` Newsletter, `'p'` Paperwork, `'x'` Junk, `'b'` Banned…);
- four technical flags (`has_sent`, `has_draft`, `has_quarantine`, `has_deleted`);
- write-maintained aggregates (`date_last_received`, `date_last_modified`, `unread_count`, `has_person`).

Each scope has its **own partial indexes** (an all-accounts variant and a single-account variant, each ordered by received date and by modified date):

```sql
-- A real folder (unified across all accounts, or one account)
CREATE INDEX idx_thread_role_received
    ON thread (folder, date_last_received, id);

-- All Mail: everything except Deleted, Junk, and Banned
CREATE INDEX idx_thread_live_received
    ON thread (date_last_received, id)
    WHERE folder NOT IN ('d','x','b');

-- Work: Inbox, Todo, and Waiting together
CREATE INDEX idx_thread_work_received
    ON thread (date_last_received, id)
    WHERE folder IN ('i','t','w');

-- Technical folders: only the conversations that match
CREATE INDEX idx_thread_sent_received
    ON thread (date_last_received, id) WHERE has_sent = 1;
```

One important SQLite subtlety: SQLite only uses a partial index when the query's `WHERE` clause matches the index predicate **syntactically**, not just semantically. In `crates/nm-store/src/queries.rs`, the `ALL_MAIL` and `WORK` constants mirror the schema expressions verbatim; without that dedicated partial index for `Work`, SQLite scanned three ranges of `idx_thread_role_received` and sorted the union.

Two more choices eliminate hidden costs:

- **Cursor pagination (`<date>:<thread_id>`), never `OFFSET`.** `OFFSET 500` still scans and discards 500 rows, and shifts when new mail arrives. A cursor jumps directly to the right B-tree position and stops after 60 rows, regardless of how many accounts you have.
- **No `COUNT(*)` of conversations in the sidebar.** Counting conversations per folder in `list_folders` walked the entire index and took **0.6 to 1.4 s** cold on a real mailbox on every sidebar refresh. The sidebar instead reads write-maintained message and unread counters directly from `folder`.

## 4. Filtering 400,000 emails down to "real people" in 2 ms

Distinguishing human correspondence from automated mail (shops, notifications, newsletters) happens at ingestion from email headers alone (`crates/nm-store/src/sender_kind.rs`), without reading message bodies or calling an AI: `Auto-Submitted`, `List-Unsubscribe`, `Precedence: bulk`, `List-Post`, `X-Mailer`, `In-Reply-To`, whether you ever wrote to that address (`written_to`), public domains, and so on. Ten deterministic rules compute each address's verdict from incremental counters, never re-reading past mail.

*(For databases migrated before this feature existed, a background catch-up pass decompresses only the headers of raw zstd files in parallel: **399,864 emails classified in 22.5 s**.)*

So how does the **Human / Robot** filter run in **2 ms**?

An early prototype built the set of thread IDs holding a human message on every query, which took **30 to 160 ms** on 400,000 emails. Adding a single denormalized bit `thread.has_person` (kept up to date by `refresh_thread` and `senders.rs`) eliminated the set computation completely: the query walks the list's date index and checks `t.has_person = 1` on the fly until it fills a page. Measured on 400,000 emails: **2 ms** — identical to an unfiltered list.

## 5. Two real SQLite traps solved by measurement

### Trap #1: the "Unread" filter (`UnreadPlan`: Walk vs. Set)

Testing `t.unread_count > 0` while walking the date index (`Walk`) stops as soon as it finds a page of 60 unread conversations: instant when you have 50,000 unread emails, but it **walks the entire mailbox to the end** when you have none (**64 ms** across 296,000 conversations).

Conversely, reading unread thread IDs first from the partial index `idx_message_unread` and fetching those threads by primary key (`Set`) costs almost nothing when unread mail is rare, but slows down when tens of thousands of threads must be sorted.

Here are the real measurements recorded in `crates/nm-store/src/queries.rs` (400,000 emails, 296,000 conversations, one page of 50 rows):

| Unread emails in listed folders | `Walk` plan (date index scan) | `Set` plan (`idx_message_unread` partial index) |
| --- | --- | --- |
| 0 | 64 ms | **0.0 ms** |
| 100 | 32 ms | **0.1 ms** |
| 1,000 | 4 ms | **0.7 ms** |
| 5,000 | **0.8 ms** | 7–13 ms |
| 50,000 | **0.1 ms** | 74 ms |
| 150,000 | **0.0 ms** | 145 ms |

Before running an unread query, NiceMailer sums `folder.unread_count` across the **listed folders only** (100 unread emails in your Inbox still leave 0 in Archive): up to `UNREAD_SET_MAX = 2,000`, it runs `Set`; above that, `Walk`. A dedicated test (`both_plans_give_the_same_pages`) verifies that both plans return identical pages across every scope.

### Trap #2: FTS5 and punctuation (`paris.fr` vs. "75016 PARIS / France")

Full-text search runs on FTS5 (in `nicemailer_body.db`), with prefix matching per word and dash exclusions (`-word`). Every attribute filter (sender, recipient, attachments, tag, group, full text) is evaluated **once as a set of thread IDs** through its index — never as a correlated per-row subquery.

However, FTS5 tokenizes on punctuation. A prefix search for `paris.fr` (`"paris.fr"*`) means `"paris"` followed by any word starting with `"fr"`. On a real 400,000-email mailbox, that matched **14,542 emails** — every French postal address reading "75016 PARIS / France" — when only **417 emails** actually contained `paris.fr`.

The fix (`is_literal` and `literal_condition` in `queries.rs`) still uses FTS5 to narrow candidates fast, then adds a `LIKE` confirmation check only for search terms containing punctuation (excluding hyphens and apostrophes, which join normal prose like `follow-up` or `l'eau`).

## 6. Benchmark methodology: three layers of proof

Timing a query once on a developer laptop is not enough: one schema change or new filter can quietly introduce a full table scan. NiceMailer combines three complementary layers of verification.

### Layer 1 — Lock down SQL plans on every `cargo test` (`EXPLAIN QUERY PLAN`)

Wall-clock timing tests in CI are slow and flaky. Instead, `plan_tests` in `crates/nm-store/src/queries.rs` runs `EXPLAIN QUERY PLAN` across **every combination** — every scope, every filter, both sorts (`received` / `modified`), every account scope, with and without a cursor, for both `UnreadPlan` paths — on an **empty database** (no `ANALYZE` statistics).

The test fails immediately if SQLite:

- scans `message` or an entire folder;
- executes a correlated subquery per row;
- or, with no filter criterion, does anything other than walk the exact expected `idx_thread_*` index in a single step with no sort.

### Layer 2 — `make bench`: 26 end-to-end scenarios over the real Unix socket

`scripts/bench.sh` (`make bench`) compiles release binaries, generates 100,000 conversations (or runs against a copy of a real mailbox via `BENCH_DATA_DIR`), starts `nicemailer-core`, and runs **26 real queries** through `nicemailer call list_threads` (biggest folder, sort by modified, all-account archives, Everything, All Mail, frequent word, rare word, domain, negated domain `-@gmail.com`, unread, flagged, attachments, old date ranges, tag, contact…).

Each scenario runs **twice**: pass 1 warms the cache, pass 2 is timed (including ~5 ms of CLI startup overhead). On a real mailbox of 400,000 emails and 296,000 conversations, `make bench` measures **6 to 8 ms** per page without criteria (~2 ms inside the core excluding CLI startup), and **70 ms** for a frequent full-text word.

```sh
git clone https://github.com/nicemailer/nicemailer.git
cd nicemailer
make bench                              # 100,000 generated conversations
THREADS=300000 make bench               # scale up the generated volume
BENCH_DATA_DIR=/path/to/copy make bench # run on a copy of a real mailbox
```

### Layer 3 — `make volume-test`: read latency under live IMAP sync load

To verify that thread lists stay instant *while* the database is writing continuously, `make volume-test` (`crates/nm-daemon/tests/volume_rpc.rs`) syncs 100,000 generated emails from a real Dovecot 2.4 server in Docker while continuously timing Inbox queries in parallel.

Measured on a MacBook (local Dovecot in Docker, 100,000 emails: 60% Inbox, 30% Archive, 10% Sent, 1–6 KB bodies):

| Metric | 100,000-email result |
| --- | --- |
| Headers for all emails (all lists complete) | **20 s** |
| Full sync, bodies included | **728 s** (~140 bodies/s) |
| Peak core memory (RSS) | **289 MB** |
| Inbox list (60 threads) *during* sync | **2 ms avg · 4 ms p99 · 5 ms worst** (2,430 samples) |
| SQLite database (with WAL) / raw store | **807 MB / 390 MB** |
| `nicemailer sync verify --skip-hash` | **0.7 s** |

## Takeaways

Keeping a desktop email client instant on hundreds of thousands of messages does not require an exotic database or cloud infrastructure. **SQLite in WAL mode** behind a Rust core is more than fast enough — provided lists stay pure index walks over a narrow `thread` table, gigabytes of bodies live in a separate database file, bimodal filters like unread switch plans adaptively, and every query plan is enforced in unit tests.

You can inspect every line in the [GitHub repository](https://github.com/nicemailer/nicemailer) (`specifications/schema.sql`, `crates/nm-store/src/queries.rs`, `crates/nm-store/src/pool.rs`, and `scripts/bench.sh`).
