export type Locale = "en" | "id";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "koda_web_lang";

export function formatReleaseDateLocalized(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function formatReleaseDateTimeLocalized(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const formatted = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }).format(date);
  return `${formatted} WIB`;
}

export const TRANSLATIONS = {
  en: {
    nav: {
      kodaHome: "Koda",
      products: "Products",
      kodaApi: "Koda API",
      kodaDb: "Koda DB",
      kodaTerm: "Koda Term",
      aboutKoda: "About Koda",
      whyKoda: "Why Koda API",
      features: "Features",
      blog: "Blog",
      pricing: "Pricing",
      support: "Support",
      download: "Download",
      docs: "Docs",
      compare: "Compare",
      allVersions: "All Versions",
      otherVersions: "Other Versions",
      downloadBtn: "Download",
      engines: "Engines",
      shortcuts: "Shortcuts",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      languageLabel: "Language",
    },
    footer: {
      tagline: "Lightweight, Local-First Developer Tools Suite",
      products: "Products",
      kodaApi: "Koda API",
      kodaDb: "Koda DB",
      features: "Features",
      blog: "Blog",
      pricing: "Pricing",
      support: "Support",
      download: "Download",
      docs: "Docs",
      compare: "Compare",
      releaseArchive: "Release Archive",
      privacy: "Privacy Policy",
    },
    home: {
      badgeDesktopSuite: "Desktop Suite",
      badgeFallback: "Koda API • Unified API Suite",
      heroTitlePrefix: "The Fast, Local-First",
      heroTitleHighlight: "API Platform",
      heroTitleSuffix: "for Modern Teams",
      heroSubtitlePrefix:
        "Design, mock, test, and debug APIs in one native desktop app —",
      heroSubtitleMiddle: "a Postman alternative that is much lighter, faster, and ",
      heroSubtitleHighlight: "local-first",
      heroSubtitleSuffix: ".",
      ctaDownload: "Download Koda API",
      ctaOtherVersions: "Other Versions",
      trustPlatforms: "macOS, Windows & Linux",
      trustSqlite: "100% Local-First Offline",
      trustImport: "Postman & cURL Import",
      mockupTitle: "Koda API — Production Workspace",
      mockupCollections: "Collections",
      mockupSend: "Send",
      mockupTestsPassed: "Tests (2/2 Passed)",
      heroPreviewCaption: "GitHub REST API Collection • Native Dark Workspace",
      heroPreviewZoom: "Expand preview",
      showcase: {
        badge: "Product Tour",
        title: "See Koda API in Action",
        subtitle:
          "Explore the native desktop interface built for speed, clarity, and distraction-free API workflows.",
        zoomHint: "Click image to zoom",
        closeLightbox: "Close preview",
        previousShot: "Previous screenshot",
        nextShot: "Next screenshot",
        items: [
          {
            id: "request",
            tab: "Request Builder",
            title: "Clean, Responsive Request & Header Inspector",
            description:
              "Organize large Postman or OpenAPI collections with folder search, variable highlighting ({{baseUrl}}), auto-generated header inspection, and instant request execution.",
            image: "/screenshots/request-builder.webp",
            highlights: ["Variable Highlighting", "Auto-Generated Headers", "Collection Search"],
          },
          {
            id: "runner",
            tab: "Collection Runner",
            title: "Visual Test Flow Graph & Load Testing",
            description:
              "Chain requests in custom run orders, switch between Functional and Load Test modes, configure iterations and delays, and monitor live pass/error status in the Test Flow Graph.",
            image: "/screenshots/collection-runner.webp",
            highlights: ["Test Flow Graph", "Functional & Load Mode", "Stop on Non-2xx"],
          },
          {
            id: "mock",
            tab: "Local Mock Server",
            title: "Instant Offline HTTP Mock Server",
            description:
              "Start a local mock server on any port in one click. Serve stubbed endpoints immediately so frontend and backend teams never block each other—no restart needed on edits.",
            image: "/screenshots/local-mock-server.webp",
            highlights: ["Zero-Restart Edits", "Custom Local Port", "100% Offline"],
          },
          {
            id: "protocols",
            tab: "Multi-Protocol",
            title: "REST, GraphQL, gRPC, WebSocket & SSE",
            description:
              "Go beyond standard HTTP. Create and debug GraphQL queries, gRPC services, WebSocket connections, and Server-Sent Events (SSE) inside the exact same workspace.",
            image: "/screenshots/multi-protocol.webp",
            highlights: ["HTTP / REST & GraphQL", "gRPC Support", "WebSocket & SSE"],
          },
          {
            id: "environments",
            tab: "Environments",
            title: "Color-Coded Environments & Variables",
            description:
              "Manage Dev, Staging, and Prod configurations with color themes and scoped variables so you never accidentally fire a destructive request against production.",
            image: "/screenshots/environments.webp",
            highlights: ["Color Themes", "Multi-Environment", "Scoped Variables"],
          },
        ],
      },
      downloadTitleFallback: "Download Koda API",
      releasedOnPrefix: "Released on",
      releasedOnSuffix: "Choose your operating system and architecture",
      downloadSubtitleFallback: "Choose your operating system to download the latest installer.",
      otherVersionsChecksums: "Other versions & checksums",
      detectedOsBadge: "Your OS",
      platformDesc: {
        macos: "Apple Silicon & Intel (.dmg / .pkg)",
        windows: "Windows 10/11 64-bit (.exe / .msi)",
        linux: "Debian/Ubuntu, AppImage & Tarball",
      },
      noPackagesForPlatform: "No packages published for",
      inThisRelease: "in this release.",
      noReleasesPrefix: "No published releases available yet. Check the",
      noReleasesLink: "versions archive",
      noReleasesSuffix: "or try refreshing the page.",
      releaseNotes: "Release Notes",
      whyBadge: "Why Koda API?",
      whyTitle: "Lighter, Offline-Ready, and Complete",
      whySubtitle:
        "Built for developers who want native app speed without giving up essential modern API client capabilities.",
      tableAspect: "Aspect",
      tableKoda: "Koda API",
      tableElectron: "Traditional API Clients",
      mobileElectronLabel: "Others",
      comparisonRows: [
        {
          feature: "Performance & Footprint",
          koda: "Native desktop app (< 20 MB idle RAM, instant startup)",
          traditional: "Browser-wrapped desktop app (heavy on RAM)",
        },
        {
          feature: "Offline Mode & Storage",
          koda: "Local-first storage, 100% usable offline",
          traditional: "Cloud-first, many features locked without login",
        },
        {
          feature: "Mock Server & Test Runner",
          koda: "Built into desktop with no artificial limits",
          traditional: "Quota-limited / paid per seat",
        },
        {
          feature: "Collection & cURL Import",
          koda: "Direct Postman & cURL support",
          traditional: "Available",
        },
        {
          feature: "Team Collaboration",
          koda: "Optional & controlled workspace sync",
          traditional: "Mandatory cloud sync",
        },
      ],
      featuresTitle: "One Suite for the Entire API Lifecycle",
      featuresSubtitle:
        "From endpoint exploration to automated testing and local mock servers.",
      advantages: [
        {
          title: "Lightweight & Fast Native App (< 20 MB Idle RAM)",
          description:
            "Engineered for native desktop speed — under 20 MB idle RAM usage, instant startup, and responsive even with large JSON payloads.",
        },
        {
          title: "100% Local-First & Offline",
          description:
            "All workspaces, collections, and environments are stored locally on your device. Works 100% offline without forcing cloud login.",
        },
        {
          title: "Built-in Mock Server",
          description:
            "Spin up local mock endpoints in seconds so frontend and backend teams can work in parallel without waiting for APIs to finish.",
        },
        {
          title: "Automated Test Suites & Scripting",
          description:
            "Run pre-request scripts, assertions, and automated test suites right inside your workspace for reliable API contract validation.",
        },
        {
          title: "Postman & cURL Compatible",
          description:
            "Migrate effortlessly: import collections and cURL commands directly into Koda API, or export your requests anytime.",
        },
        {
          title: "Privacy-First & Optional Team Sync",
          description:
            "API secrets and tokens stay safe on your device. When team collaboration is needed, enable encrypted workspace sync via Koda Cloud.",
        },
      ],
      bottomCtaTitle: "Ready to switch to a faster API workflow?",
      bottomCtaSubtitle: "Download Koda API for macOS, Windows, or Linux today.",
      bottomCtaDownload: "Download Latest",
      bottomCtaVersions: "Other Versions",
      pricing: {
        badge: "Pricing",
        title: "Simple, Transparent Pricing",
        subtitle:
          "Start free with 100% local-first offline storage. Upgrade to Pro when you need encrypted cloud sync and team collaboration.",
        monthly: "Monthly",
        yearly: "Yearly",
        saveBadge: "Save 2 Months",
        popularBadge: "Most Popular",
        note: "All prices are in Indonesian Rupiah (IDR). Upgrade directly inside the Koda API desktop app.",
        plans: {
          free: {
            name: "Free",
            badge: "Local-First",
            price: "Rp 0",
            originalPrice: "",
            discount: "",
            period: "Forever",
            description:
              "Offline-first for personal use in 1 default workspace without cloud sync.",
            cta: "Download Free",
            features: [
              "Local Offline Storage (100% Private)",
              "Client-side Zero-Knowledge Encryption",
              "REST, GraphQL, gRPC, WebSocket & SSE",
              "Built-in Local Mock Server & Test Runner",
              "Community Support",
            ],
          },
          pro: {
            name: "Pro",
            badge: "Most Popular",
            monthly: {
              name: "Pro (Monthly)",
              price: "Rp 30.000",
              originalPrice: "Rp 60.000",
              discount: "50% OFF",
              period: "/ month",
              subnote: "Billed monthly • Cancel anytime",
            },
            yearly: {
              name: "Pro (Yearly)",
              price: "Rp 300.000",
              originalPrice: "Rp 720.000",
              discount: "58% OFF",
              period: "/ year",
              subnote: "Save 2 months (pay for 10 months)",
            },
            description:
              "Cloud sync, unlimited workspaces & flexible team collaboration.",
            cta: "Start with Pro",
            features: [
              "Unlimited Team Members & Workspaces",
              "High-speed Cloud Sync",
              "Granular Role-based Access Controls",
              "Client-side RSA-4096 & AES-256 Encryption",
              "Priority Email & Community Support",
            ],
          },
          enterprise: {
            name: "Enterprise",
            badge: "For Organizations",
            price: "Rp 300.000",
            originalPrice: "",
            discount: "",
            period: "/ seat / month",
            subnote: "Minimum 10 seats • Custom billing available",
            description:
              "Dedicated support, custom seat allocations, SLAs, and SSO for larger teams.",
            cta: "Download & Contact Sales",
            features: [
              "Everything in Pro",
              "Custom Seat Allocations (10–1,000 seats)",
              "Dedicated Support Manager",
              "Custom SLAs & Compliance Reports",
              "Custom SSO & Identity Integrations",
            ],
          },
        },
      },
      faqBadge: "FAQ",
      faqTitle: "Frequently Asked Questions",
      faqSubtitle:
        "Direct answers about Koda API architecture, offline storage, supported protocols, and platform compatibility.",
      faqs: [
        {
          question: "What is Koda API?",
          answer:
            "Koda API is a native desktop suite for API development, mocking, and automated testing. It combines request debugging, a local mock server, and an automated test runner in a single lightweight application for macOS, Windows, and Linux.",
        },
        {
          question: "How does Koda API compare to Postman and traditional clients?",
          answer:
            "Unlike heavy browser-wrapped clients that consume lots of RAM and lock many workflows behind cloud logins, Koda API is built as a lightweight native desktop app for lower memory usage and instant startup. It stores data locally and includes built-in mocking and test runners without artificial desktop quotas.",
        },
        {
          question: "Does Koda API work offline without a cloud account?",
          answer:
            "Yes. Koda API is 100% local-first: workspaces, collections, environments, and secrets are stored locally on your device. You can use all core features completely offline without logging in, and enable encrypted Koda Cloud sync only when team collaboration is needed.",
        },
        {
          question: "What API protocols and import formats does Koda API support?",
          answer:
            "Koda API supports REST, GraphQL, gRPC, and WebSocket workflows. Teams migrating from other tools can import Postman collections and cURL commands directly into Koda API and export their requests anytime.",
        },
        {
          question: "Which operating systems does Koda API support?",
          answer:
            "Koda API provides native desktop installers for macOS (Apple Silicon and Intel via .dmg and .pkg), Windows 10/11 64-bit (.exe and .msi), and Linux (Debian/Ubuntu, AppImage, and Tarball).",
        },
      ],
    },
    versions: {
      backToHome: "Back to Home",
      title: "All Koda API Releases",
      subtitlePrefix: "Browse all published versions, changelogs, and installers (",
      totalSingular: "total release",
      totalPlural: "total releases",
      allPlatforms: "All Platforms",
      noReleasesTitle: "No releases found",
      noReleasesSubtitle: "There are no approved releases matching your filter yet.",
      latestBadge: "Latest",
      page: "Page",
      of: "of",
      previous: "Previous",
      next: "Next",
    },
    kodaHub: {
      badge: "Koda API • Native, Local-First Postman Alternative",
      heroTitlePrefix: "The Lightweight",
      heroTitleHighlight: "Postman Alternative,",
      heroTitleSuffix: "Local-First",
      heroSubtitle:
        "Keep your data local and import your Postman collections & cURL directly—no forced cloud login. Built natively with Go + Wails, alongside Koda DB and Koda Term.",
      ctaExploreProducts: "Explore Ecosystem",
      ctaKodaApi: "Download free",
      ctaKodaDb: "Open Koda DB",
      trustNative: "Native Desktop (Go + Wails)",
      trustLocal: "100% Local-First & Private",
      trustOs: "macOS, Windows & Linux",
      aboutBadge: "What is Koda?",
      aboutTitle: "One Ecosystem, Purpose-Built Tools",
      aboutSubtitle:
        "Instead of one bloated all-in-one app or heavy browser tabs, Koda builds focused, ultra-fast native tools that share the same local-first philosophy and clean ergonomics.",
      pillars: [
        {
          title: "Lightweight Native Performance",
          description:
            "Built with Go, Wails, and native system webviews so every Koda app launches instantaneously and consumes a fraction of the RAM used by Electron tools.",
        },
        {
          title: "Local-First by Default",
          description:
            "Your collections, database connections, queries, and credentials stay on your machine—encrypted in your OS keyring or local storage with optional team sync.",
        },
        {
          title: "Keyboard-First Ergonomics",
          description:
            "Designed for developers who live in shortcuts, command palettes, and split views, with environment safety guards for Dev, Staging, and Production.",
        },
      ],
      productsBadge: "Koda Product Suite",
      productsTitle: "Tools Available & In Progress",
      productsSubtitle:
        "Start using Koda API, Koda DB, and Koda Term today—native, local-first tools built for daily dev workflows.",
      statusAvailable: "Available",
      statusOngoing: "On Going",
      exploreProduct: "Explore Product",
      viewReleases: "Releases",
      ongoingNote: "In active development — coming soon",
      products: [
        {
          id: "koda-api",
          name: "Koda API",
          status: "available",
          tagline: "Unified API Development, Mocking & Testing Suite",
          description:
            "Build, mock, test, and debug REST, GraphQL, gRPC, WebSocket, and SSE APIs in a lightweight native desktop app. Includes a local mock server, visual test runner, and Postman/cURL import.",
          highlights: [
            "REST, GraphQL, gRPC, WebSocket & SSE",
            "Built-in Local Mock Server & Test Runner",
            "< 20 MB idle RAM • Local-First Storage",
          ],
          href: "/koda-api",
        },
        {
          id: "koda-db",
          name: "Koda DB",
          status: "available",
          tagline: "Unified Database Studio for Cloud & Local Clusters",
          description:
            "A lightweight, keyboard-first multi-database desktop client and SQL/NoSQL IDE supporting 11 database engines—from PostgreSQL, MySQL, and ClickHouse to MongoDB, Redis, Qdrant, and Elasticsearch.",
          highlights: [
            "11 Engines: SQL, OLAP, Document, Vector & Search",
            "ER Diagram, Schema Diff & Dangerous Query Guard",
            "SSH Tunneling, OS Keyring & PROD Safety Tags",
          ],
          href: "/koda-db",
        },
        {
          id: "koda-term",
          name: "Koda Term",
          status: "available",
          tagline: "Modern Native Terminal & SSH Workspace",
          description:
            "A fast, GPU-friendly terminal and SSH session manager designed to fit seamlessly alongside Koda API and Koda DB with saved host profiles, split panes, and command snippets.",
          highlights: [
            "Native Speed & Low Memory Footprint",
            "SSH Profiles, Split Panes & Command Snippets",
            "Consistent Koda Keyboard-First Experience",
          ],
          href: "/koda-term",
        },
      ],
      ctaBannerTitle: "Ready to upgrade your daily dev stack?",
      ctaBannerSubtitle:
        "Download Koda API, Koda DB, or Koda Term for macOS, Windows, and Linux—free for local-first workflows.",
      ctaBannerApi: "Download Koda API",
      ctaBannerDb: "Download Koda DB",
      ctaBannerTerm: "Download Koda Term",
      forTeamsBadge: "Koda for Teams & Orgs",
      forTeamsTitle: "Local-First for Developers. Ready for Teams.",
      forTeamsSubtitle:
        "Start individually with zero cloud lock-in, and scale to your engineering organization with encrypted sync, environment guards, and consistent native tooling.",
      forTeamsCards: [
        {
          title: "Encrypted Workspace Sync",
          description:
            "Share API collections and environments across your team with optional RSA-4096 & AES-256 end-to-end encrypted Koda Cloud sync.",
        },
        {
          title: "Production Safety Guards",
          description:
            "Color-coded DEV and PROD environment tags, dangerous query interception, and read-only locks prevent accidental production incidents.",
        },
        {
          title: "Cross-Platform Standardization",
          description:
            "Every Koda tool ships natively for macOS (Apple Silicon & Intel), Windows, and Linux with predictable low-memory footprints.",
        },
      ],
    },
    kodaDb: {
      badge: "Koda DB • Unified Database Studio",
      heroTitlePrefix: "Keyboard-First",
      heroTitleHighlight: "Multi-Database Studio",
      heroTitleSuffix: "for Cloud & Local Clusters",
      heroSubtitle:
        "Query, inspect, and edit 11 SQL, OLAP, NoSQL, Vector, and Search engines in one lightweight native desktop app built with Go + Wails v3 and Monaco Editor.",
      ctaDownload: "Download Koda DB",
      ctaGithub: "View on GitHub",
      trustEngines: "11 Database Drivers",
      trustSafety: "PROD/DEV Safety Guards",
      trustSecurity: "SSH Tunnel & OS Keyring",
      enginesBadge: "Supported Engines",
      enginesTitle: "11 Database Engines Out of the Box",
      enginesSubtitle:
        "Connect to relational databases, analytical column stores, document stores, key-value caches, and vector/search engines from one workspace.",
      engines: [
        { name: "PostgreSQL", port: "5432", tag: "SQL", desc: "Multi-schema, pgvector, EXPLAIN ANALYZE, roles & privileges" },
        { name: "MySQL", port: "3306", tag: "SQL", desc: "Multi-database browsing, routines, triggers, EXPLAIN & users" },
        { name: "MariaDB", port: "3306", tag: "SQL", desc: "Full MariaDB dialect formatting, ANALYZE plans & privileges" },
        { name: "SQLite", port: "Local", tag: "SQL", desc: "Zero-config local files, schema designer, DDL & inline editing" },
        { name: "SQL Server", port: "1433", tag: "SQL", desc: "Multi-database & schema browsing, procedures & T-SQL" },
        { name: "Oracle", port: "1521", tag: "SQL", desc: "Schemas, views, materialized views, sequences & PL/SQL" },
        { name: "ClickHouse", port: "9000", tag: "OLAP", desc: "Column-oriented OLAP queries, system catalog & EXPLAIN PIPELINE" },
        { name: "MongoDB", port: "27017", tag: "Document", desc: "BSON schema inference, Mongo Shell methods & pseudo-SQL SELECT" },
        { name: "Redis", port: "6379", tag: "Key-Value", desc: "db0–db15 switcher, RediSearch & vector similarity search" },
        { name: "Qdrant", port: "6333", tag: "Vector", desc: "Collections, vector/payload inspection & REST similarity search" },
        { name: "Elasticsearch", port: "9200", tag: "Search", desc: "Index mappings, REST DSL, native /_sql & pseudo-SQL" },
      ],
      featuresBadge: "Core Capabilities",
      featuresTitle: "Built for Speed, Safety & Clarity",
      featuresSubtitle:
        "Everything you need to explore schemas, run safe queries on production, and edit data without fighting sluggish UI.",
      features: [
        {
          title: "Environment Safety & SSH Tunneling",
          description:
            "Tag connections as Local, DEV, or PROD with color-tinted tabs and confirmation banners. Connect securely via SSH bastion hosts (TOFU known_hosts), SSL/TLS, and OS Keyring secrets.",
        },
        {
          title: "Explorer, ER Diagram & Schema Diff",
          description:
            "Group connections in color-coded folders, filter visible databases, inspect or alter table structures, visualize foreign keys in an interactive ER Diagram, and generate Schema Diff migration SQL.",
        },
        {
          title: "Intelligent Query Console",
          description:
            "Context-aware SQL autocomplete, dynamic parameter binding (:param, $1, ?), Dangerous Query Guard for UPDATE/DELETE without WHERE, manual Tx control (Commit/Rollback), and EXPLAIN plans.",
        },
        {
          title: "High-Performance Data Grid",
          description:
            "Pagination (10–5000 rows), inline cell editing with DML SQL preview before applying, Value Viewer for JSON/long text, and Copy As CSV, JSON, INSERT, UPDATE, or UPSERT.",
        },
        {
          title: "Workspaces & Portable Backup",
          description:
            "Save and switch between tab/console workspace sessions, and export or import settings, folders, and connections as portable JSON backups.",
        },
        {
          title: "Keyboard-First Workflow",
          description:
            "Search Everywhere (Ctrl+P), Execute Query (Ctrl+Enter), Apply Staged Changes (Ctrl+S), Format SQL (Shift+Alt+F), and built-in interactive User Guide (Ctrl+H).",
        },
      ],
      shortcutsBadge: "Keyboard-First",
      shortcutsTitle: "Essential Shortcuts",
      shortcuts: [
        { keys: "Ctrl + P / ⌘P", action: "Search Everywhere" },
        { keys: "Ctrl + Enter / ⌘Enter", action: "Execute Query at Cursor" },
        { keys: "Ctrl + S / ⌘S", action: "Apply Staged Grid Changes" },
        { keys: "Shift + Alt + F", action: "Format SQL Code" },
        { keys: "Ctrl + T / ⌘T", action: "Toggle Value Viewer" },
        { keys: "Ctrl + H / ⌘H", action: "Open Interactive User Guide" },
      ],
      downloadTitle: "Download Koda DB",
      downloadSubtitle:
        "Native desktop installers for macOS, Windows, and Linux are published via Koda Releases.",
      downloadButton: "Download Latest Release",
      downloadAllReleases: "All GitHub Releases",
      lastUpdated: "Last updated: December 17, 2026",
      compareBadge: "Comparison",
      compareTitle: "Koda DB vs. Traditional Database Clients",
      compareSubtitle:
        "Built with Go + Wails v3 for native speed, safety guards, and 11-engine coverage without JVM or Electron bloat.",
      compareColumns: {
        aspect: "Aspect",
        kodaDb: "Koda DB",
        others: "DBeaver / Heavy GUIs",
      },
      compareRows: [
        {
          aspect: "Architecture & Speed",
          kodaDb: "Native Go + Wails v3 desktop app, instant startup",
          others: "JVM or Electron-based, slower startup & high RAM",
        },
        {
          aspect: "Engine Coverage",
          kodaDb: "11 engines (SQL, ClickHouse, MongoDB, Redis, Qdrant, Elasticsearch)",
          others: "Often requires paid Pro tier for NoSQL / Vector / OLAP",
        },
        {
          aspect: "Production Safety",
          kodaDb: "PROD/DEV color-coded tabs + Dangerous Query Guard + SSH TOFU",
          others: "Basic connection coloring or manual confirmation",
        },
        {
          aspect: "Storage & Privacy",
          kodaDb: "100% local-first with OS Keyring secrets",
          others: "Varies; cloud-first tools require account login",
        },
      ],
      faqBadge: "FAQ",
      faqTitle: "Frequently Asked Questions",
      faqSubtitle: "Common questions about Koda DB engines, offline privacy, and pricing.",
      faqs: [
        {
          question: "What database engines does Koda DB support?",
          answer:
            "Koda DB supports 11 engines out of the box: PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, ClickHouse, MongoDB, Redis, Qdrant, and Elasticsearch.",
        },
        {
          question: "Does Koda DB work 100% offline without a cloud account?",
          answer:
            "Yes. Koda DB is local-first: connection profiles, SSH tunnel settings, and workspaces are stored locally on your machine with secrets protected by your OS Keyring.",
        },
        {
          question: "How does Koda DB protect production databases from accidental edits?",
          answer:
            "Connections can be tagged as Local, DEV, or PROD with color-tinted tabs, confirmation banners, a Dangerous Query Guard that warns on UPDATE/DELETE without WHERE, and DML SQL previews before applying inline grid edits.",
        },
        {
          question: "Which operating systems does Koda DB support?",
          answer:
            "Koda DB provides native desktop installers for macOS (Apple Silicon & Intel), Windows 10/11 64-bit, and Linux.",
        },
        {
          question: "How much does Koda DB cost?",
          answer:
            "Koda DB is free (Rp 0 forever) for local-first workflows. Upgrading to Koda Pro (Rp 30.000/month or Rp 300.000/year) unlocks all 11 engines, encrypted cloud sync, and team collaboration.",
        },
      ],
    },
  },
  id: {
    nav: {
      kodaHome: "Koda",
      products: "Produk",
      kodaApi: "Koda API",
      kodaDb: "Koda DB",
      kodaTerm: "Koda Term",
      aboutKoda: "Tentang Koda",
      whyKoda: "Kenapa Koda API",
      features: "Fitur",
      blog: "Blog",
      pricing: "Harga",
      support: "Bantuan",
      download: "Unduh",
      docs: "Dokumentasi",
      compare: "Perbandingan",
      allVersions: "Semua Versi",
      otherVersions: "Versi Lain",
      downloadBtn: "Unduh",
      engines: "Engine",
      shortcuts: "Shortcut",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
      languageLabel: "Bahasa",
    },
    footer: {
      tagline: "Suite Tool Developer Ringan & Local-First",
      products: "Produk",
      kodaApi: "Koda API",
      kodaDb: "Koda DB",
      features: "Fitur",
      blog: "Blog",
      pricing: "Harga",
      support: "Bantuan",
      download: "Unduh",
      docs: "Dokumentasi",
      compare: "Perbandingan",
      releaseArchive: "Arsip Rilis",
      privacy: "Kebijakan Privasi",
    },
    home: {
      badgeDesktopSuite: "Desktop Suite",
      badgeFallback: "Koda API • Suite API Terpadu",
      heroTitlePrefix: "Platform API",
      heroTitleHighlight: "Cepat & Local-First",
      heroTitleSuffix: "untuk Tim Modern",
      heroSubtitlePrefix:
        "Design, mock, test, dan debug API dalam satu aplikasi desktop native —",
      heroSubtitleMiddle: "alternatif Postman yang jauh lebih ringan, cepat, dan ",
      heroSubtitleHighlight: "aman secara lokal",
      heroSubtitleSuffix: ".",
      ctaDownload: "Download Koda API",
      ctaOtherVersions: "Versi Lainnya",
      trustPlatforms: "macOS, Windows & Linux",
      trustSqlite: "100% Local-First Offline",
      trustImport: "Import Postman & cURL",
      mockupTitle: "Koda API — Production Workspace",
      mockupCollections: "Collections",
      mockupSend: "Send",
      mockupTestsPassed: "Tests (2/2 Passed)",
      heroPreviewCaption: "Koleksi GitHub REST API • Workspace Native Gelap",
      heroPreviewZoom: "Perbesar tampilan",
      showcase: {
        badge: "Tur Produk",
        title: "Lihat Koda API Beraksi",
        subtitle:
          "Jelajahi antarmuka desktop native yang dirancang untuk kecepatan, kejelasan, dan alur kerja API tanpa gangguan.",
        zoomHint: "Klik gambar untuk memperbesar",
        closeLightbox: "Tutup pratinjau",
        previousShot: "Screenshot sebelumnya",
        nextShot: "Screenshot berikutnya",
        items: [
          {
            id: "request",
            tab: "Request Builder",
            title: "Request Builder & Inspector Header yang Rapi",
            description:
              "Kelola koleksi Postman atau OpenAPI berukuran besar dengan pencarian folder, highlight variabel ({{baseUrl}}), inspeksi header otomatis, dan eksekusi request instan.",
            image: "/screenshots/request-builder.webp",
            highlights: ["Highlight Variabel", "Header Otomatis", "Pencarian Koleksi"],
          },
          {
            id: "runner",
            tab: "Collection Runner",
            title: "Test Flow Graph Visual & Load Testing",
            description:
              "Rangkai urutan eksekusi request, beralih antara mode Functional dan Load Test, atur iterasi serta delay, dan pantau status pass/error langsung di Test Flow Graph.",
            image: "/screenshots/collection-runner.webp",
            highlights: ["Test Flow Graph", "Mode Functional & Load", "Stop on Non-2xx"],
          },
          {
            id: "mock",
            tab: "Local Mock Server",
            title: "Mock Server HTTP Lokal Secara Offline",
            description:
              "Jalankan mock server lokal di port pilihan Anda dengan satu klik. Sajikan endpoint stub seketika agar tim frontend dan backend bisa bekerja paralel tanpa perlu restart saat ada perubahan.",
            image: "/screenshots/local-mock-server.webp",
            highlights: ["Update Tanpa Restart", "Port Lokal Kustom", "100% Offline"],
          },
          {
            id: "protocols",
            tab: "Multi-Protokol",
            title: "REST, GraphQL, gRPC, WebSocket & SSE",
            description:
              "Lebih dari sekadar HTTP biasa. Buat dan debug query GraphQL, layanan gRPC, koneksi WebSocket, hingga Server-Sent Events (SSE) dalam satu workspace yang sama.",
            image: "/screenshots/multi-protocol.webp",
            highlights: ["HTTP / REST & GraphQL", "Dukungan gRPC", "WebSocket & SSE"],
          },
          {
            id: "environments",
            tab: "Environments",
            title: "Environment & Variabel dengan Tema Warna",
            description:
              "Kelola konfigurasi Dev, Staging, dan Prod dengan tema warna pembeda serta variabel terisolasi agar Anda tidak salah menembak endpoint produksi.",
            image: "/screenshots/environments.webp",
            highlights: ["Tema Warna", "Multi-Environment", "Variabel Terisolasi"],
          },
        ],
      },
      downloadTitleFallback: "Download Koda API",
      releasedOnPrefix: "Dirilis pada",
      releasedOnSuffix: "Pilih sistem operasi dan arsitektur Anda",
      downloadSubtitleFallback: "Pilih sistem operasi Anda untuk mengunduh installer terbaru.",
      otherVersionsChecksums: "Versi lain & checksum",
      detectedOsBadge: "OS Anda",
      platformDesc: {
        macos: "Apple Silicon & Intel (.dmg / .pkg)",
        windows: "Windows 10/11 64-bit (.exe / .msi)",
        linux: "Debian/Ubuntu, AppImage & Tarball",
      },
      noPackagesForPlatform: "Belum ada paket yang dipublikasikan untuk",
      inThisRelease: "pada rilis ini.",
      noReleasesPrefix: "Belum ada rilis yang tersedia. Cek",
      noReleasesLink: "arsip versi",
      noReleasesSuffix: "atau muat ulang halaman.",
      releaseNotes: "Catatan Rilis",
      whyBadge: "Kenapa Koda API?",
      whyTitle: "Lebih Ringan, Offline-Ready, dan Lengkap",
      whySubtitle:
        "Dirancang untuk developer yang menginginkan kecepatan aplikasi native tanpa kehilangan fitur penting API client modern.",
      tableAspect: "Aspek",
      tableKoda: "Koda API",
      tableElectron: "Client API Tradisional",
      mobileElectronLabel: "Lainnya",
      comparisonRows: [
        {
          feature: "Performa & Konsumsi Memori",
          koda: "Aplikasi desktop native (ringan & cepat)",
          traditional: "Aplikasi desktop berat di RAM",
        },
        {
          feature: "Mode Offline & Penyimpanan",
          koda: "Local-first, 100% bisa dipakai offline",
          traditional: "Cloud-first, banyak fitur terkunci tanpa login",
        },
        {
          feature: "Mock Server & Test Runner",
          koda: "Bawaan di desktop tanpa batas artificial",
          traditional: "Dibatasi kuota / berbayar per seat",
        },
        {
          feature: "Import Collection & cURL",
          koda: "Dukungan langsung Postman & cURL",
          traditional: "Tersedia",
        },
        {
          feature: "Kolaborasi Tim",
          koda: "Sync workspace opsional & terkontrol",
          traditional: "Wajib sinkronisasi cloud",
        },
      ],
      featuresTitle: "Satu Suite untuk Seluruh Siklus API",
      featuresSubtitle:
        "Dari eksplorasi endpoint hingga automated testing dan mock server lokal.",
      advantages: [
        {
          title: "Ringan & Cepat (Aplikasi Native)",
          description:
            "Dirancang untuk kecepatan desktop native — startup instan, konsumsi RAM jauh lebih kecil, dan tetap responsif bahkan untuk payload JSON besar.",
        },
        {
          title: "100% Local-First & Offline",
          description:
            "Semua workspace, collection, dan environment tersimpan lokal di perangkat Anda. Tetap bisa dipakai 100% offline tanpa dipaksa login ke cloud.",
        },
        {
          title: "Built-in Mock Server",
          description:
            "Buat mock endpoint lokal dalam hitungan detik agar tim frontend dan backend bisa bekerja paralel tanpa menunggu API selesai.",
        },
        {
          title: "Automated Test Suites & Scripting",
          description:
            "Jalankan script pre-request, assertion, dan test suite otomatis langsung di workspace Anda untuk validasi kontrak API.",
        },
        {
          title: "Kompatibel dengan Postman & cURL",
          description:
            "Migrasi tanpa ribet: import collection dan perintah cURL langsung ke Koda API, atau export request Anda kapan saja.",
        },
        {
          title: "Privasi Terjaga & Team Sync Opsional",
          description:
            "Secret dan token API aman di perangkat Anda. Jika butuh kolaborasi tim, aktifkan workspace sync terenkripsi melalui Koda Cloud.",
        },
      ],
      bottomCtaTitle: "Siap beralih ke API workflow yang lebih cepat?",
      bottomCtaSubtitle: "Unduh Koda API untuk macOS, Windows, atau Linux sekarang juga.",
      bottomCtaDownload: "Download Terbaru",
      bottomCtaVersions: "Versi Lainnya",
      pricing: {
        badge: "Daftar Harga",
        title: "Harga Simpel & Transparan",
        subtitle:
          "Mulai gratis dengan penyimpanan offline 100% local-first. Upgrade ke Pro saat Anda membutuhkan cloud sync terenkripsi dan kolaborasi tim.",
        monthly: "Bulanan",
        yearly: "Tahunan",
        saveBadge: "Hemat 2 Bulan",
        popularBadge: "Paling Populer",
        note: "Semua harga dalam Rupiah (IDR). Upgrade dapat dilakukan langsung dari dalam aplikasi desktop Koda API.",
        plans: {
          free: {
            name: "Free",
            badge: "Local-First",
            price: "Rp 0",
            originalPrice: "",
            discount: "",
            period: "Selamanya",
            description:
              "Offline-first untuk penggunaan personal dalam 1 workspace default tanpa cloud sync.",
            cta: "Unduh Gratis",
            features: [
              "Penyimpanan Lokal (100% Offline)",
              "Enkripsi Zero-Knowledge di Sisi Klien",
              "REST, GraphQL, gRPC, WebSocket & SSE",
              "Mock Server Lokal & Automated Test Runner",
              "Dukungan Komunitas",
            ],
          },
          pro: {
            name: "Pro",
            badge: "Paling Populer",
            monthly: {
              name: "Pro (Bulanan)",
              price: "Rp 30.000",
              originalPrice: "Rp 60.000",
              discount: "DISKON 50%",
              period: "/ bulan",
              subnote: "Ditagih per bulan • Bebas berhenti kapan saja",
            },
            yearly: {
              name: "Pro (Tahunan)",
              price: "Rp 300.000",
              originalPrice: "Rp 720.000",
              discount: "DISKON 58%",
              period: "/ tahun",
              subnote: "Hemat 2 Bulan (Bayar 10 Bulan)",
            },
            description:
              "Cloud sync berkecepatan tinggi, workspace tanpa batas, dan kolaborasi tim.",
            cta: "Mulai dengan Pro",
            features: [
              "Anggota Tim & Workspace Tanpa Batas",
              "Cloud Sync Berkecepatan Tinggi",
              "Kontrol Akses Berbasis Peran (RBAC)",
              "Enkripsi RSA-4096 & AES-256 di Sisi Klien",
              "Dukungan Prioritas Email & Komunitas",
            ],
          },
          enterprise: {
            name: "Enterprise",
            badge: "Untuk Organisasi",
            price: "Rp 300.000",
            originalPrice: "",
            discount: "",
            period: "/ seat / bulan",
            subnote: "Minimal 10 seat • Tersedia penagihan khusus",
            description:
              "Dukungan khusus, alokasi seat fleksibel, SLA, dan integrasi SSO untuk tim besar.",
            cta: "Unduh & Hubungi Kami",
            features: [
              "Semua Fitur di Paket Pro",
              "Alokasi Seat Kustom (10–1.000 seat)",
              "Dedicated Support Manager",
              "SLA Kustom & Laporan Kepatuhan",
              "Integrasi SSO & Identitas Kustom",
            ],
          },
        },
      },
      faqBadge: "FAQ",
      faqTitle: "Pertanyaan yang Sering Diajukan",
      faqSubtitle:
        "Jawaban langsung seputar arsitektur Koda API, penyimpanan offline, protokol yang didukung, dan kompatibilitas sistem operasi.",
      faqs: [
        {
          question: "Apa itu Koda API?",
          answer:
            "Koda API adalah suite desktop native untuk pengembangan, mocking, dan pengujian API otomatis. Koda API menggabungkan debugging request, mock server lokal, dan test runner otomatis dalam satu aplikasi ringan untuk macOS, Windows, dan Linux.",
        },
        {
          question: "Apa bedanya Koda API dengan Postman dan client tradisional?",
          answer:
            "Berbeda dengan client berat yang boros RAM dan mengunci banyak fitur di balik login cloud, Koda API hadir sebagai aplikasi desktop native sehingga konsumsi RAM jauh lebih kecil dan startup instan. Data disimpan lokal dengan mock server dan test runner bawaan tanpa kuota artificial.",
        },
        {
          question: "Apakah Koda API bisa dipakai offline tanpa akun cloud?",
          answer:
            "Ya. Koda API 100% local-first: workspace, collection, environment, dan secret tersimpan secara lokal pada perangkat Anda. Semua fitur inti bisa dipakai sepenuhnya secara offline tanpa login, dan sinkronisasi terenkripsi Koda Cloud hanya opsional untuk kolaborasi tim.",
        },
        {
          question: "Protokol API dan format import apa saja yang didukung Koda API?",
          answer:
            "Koda API mendukung workflow REST, GraphQL, gRPC, dan WebSocket. Tim yang bermigrasi dari tool lain dapat mengimpor collection Postman dan perintah cURL langsung ke Koda API, serta mengekspor request kapan saja.",
        },
        {
          question: "Sistem operasi apa saja yang didukung Koda API?",
          answer:
            "Koda API menyediakan installer desktop native untuk macOS (Apple Silicon dan Intel via .dmg dan .pkg), Windows 10/11 64-bit (.exe dan .msi), serta Linux (Debian/Ubuntu, AppImage, dan Tarball).",
        },
      ],
    },
    versions: {
      backToHome: "Kembali ke Beranda",
      title: "Semua Rilis Koda API",
      subtitlePrefix: "Jelajahi semua versi, changelog, dan installer yang tersedia (",
      totalSingular: "total rilis",
      totalPlural: "total rilis",
      allPlatforms: "Semua Platform",
      noReleasesTitle: "Rilis tidak ditemukan",
      noReleasesSubtitle: "Belum ada rilis yang sesuai dengan filter Anda.",
      latestBadge: "Terbaru",
      page: "Halaman",
      of: "dari",
      previous: "Sebelumnya",
      next: "Berikutnya",
    },
    kodaHub: {
      badge: "Koda API • Alternatif Postman Native & Local-First",
      heroTitlePrefix: "Alternatif Postman",
      heroTitleHighlight: "yang Ringan,",
      heroTitleSuffix: "Data Tetap di Lokal",
      heroSubtitle:
        "Import koleksi Postman & cURL kamu langsung tanpa wajib login cloud. Dibangun native dengan Go + Wails—cepat, privat, dan hadir bersama Koda DB serta Koda Term.",
      ctaExploreProducts: "Lihat Ekosistem Koda",
      ctaKodaApi: "Download gratis",
      ctaKodaDb: "Buka Koda DB",
      trustNative: "Desktop Native (Go + Wails)",
      trustLocal: "100% Local-First & Privat",
      trustOs: "macOS, Windows & Linux",
      aboutBadge: "Apa itu Koda?",
      aboutTitle: "Satu Ekosistem, Tool yang Fokus",
      aboutSubtitle:
        "Alih-alih satu aplikasi raksasa yang lambat atau tab browser yang boros memori, Koda menghadirkan tool native yang spesifik, super cepat, dan berbagi filosofi local-first.",
      pillars: [
        {
          title: "Performa Native yang Ringan",
          description:
            "Dibangun dengan Go, Wails, dan webview sistem native sehingga setiap aplikasi Koda terbuka instan dan memakai RAM jauh lebih sedikit dibanding aplikasi Electron.",
        },
        {
          title: "Local-First Secara Default",
          description:
            "Collection API, koneksi database, query, dan credential tersimpan di perangkat Anda—terenkripsi di OS keyring atau penyimpanan lokal dengan opsi sync tim.",
        },
        {
          title: "Ergonomi Keyboard-First",
          description:
            "Dirancang untuk developer yang terbiasa dengan shortcut, command palette, dan split view, lengkap dengan pengaman environment Dev, Staging, dan Production.",
        },
      ],
      productsBadge: "Produk Koda",
      productsTitle: "Produk Tersedia & Sedang Dikembangkan",
      productsSubtitle:
        "Gunakan Koda API, Koda DB, dan Koda Term hari ini—tool native local-first untuk workflow harian Anda.",
      statusAvailable: "Tersedia",
      statusOngoing: "On Going",
      exploreProduct: "Lihat Produk",
      viewReleases: "Rilis",
      ongoingNote: "Sedang dalam pengembangan — segera hadir",
      products: [
        {
          id: "koda-api",
          name: "Koda API",
          status: "available",
          tagline: "Suite Pengembangan, Mocking & Pengujian API Terpadu",
          description:
            "Bangun, mock, uji, dan debug API REST, GraphQL, gRPC, WebSocket, dan SSE dalam satu aplikasi desktop native yang ringan. Lengkap dengan local mock server, test runner visual, serta import Postman/cURL.",
          highlights: [
            "REST, GraphQL, gRPC, WebSocket & SSE",
            "Local Mock Server & Test Runner Bawaan",
            "RAM Idle < 20 MB • Penyimpanan Local-First",
          ],
          href: "/koda-api",
        },
        {
          id: "koda-db",
          name: "Koda DB",
          status: "available",
          tagline: "Database Studio Terpadu untuk Cluster Cloud & Lokal",
          description:
            "Client desktop multi-database dan IDE SQL/NoSQL yang ringan dan keyboard-first, mendukung 11 engine database—mulai dari PostgreSQL, MySQL, dan ClickHouse hingga MongoDB, Redis, Qdrant, dan Elasticsearch.",
          highlights: [
            "11 Engine: SQL, OLAP, Document, Vector & Search",
            "ER Diagram, Schema Diff & Pengaman Query Berbahaya",
            "SSH Tunnel, OS Keyring & Tag Keamanan PROD",
          ],
          href: "/koda-db",
        },
        {
          id: "koda-term",
          name: "Koda Term",
          status: "available",
          tagline: "Terminal Native Modern & Workspace SSH",
          description:
            "Terminal cepat dan pengelola sesi SSH yang dirancang selaras dengan Koda API dan Koda DB, lengkap dengan profil host tersimpan, split pane, dan snippet perintah.",
          highlights: [
            "Kecepatan Native & Penggunaan Memori Rendah",
            "Profil SSH, Split Pane & Snippet Perintah",
            "Pengalaman Keyboard-First yang Konsisten",
          ],
          href: "/koda-term",
        },
      ],
      ctaBannerTitle: "Siap mempercepat workflow harian Anda?",
      ctaBannerSubtitle:
        "Download Koda API, Koda DB, atau Koda Term untuk macOS, Windows, dan Linux—gratis untuk penggunaan local-first.",
      ctaBannerApi: "Download Koda API",
      ctaBannerDb: "Download Koda DB",
      ctaBannerTerm: "Download Koda Term",
      forTeamsBadge: "Koda untuk Tim & Organisasi",
      forTeamsTitle: "Local-First untuk Developer. Siap untuk Tim.",
      forTeamsSubtitle:
        "Mulai secara individu tanpa ketergantungan cloud, lalu skalakan ke tim engineering Anda dengan sinkronisasi terenkripsi, pengaman environment, dan tool native yang konsisten.",
      forTeamsCards: [
        {
          title: "Sinkronisasi Workspace Terenkripsi",
          description:
            "Bagikan collection API dan environment ke seluruh tim dengan sinkronisasi Koda Cloud opsional berenkripsi RSA-4096 & AES-256.",
        },
        {
          title: "Pengaman Environment Production",
          description:
            "Tag warna DEV dan PROD, deteksi query berbahaya tanpa WHERE, dan mode read-only mencegah kesalahan fatal di server production.",
        },
        {
          title: "Standar Lintas Platform",
          description:
            "Setiap aplikasi Koda hadir native untuk macOS (Apple Silicon & Intel), Windows, dan Linux dengan penggunaan memori yang rendah dan konsisten.",
        },
      ],
    },
    kodaDb: {
      badge: "Koda DB • Database Studio Terpadu",
      heroTitlePrefix: "Multi-Database Studio",
      heroTitleHighlight: "Keyboard-First",
      heroTitleSuffix: "untuk Cluster Cloud & Lokal",
      heroSubtitle:
        "Query, inspeksi, dan edit 11 engine SQL, OLAP, NoSQL, Vector, dan Search dalam satu aplikasi desktop native yang ringan dengan Go + Wails v3 dan Monaco Editor.",
      ctaDownload: "Download Koda DB",
      ctaGithub: "Lihat di GitHub",
      trustEngines: "11 Driver Database",
      trustSafety: "Pengaman PROD/DEV",
      trustSecurity: "SSH Tunnel & OS Keyring",
      enginesBadge: "Engine yang Didukung",
      enginesTitle: "11 Engine Database Siap Pakai",
      enginesSubtitle:
        "Terhubung ke database relasional, column store analitik, document store, key-value cache, serta engine vector/search dari satu workspace.",
      engines: [
        { name: "PostgreSQL", port: "5432", tag: "SQL", desc: "Multi-schema, pgvector, EXPLAIN ANALYZE, role & hak akses" },
        { name: "MySQL", port: "3306", tag: "SQL", desc: "Browsing multi-database, routine, trigger, EXPLAIN & user" },
        { name: "MariaDB", port: "3306", tag: "SQL", desc: "Formatting dialek MariaDB, ANALYZE plan & manajemen user" },
        { name: "SQLite", port: "Lokal", tag: "SQL", desc: "File lokal tanpa konfigurasi, schema designer, DDL & edit inline" },
        { name: "SQL Server", port: "1433", tag: "SQL", desc: "Browsing multi-database & schema, stored procedure & T-SQL" },
        { name: "Oracle", port: "1521", tag: "SQL", desc: "Schema, view, materialized view, sequence & PL/SQL" },
        { name: "ClickHouse", port: "9000", tag: "OLAP", desc: "Query OLAP berbasis kolom, system catalog & EXPLAIN PIPELINE" },
        { name: "MongoDB", port: "27017", tag: "Document", desc: "Inferensi skema BSON, method Mongo Shell & pseudo-SQL SELECT" },
        { name: "Redis", port: "6379", tag: "Key-Value", desc: "Switcher db0–db15, RediSearch & pencarian vektor" },
        { name: "Qdrant", port: "6333", tag: "Vector", desc: "Inspeksi koleksi, vektor/payload & similarity search REST" },
        { name: "Elasticsearch", port: "9200", tag: "Search", desc: "Mapping index, REST DSL, /_sql native & pseudo-SQL" },
      ],
      featuresBadge: "Fitur Utama",
      featuresTitle: "Dirancang untuk Kecepatan & Keamanan",
      featuresSubtitle:
        "Semua yang dibutuhkan untuk eksplorasi skema, eksekusi query aman di production, dan edit data tanpa UI yang lambat.",
      features: [
        {
          title: "Pengaman Environment & SSH Tunneling",
          description:
            "Tandai koneksi sebagai Local, DEV, atau PROD dengan warna tab dan banner konfirmasi. Koneksi aman lewat SSH bastion (TOFU known_hosts), SSL/TLS, dan OS Keyring.",
        },
        {
          title: "Explorer, ER Diagram & Schema Diff",
          description:
            "Kelompokkan koneksi ke folder berwarna, filter database, ubah struktur tabel, visualisasikan relasi foreign key di ER Diagram, dan buat SQL migrasi dari Schema Diff.",
        },
        {
          title: "Query Console Cerdas",
          description:
            "Autocomplete SQL berbasis konteks, parameter dinamis (:param, $1, ?), Dangerous Query Guard untuk UPDATE/DELETE tanpa WHERE, kontrol transaksi manual (Commit/Rollback), dan EXPLAIN plan.",
        },
        {
          title: "Data Grid Performa Tinggi",
          description:
            "Pagination (10–5000 baris), edit sel inline dengan preview DML SQL sebelum diterapkan, Value Viewer JSON/teks panjang, dan Copy As CSV, JSON, INSERT, UPDATE, atau UPSERT.",
        },
        {
          title: "Workspace & Backup Portabel",
          description:
            "Simpan dan berpindah antar sesi tab/console workspace, serta ekspor atau impor pengaturan, folder, dan koneksi ke file JSON portabel.",
        },
        {
          title: "Workflow Keyboard-First",
          description:
            "Search Everywhere (Ctrl+P), Eksekusi Query (Ctrl+Enter), Terapkan Perubahan Grid (Ctrl+S), Format SQL (Shift+Alt+F), dan Panduan Pengguna interaktif (Ctrl+H).",
        },
      ],
      shortcutsBadge: "Keyboard-First",
      shortcutsTitle: "Shortcut Penting",
      shortcuts: [
        { keys: "Ctrl + P / ⌘P", action: "Search Everywhere" },
        { keys: "Ctrl + Enter / ⌘Enter", action: "Eksekusi Query di Kursor" },
        { keys: "Ctrl + S / ⌘S", action: "Terapkan Perubahan Grid" },
        { keys: "Shift + Alt + F", action: "Format Kode SQL" },
        { keys: "Ctrl + T / ⌘T", action: "Buka/Tutup Value Viewer" },
        { keys: "Ctrl + H / ⌘H", action: "Buka Panduan Pengguna" },
      ],
      downloadTitle: "Download Koda DB",
      downloadSubtitle:
        "Installer desktop native untuk macOS, Windows, dan Linux tersedia melalui rilis resmi Koda.",
      downloadButton: "Download Rilis Terbaru",
      downloadAllReleases: "Semua Rilis GitHub",
      lastUpdated: "Terakhir diperbarui: 17 Desember 2026",
      compareBadge: "Perbandingan",
      compareTitle: "Koda DB vs. Database Client Tradisional",
      compareSubtitle:
        "Dibangun dengan Go + Wails v3 untuk kecepatan native, pengaman production, dan dukungan 11 engine tanpa beban JVM atau Electron.",
      compareColumns: {
        aspect: "Aspek",
        kodaDb: "Koda DB",
        others: "DBeaver / GUI Berat",
      },
      compareRows: [
        {
          aspect: "Arsitektur & Kecepatan",
          kodaDb: "Aplikasi desktop native Go + Wails v3, startup instan",
          others: "Berbasis JVM atau Electron, startup lambat & RAM tinggi",
        },
        {
          aspect: "Dukungan Engine",
          kodaDb: "11 engine (SQL, ClickHouse, MongoDB, Redis, Qdrant, Elasticsearch)",
          others: "Sering butuh paket Pro berbayar untuk NoSQL / Vector / OLAP",
        },
        {
          aspect: "Keamanan Production",
          kodaDb: "Tab berwarna PROD/DEV + Dangerous Query Guard + SSH TOFU",
          others: "Penandaan koneksi dasar atau konfirmasi manual",
        },
        {
          aspect: "Penyimpanan & Privasi",
          kodaDb: "100% local-first dengan secret tersimpan di OS Keyring",
          others: "Bervariasi; tool cloud-first mewajibkan login akun",
        },
      ],
      faqBadge: "FAQ",
      faqTitle: "Pertanyaan yang Sering Diajukan",
      faqSubtitle: "Pertanyaan umum seputar engine Koda DB, privasi offline, dan harga.",
      faqs: [
        {
          question: "Engine database apa saja yang didukung Koda DB?",
          answer:
            "Koda DB mendukung 11 engine secara langsung: PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, ClickHouse, MongoDB, Redis, Qdrant, dan Elasticsearch.",
        },
        {
          question: "Apakah Koda DB bisa dipakai 100% offline tanpa akun cloud?",
          answer:
            "Ya. Koda DB bersifat local-first: profil koneksi, konfigurasi SSH tunnel, dan workspace disimpan secara lokal di perangkat Anda dengan kredensial diamankan oleh OS Keyring.",
        },
        {
          question: "Bagaimana Koda DB mencegah kesalahan edit di database production?",
          answer:
            "Koneksi dapat ditandai sebagai Local, DEV, atau PROD dengan warna tab khusus, banner konfirmasi, Dangerous Query Guard untuk UPDATE/DELETE tanpa WHERE, serta preview SQL DML sebelum perubahan grid diterapkan.",
        },
        {
          question: "Sistem operasi apa saja yang didukung Koda DB?",
          answer:
            "Koda DB menyediakan installer desktop native untuk macOS (Apple Silicon & Intel), Windows 10/11 64-bit, dan Linux.",
        },
        {
          question: "Berapa harga Koda DB?",
          answer:
            "Koda DB gratis (Rp 0 selamanya) untuk penggunaan lokal offline. Upgrade ke Koda Pro (Rp 30.000/bulan atau Rp 300.000/tahun) membuka seluruh 11 engine, sinkronisasi cloud terenkripsi, dan kolaborasi tim.",
        },
      ],
    },
  },
} as const;
