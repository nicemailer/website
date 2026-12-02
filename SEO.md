# Plan d'amélioration du référencement (SEO) — nicemailer.org

Ce document synthétise l'audit SEO du site et les actions recommandées, classées par priorité.

## État des lieux

Les fondations techniques actuelles sont déjà très solides :

- Site statique Astro rapide, zéro script tiers, polices auto-hébergées, zéro cookie/pisteur.
- Balises `canonical` et `hreflang` (`en`, `fr`, `x-default`) cohérentes dans le HTML (`src/layouts/Base.astro`) et le sitemap (`src/pages/sitemap.xml.ts`).
- Fichier `public/robots.txt` pointant vers `https://nicemailer.org/sitemap.xml`.
- Balises Open Graph et Twitter Card bilingues avec visuels dédiés (`og.png`, `og-fr.png`).
- Données structurées JSON-LD (`SoftwareApplication` et `FAQPage`) sur la page d'accueil (`src/components/Home.astro`).
- Images converties en WebP multi-tailles (`srcset`, `width`/`height`, `loading="lazy"`, `fetchpriority="high"` sur le hero).
- Flux RSS des versions (`/changelog.xml`).

---

## 1. Quick wins techniques & On-Page (dans le code)

### Balises `<title>` et `<meta name="description">`

- [x] **Raccourcir le `<title>` français** (`src/i18n/fr.ts`, ligne 6)
  - Actuel : `NiceMailer : client mail rapide et libre pour Mac` (49 caractères).
- [x] **Affiner `<title>` et `description` anglais** (`src/i18n/en.ts`, lignes 5–7)
  - `<title>` : `NiceMailer: fast, open-source email client for Mac` (50 caractères).
  - `meta description` ramenée à 139 caractères (≤ 155 car.).
- [x] **Corriger la `meta description` dupliquée sur l'index de la documentation** (`src/components/DocPage.astro`, ligne 24)
  - `/docs/` et `/fr/docs/` reprennent actuellement `s.meta.description` (identique à la page d'accueil) au lieu d'utiliser `s.docs.lead`.
- [x] **Enrichir les `<title>` des pages secondaires et de la documentation** (`src/components/ContentPage.astro`, `src/components/DocPage.astro`, frontmatter de `src/content/`)
  - Champ `seoTitle` optionnel ajouté dans `src/content.config.ts` et renseigné (EN + FR) sur `features`, `privacy`, `app-passwords`, `moving-to-nicemailer`, `ai`, `keyboard`, `search`, `workflow`, `your-data` sans modifier les `<h1>` ni la barre latérale.

### Structure sémantique (`<h1>` / `<h2>`) de la page d'accueil

- [x] **Injecter des mots-clés métier dans le `<h1>` et les `<h2>`** (`src/components/Home.astro`, `src/i18n/fr.ts`, `src/i18n/en.ts`)
  - Sur-titre discret intégré dans le `<h1>` (*« Client mail libre pour Mac »* / *« Free, open-source email client for Mac »*), tout en conservant les `<h2>` courts (*« Rapide »*, *« Reposant »*, *« Sécurisant »*).

### Données structurées (JSON-LD)

- [x] **Enrichir `SoftwareApplication` sur la page d'accueil** (`src/components/Home.astro`)
  - Ajouter `image` et `screenshot` (URL absolue d'une capture d'écran principale ou de `og.png` / `og-fr.png`).
  - Ajouter un nœud `WebSite` lié dans `@graph`.
  - Adapter `priceCurrency` (`EUR` en français) et traduire `operatingSystem` sur `/fr/`.
- [x] **Ajouter `BreadcrumbList` et `TechArticle`** sur les pages de documentation (`src/components/DocPage.astro`) et les pages de contenu (`src/components/ContentPage.astro`).
- [x] **Exposer les vidéos de démonstration via `VideoObject`** (`src/components/DemoVideo.astro`)
  - Les vidéos MP4 sont actuellement référencées dans un attribut `data-videos` et chargées en JavaScript dans un `<dialog>` : Googlebot ne les indexe pas.
  - Ajouter un JSON-LD `VideoObject` (`name`, `description`, `thumbnailUrl`, `contentUrl`, `uploadDate`) pour chaque vidéo présentée sur la page d'accueil.

### Détails techniques complémentaires

- [x] **Ajouter `<lastmod>` dans `src/pages/sitemap.xml.ts`**
  - Indiquer la vraie date de modification (ex. date du dernier commit Git du fichier source) pour éviter de signaler des changements fictifs lors des builds quotidiens.
- [x] **Ajouter `og:locale:alternate`** dans `src/layouts/Base.astro` (en complément de `og:locale`).
- [x] **Ajouter un fichier `public/llms.txt`**
  - Résumé structuré en Markdown présentant NiceMailer, ses fonctionnalités clés, sa compatibilité (macOS 14+, Apple Silicon, IMAP, AGPLv3, MCP) et les liens vers les pages principales et la documentation, pour faciliter la reprise par les moteurs IA (ChatGPT, Perplexity, Claude).
- [ ] **Surveiller la redirection JS `/` → `/fr/`** (`src/layouts/Base.astro`, lignes 97–116)
  - Vérifier dans la Search Console que l'inspection d'URL de `/` reste bien indexée en anglais et ne provoque pas d'anomalie de crawl.

---

## 2. Stratégie de contenu (le levier principal)

Le SEO technique seul ne suffit pas à positionner un site de ~16 pages sur des requêtes génériques très concurrentielles (*« Mac email client »*, *« client mail Mac »*). NiceMailer possède en revanche des **différenciateurs très nets sur des requêtes à forte intention et faible concurrence**.

### Pages « Alternatives / Comparatifs » (honnêtes et factuelles)

- [x] **Alternative rapide à Apple Mail** : pages dédiées `/apple-mail-alternative/` et `/fr/apple-mail-alternative/` (benchmarks 2 ms sur 400 000 mails, rendu des conversations, gestion des pièces jointes, import `mbox` et bibliothèque Apple Mail, FAQ + JSON-LD, maillage interne footer/doc/sitemap/llms.txt).
- [x] **Alternative open source à HEY (Screener / Quarantaine en IMAP)** : pages dédiées `/hey-alternative/` et `/fr/hey-alternative/` (Quarantaine/Paperwork/Newsletter en IMAP, anti-phishing, Todo/Waiting, import `mbox` depuis HEY, FAQ + JSON-LD, maillage interne footer/doc/sitemap/llms.txt).
- [x] **Alternative gratuite et locale à Superhuman, Mimestream ou Spark sur Mac** : pages dédiées `/superhuman-mimestream-spark-alternative/` et `/fr/superhuman-mimestream-spark-alternative/` (100 % clavier Vim, 2 ms, zéro abonnement, stockage local sans serveur cloud tiers, comparatif 4 colonnes, FAQ + JSON-LD, maillage interne footer/doc/sitemap/llms.txt).
- [x] **Alternative native à Thunderbird sur Mac** : pages dédiées `/thunderbird-alternative/` et `/fr/thunderbird-alternative/` (vitesse 2 ms sans compactage, intégration macOS Trousseau/Contacts/Coup d'œil, interface épurée 4 thèmes, tags IMAP compatibles, import `mbox`, FAQ + JSON-LD, maillage interne footer/doc/sitemap/llms.txt).

### Pages ou guides ciblant des besoins précis

- [ ] **Connecter Claude Desktop / Claude Code à ses mails via MCP** (en valorisant davantage `docs/ai/`, requête en forte croissance).
- [ ] **Client mail Mac pilotable entièrement au clavier (raccourcis Vim)**.
- [ ] **Créer des liens permanents (deeplinks) de ses mails vers Obsidian, Notion ou Apple Notes**.
- [ ] **Archiver et sauvegarder ses mails en local sur Mac** (fichiers immuables, Time Machine, import d'archives `mbox` de comptes fermés).

### Articles techniques (aimants à backlinks)

- [x] Publier un premier article de fond (section `/blog/` et `/fr/blog/` avec `BlogPosting` JSON-LD) :
  - [x] *Comment filtrer 400 000 mails en 2 ms sur macOS* (`/blog/filtering-400k-emails-in-2ms/` et `/fr/blog/filtering-400k-emails-in-2ms/`, basé sur `schema.sql`, `queries.rs`, `pool.rs`, `bench.sh` et `volume-test`).
  - [x] *Pourquoi stocker ses mails dans des fichiers immuables en local* (`/blog/immutable-local-email-storage/` et `/fr/blog/immutable-local-email-storage/`, basé sur `stockage-brut.md`, `raw.rs`, `gc.rs`, `ingestion.md` et `backup.md`).
  - [x] *Connecter un agent IA (MCP) à une boîte mail sans compromettre la sécurité (lecture et brouillons uniquement)* (`/blog/secure-mcp-email-agent/` et `/fr/blog/secure-mcp-email-agent/`, basé sur `docs/mcp.md`, `rights.rs`, `signing.rs` et `limits.rs`).

---

## 3. Indexation et visibilité hors-site (compatible « zéro tracking »)

### Outils moteurs de recherche (sans aucun script sur le site)

- [ ] **Google Search Console** : validation via enregistrement **DNS TXT**, soumission de `https://nicemailer.org/sitemap.xml`, suivi des requêtes et de l'indexation EN/FR.
- [ ] **Bing Webmaster Tools** : validation via **DNS TXT** également. Indispensable car l'index Bing alimente **DuckDuckGo, Ecosia et ChatGPT Search**, très utilisés par un public soucieux de sa vie privée.

### Backlinks et écosystème

- [ ] **Dépôt GitHub (`nicemailer/nicemailer`)** : vérifier que l'URL du site (`https://nicemailer.org`) est définie dans les métadonnées du repo et ajouter des topics pertinents (`macos`, `email-client`, `imap`, `open-source`, `privacy`, `vim`, `mcp`, `rust`).
- [ ] **Annuaires spécialisés à forte autorité** :
  - **AlternativeTo** (référencer NiceMailer comme alternative à Apple Mail, Thunderbird, Spark, Mimestream, Superhuman, HEY, MailMate).
  - **Framalibre** (très bon levier pour le référencement francophone et les logiciels libres).
  - Listes GitHub curatées : **Awesome-Mac**, **Awesome-Privacy**.
  - **Homebrew Cask** officiel si éligible.
- [ ] **Communautés et presse tech** :
  - International : **Show HN** (Hacker News), Reddit (`r/macapps`, `r/privacy`, `r/selfhosted`, `r/vim`, `r/rust`), newsletters Mac/indie.
  - Francophone : **LinuxFr**, **MacGeneration**, **Korben**.
