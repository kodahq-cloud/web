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

export const TRANSLATIONS = {
  en: {
      nav: {
      whyKoda: "Why Koda API",
      features: "Features",
      pricing: "Pricing",
      download: "Download",
      docs: "Docs",
      compare: "Compare",
      allVersions: "All Versions",
      otherVersions: "Other Versions",
      downloadBtn: "Download",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      languageLabel: "Language",
    },
    footer: {
      tagline: "Unified API Development, Mocking & Testing Suite",
      features: "Features",
      pricing: "Pricing",
      download: "Download",
      docs: "Docs",
      compare: "Compare",
      releaseArchive: "Release Archive",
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
            image: "/screenshots/request-builder.png",
            highlights: ["Variable Highlighting", "Auto-Generated Headers", "Collection Search"],
          },
          {
            id: "runner",
            tab: "Collection Runner",
            title: "Visual Test Flow Graph & Load Testing",
            description:
              "Chain requests in custom run orders, switch between Functional and Load Test modes, configure iterations and delays, and monitor live pass/error status in the Test Flow Graph.",
            image: "/screenshots/collection-runner.png",
            highlights: ["Test Flow Graph", "Functional & Load Mode", "Stop on Non-2xx"],
          },
          {
            id: "mock",
            tab: "Local Mock Server",
            title: "Instant Offline HTTP Mock Server",
            description:
              "Start a local mock server on any port in one click. Serve stubbed endpoints immediately so frontend and backend teams never block each other—no restart needed on edits.",
            image: "/screenshots/local-mock-server.png",
            highlights: ["Zero-Restart Edits", "Custom Local Port", "100% Offline"],
          },
          {
            id: "protocols",
            tab: "Multi-Protocol",
            title: "REST, GraphQL, gRPC, WebSocket & SSE",
            description:
              "Go beyond standard HTTP. Create and debug GraphQL queries, gRPC services, WebSocket connections, and Server-Sent Events (SSE) inside the exact same workspace.",
            image: "/screenshots/multi-protocol.png",
            highlights: ["HTTP / REST & GraphQL", "gRPC Support", "WebSocket & SSE"],
          },
          {
            id: "environments",
            tab: "Environments",
            title: "Color-Coded Environments & Variables",
            description:
              "Manage Dev, Staging, and Prod configurations with color themes and scoped variables so you never accidentally fire a destructive request against production.",
            image: "/screenshots/environments.png",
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
  },
  id: {
    nav: {
      whyKoda: "Kenapa Koda API",
      features: "Fitur",
      pricing: "Harga",
      download: "Unduh",
      docs: "Dokumentasi",
      compare: "Perbandingan",
      allVersions: "Semua Versi",
      otherVersions: "Versi Lain",
      downloadBtn: "Unduh",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
      languageLabel: "Bahasa",
    },
    footer: {
      tagline: "Suite Pengembangan, Mocking & Pengujian API Terpadu",
      features: "Fitur",
      pricing: "Harga",
      download: "Unduh",
      docs: "Dokumentasi",
      compare: "Perbandingan",
      releaseArchive: "Arsip Rilis",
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
            image: "/screenshots/request-builder.png",
            highlights: ["Highlight Variabel", "Header Otomatis", "Pencarian Koleksi"],
          },
          {
            id: "runner",
            tab: "Collection Runner",
            title: "Test Flow Graph Visual & Load Testing",
            description:
              "Rangkai urutan eksekusi request, beralih antara mode Functional dan Load Test, atur iterasi serta delay, dan pantau status pass/error langsung di Test Flow Graph.",
            image: "/screenshots/collection-runner.png",
            highlights: ["Test Flow Graph", "Mode Functional & Load", "Stop on Non-2xx"],
          },
          {
            id: "mock",
            tab: "Local Mock Server",
            title: "Mock Server HTTP Lokal Secara Offline",
            description:
              "Jalankan mock server lokal di port pilihan Anda dengan satu klik. Sajikan endpoint stub seketika agar tim frontend dan backend bisa bekerja paralel tanpa perlu restart saat ada perubahan.",
            image: "/screenshots/local-mock-server.png",
            highlights: ["Update Tanpa Restart", "Port Lokal Kustom", "100% Offline"],
          },
          {
            id: "protocols",
            tab: "Multi-Protokol",
            title: "REST, GraphQL, gRPC, WebSocket & SSE",
            description:
              "Lebih dari sekadar HTTP biasa. Buat dan debug query GraphQL, layanan gRPC, koneksi WebSocket, hingga Server-Sent Events (SSE) dalam satu workspace yang sama.",
            image: "/screenshots/multi-protocol.png",
            highlights: ["HTTP / REST & GraphQL", "Dukungan gRPC", "WebSocket & SSE"],
          },
          {
            id: "environments",
            tab: "Environments",
            title: "Environment & Variabel dengan Tema Warna",
            description:
              "Kelola konfigurasi Dev, Staging, dan Prod dengan tema warna pembeda serta variabel terisolasi agar Anda tidak salah menembak endpoint produksi.",
            image: "/screenshots/environments.png",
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
  },
} as const;
