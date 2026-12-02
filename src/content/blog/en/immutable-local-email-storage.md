---
title: Why NiceMailer stores your email in immutable local files
seoTitle: "Immutable Local Email Storage (SHA-256, zstd)"
description: Content-addressed SHA-256 blobs, zstd level 9, macOS F_FULLFSYNC barriers, mmap for 150 MB emails, and lossless reinterpretation in NiceMailer.
date: 2026-11-28
author: Achille Berès
---

Your mailbox is often the most complete record of twenty years of personal and professional life. Yet most email clients treat it either as a disposable cache for a remote server, or pack it into giant monolithic `mbox` files that need regular compaction and get copied over and over by every backup.

In NiceMailer, every received email lives on your Mac as an **immutable raw file, content-addressed by the SHA-256 of its bytes** and compressed with `zstd` (`specifications/stockage-brut.md`). Inspired by Git's object store, this design solves backups, integrity checks, deduplication, and decades of parser improvements in one stroke. Here is how it works in the [source code](https://github.com/nicemailer/nicemailer), along with five very real macOS engineering traps we had to measure and solve.

## 1. One file per email, written once

Inside `~/Library/Application Support/NiceMailer/`, raw messages live in their own directory — whose `.noindex` suffix tells macOS Spotlight to stay out:

```text
~/Library/Application Support/NiceMailer/
  nicemailer.db             ← metadata, folders, conversations, tags (516 MB)
  nicemailer_body.db        ← extracted bodies + FTS5 search index (11.7 GB)
  raw.noindex/              ← original RFC 5322 messages (23 GB at 400,000 emails)
    .tmp/                   ← in-flight writes
    .corrupt/               ← quarantined corrupt blobs
    ab/                     ← first two hex characters of the hash
      abcdef…0123.eml.zst   ← full SHA-256 (64 hex chars), read-only (0400)
```

Three rules govern the store:

1. **The filename is the SHA-256 of the raw received bytes** (no normalization, original CRLF line endings preserved). It depends on neither account, folder, nor flags.
2. **Each file is written once with mode `0400` (read-only) and never modified again.** Marking a message read, moving it, tagging it, or archiving it only ever touches SQLite.
3. **Reading and listing never open raw files.** Everything needed to render a thread or list lives in SQLite. A `.eml.zst` file is only read in three cases: extracting an attachment, reinterpreting the message after a parser improvement (`reindex`), or exporting it (`.eml` or evidence PDF with its `raw_sha256`).

## 2. Five practical benefits

### Truly incremental backups

With a traditional `mbox` file, receiving one new email or compacting a folder mutates a multi-gigabyte file that Time Machine or `rsync` has to handle all over again. With `raw.noindex/`, an email received in 2018 has the exact same file in 2026: every backup copies only the new files added since the last run.

As for SQLite (`docs/backup.md`): `nicemailer.db` (516 MB for 400,000 emails) backs up hot in **2 seconds** via `VACUUM INTO`, while `nicemailer_body.db` (11.7 GB) can be excluded from Time Machine altogether because it is 100% rebuildable from the raw store.

### Free deduplication

The same email living in two folders, arriving on two accounts, or re-imported when an `import-mbox` command runs twice hashes to the same SHA-256: it is stored **once on disk**, while keeping separate `message` rows in SQLite. On a repeated import, bytes are hashed before compressing, so an already-stored message costs zero compression work.

### Your mail survives parser bugs (`reindex`)

Parsing real-world email is a minefield: broken HTML, triple-encoded entities (`&amp;nbsp;`), mangled plain-text parts, new tracking-pixel tricks, or unusual unsubscribe links.

In NiceMailer, `message_body` and the FTS5 index are merely a **derived interpretation**, tagged with `message_body.parser_version` (currently version 11). Whenever the parser improves, the core rereads raw files in the background without asking the IMAP server for anything or blocking the UI. On a real mailbox of **275,000 emails**, a background reinterpretation finishes in under two minutes; and even if an exotic email trips up today's parser, its raw bytes are safely stored for a future version.

### Verifiable integrity and self-healing

Every read (attachment extraction, export, `nicemailer sync verify`) recomputes the SHA-256 on the fly during decompression. If a single bit flipped on disk, the damaged file is moved to `raw.noindex/.corrupt/` for inspection, and for any synced IMAP account the message automatically resets to "headers only" (`body_state = 0`) so the core fetches a clean copy back from the server.

### Readable without NiceMailer twenty years from now

A `.eml.zst` file is not an opaque proprietary format: it is a standard RFC 5322 email compressed with `zstd`. Even if you stop using NiceMailer twenty years from now, `zstd -d` hands back the exact original message byte for byte.

## 3. Five real macOS engineering problems (and their measurements)

Content-addressed storage looks clean on a whiteboard. On a real Mac holding 400,000 emails, five details separate a prototype from a fast, crash-safe store.

### Why `zstd` level 9?

Benchmarked on 300 MB of real emails on a single core (`crates/nm-store/src/raw.rs`):

| `zstd` level | Throughput (1 core) | Size vs. original |
| --- | --- | --- |
| Level 3 | 640 MB/s | 60% |
| **Level 9** | **120 MB/s** | **55%** |
| Level 15 | 18 MB/s | ~55% (negligible gain) |

Raw files are written once and rarely read. Across 10 cores during an `mbox` import, level 9 still compresses faster than the disk reads, shrinking a real **9.7 GB export down to 5.7 GB**.

### The macOS `F_FULLFSYNC` trap: from 22 MB/s to 36 s for 10 GB

So a crash or power cut can never leave a truncated file under a valid hash, every write goes to `.tmp/<random>` followed by an atomic `rename` on the same volume.

On macOS, however, a plain `fsync` hands data to the SSD without flushing the drive's internal cache; only `fcntl(F_FULLFSYNC)` — which Rust's `File::sync_all` calls on Apple platforms — flushes it, costing ~**10 ms serialized by the drive**. Calling `F_FULLFSYNC` per file and per directory capped an `mbox` import at **22 MB/s**.

The fix (`RawStore::barrier`) keeps the exact same durability guarantee: each file gets a plain `fsync` and atomic `rename`, and the core issues **a single `F_FULLFSYNC` per batch of 500 messages**, right before committing the SQLite transaction that records their `raw_blob` rows. No database row can exist without its file on stable storage — with one drive flush per batch instead of two per message.

### Ingesting a 150 MB email within a 26 MB heap ceiling

An IMAP email can weigh 150 MB. The network layer streams it in 1 MB chunks into `RawWriter`, which hashes and compresses straight to `.tmp/` without holding the whole message in memory.

The MIME parser (`mail-parser`) still needs a contiguous view of the uncompressed bytes. `RawWriter` keeps a plain copy:

- **in memory up to 16 MB** (`PLAIN_IN_MEMORY`, covering almost every email);
- **above 16 MB**, in a second temporary file that is **memory-mapped (`mmap`) and immediately unlinked** (the open mapping keeps it alive until parsing ends, crashes leave nothing behind, and macOS pages it outside the heap).

A test with a counting allocator (`crates/nm-store/tests/big_message.rs`) enforces this on every build: streaming, compressing, parsing, and inserting a **150 MB message** (with a 110 MB attachment) raises the process heap by **at most 26 MB**.

### Why one directory level (`ab/`) scales to 10 million emails on APFS

The initial spec planned a second directory level (`ab/cd/`) past 100,000 messages. Before writing that migration, we benchmarked APFS on macOS with 400, 8,000, and 40,000 files in one directory (`docs/ingestion.md`):

- creating a file: **63 µs** in all three cases;
- opening an existing file: **2.3 to 2.8 µs**;
- checking a missing file: **4.6 to 5.3 µs**;
- only listing an entire directory grows (0.4 ms, 4.8 ms, 23 ms), which only the hourly sweep does.

Across 256 directories (`00/` through `ff/`), 40,000 files per directory equals **10 million emails**. A second level would add migration complexity for zero measurable gain, so we skipped it.

### Race-free concurrent garbage collection (`Pin`)

"Immutable" does not mean "forever": once an email is deleted from the server or an account is removed, the hourly garbage collector (`crates/nm-store/src/gc.rs`) deletes unreferenced `raw_blob` rows, their files, and any extracted attachments in `attachments.noindex/<hash>/`.

That creates one classic race: an ingestion sees a blob "already on disk" (deduplication), and before it commits its `message` row, the collector deletes the file it thinks is unreferenced. NiceMailer closes the race with **RAII pins (`Pin` in `raw.rs`)**: the moment a writer creates or finds a blob, its hash is pinned until the SQLite transaction commits (released automatically on `Drop`), and the collector skips all pinned hashes.

Meanwhile, the hourly orphan sweep walks filenames without taking locks, then checks `raw_blob` **in chunks of 500 hashes** along its `WITHOUT ROWID` primary key: 800 queries per hour on 400,000 files instead of 400,000 queries and 400,000 `stat` calls.

## Takeaways

Separating **immutable facts** (`raw.noindex/`), **mutable state** (`nicemailer.db`), and **rebuildable derived views** (`nicemailer_body.db`, `attachments.noindex/`) makes a local email client easier to back up, safer across crashes, and free to improve its parsers for years without ever risking your archive.

The full specification and implementation are open to inspect on [GitHub](https://github.com/nicemailer/nicemailer) (`specifications/stockage-brut.md`, `crates/nm-store/src/raw.rs`, `crates/nm-store/src/gc.rs`, and `docs/backup.md`).
