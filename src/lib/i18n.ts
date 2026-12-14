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
      download: "Download",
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
      download: "Download",
      releaseArchive: "Release Archive",
    },
    home: {
      badgeDesktopSuite: "Desktop Suite",
      badgeFallback: "Koda API • Unified API Suite",
      heroTitlePrefix: "The Fast, Local-First",
      heroTitleHighlight: "API Platform",
      heroTitleSuffix: "for Modern Teams",
      heroSubtitlePrefix:
        "Design, mock, test, and debug APIs in one native desktop app powered by",
      heroSubtitleMiddle: ". A Postman alternative that is much lighter, faster, and ",
      heroSubtitleHighlight: "local-first",
      heroSubtitleSuffix: ".",
      ctaDownload: "Download Koda API",
      ctaOtherVersions: "Other Versions",
      trustPlatforms: "macOS, Windows & Linux",
      trustSqlite: "100% Local-First SQLite",
      trustImport: "Postman & cURL Import",
      mockupTitle: "Koda API — Production Workspace",
      mockupCollections: "Collections",
      mockupSend: "Send",
      mockupTestsPassed: "Tests (2/2 Passed)",
      downloadTitleFallback: "Download Koda API",
      releasedOnPrefix: "Released on",
      releasedOnSuffix: "Choose your operating system and architecture",
      downloadSubtitleFallback: "Choose your operating system to download the latest installer.",
      otherVersionsChecksums: "Other versions & checksums",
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
      tableElectron: "Electron-Based Clients",
      mobileElectronLabel: "Electron",
      comparisonRows: [
        {
          feature: "Desktop Architecture",
          koda: "Native Go + Wails (lightweight & fast)",
          traditional: "Electron / Chromium (heavy on RAM)",
        },
        {
          feature: "Offline Mode & Storage",
          koda: "Local-first SQLite, 100% usable offline",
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
          title: "Lightweight & Fast (Native Go + Wails)",
          description:
            "Built on Go and native WebView — not Electron. Instant startup, far lower RAM usage, and responsive even with large JSON payloads.",
        },
        {
          title: "Local-First with SQLite",
          description:
            "All workspaces, collections, and environments are stored locally in SQLite. Works 100% offline without forcing cloud login.",
        },
        {
          title: "Built-in Mock Server",
          description:
            "Spin up local mock endpoints in seconds so frontend and backend teams can work in parallel without waiting for APIs to finish.",
        },
        {
          title: "Automated Test Suites & QuickJS",
          description:
            "Run pre-request scripts, assertions, and automated test suites with an embedded QuickJS runtime for API contract validation.",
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
      faqBadge: "FAQ",
      faqTitle: "Frequently Asked Questions",
      faqSubtitle:
        "Direct answers about Koda API architecture, offline storage, supported protocols, and platform compatibility.",
      faqs: [
        {
          question: "What is Koda API?",
          answer:
            "Koda API is a native desktop suite for API development, mocking, and automated testing. Built with Go and Wails, it combines request debugging, a local mock server, and a QuickJS-powered test runner in a single lightweight application for macOS, Windows, and Linux.",
        },
        {
          question: "How does Koda API compare to Postman and Electron-based clients?",
          answer:
            "Unlike Electron-based clients that run a full Chromium browser and lock many workflows behind cloud logins, Koda API uses native Go and WebView for lower RAM usage and instant startup. It stores data locally in SQLite and includes built-in mocking and test runners without artificial desktop quotas.",
        },
        {
          question: "Does Koda API work offline without a cloud account?",
          answer:
            "Yes. Koda API is 100% local-first: workspaces, collections, environments, and secrets are stored in a local SQLite database on your device. You can use all core features completely offline without logging in, and enable encrypted Koda Cloud sync only when team collaboration is needed.",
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
      download: "Unduh",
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
      download: "Unduh",
      releaseArchive: "Arsip Rilis",
    },
    home: {
      badgeDesktopSuite: "Desktop Suite",
      badgeFallback: "Koda API • Suite API Terpadu",
      heroTitlePrefix: "Platform API",
      heroTitleHighlight: "Cepat & Local-First",
      heroTitleSuffix: "untuk Tim Modern",
      heroSubtitlePrefix:
        "Design, mock, test, dan debug API dalam satu aplikasi desktop native berbasis",
      heroSubtitleMiddle: ". Alternatif Postman yang jauh lebih ringan, cepat, dan ",
      heroSubtitleHighlight: "aman secara lokal",
      heroSubtitleSuffix: ".",
      ctaDownload: "Download Koda API",
      ctaOtherVersions: "Versi Lainnya",
      trustPlatforms: "macOS, Windows & Linux",
      trustSqlite: "100% Local-First SQLite",
      trustImport: "Import Postman & cURL",
      mockupTitle: "Koda API — Production Workspace",
      mockupCollections: "Collections",
      mockupSend: "Send",
      mockupTestsPassed: "Tests (2/2 Passed)",
      downloadTitleFallback: "Download Koda API",
      releasedOnPrefix: "Dirilis pada",
      releasedOnSuffix: "Pilih sistem operasi dan arsitektur Anda",
      downloadSubtitleFallback: "Pilih sistem operasi Anda untuk mengunduh installer terbaru.",
      otherVersionsChecksums: "Versi lain & checksum",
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
      tableElectron: "Client Berbasis Electron",
      mobileElectronLabel: "Electron",
      comparisonRows: [
        {
          feature: "Arsitektur Desktop",
          koda: "Native Go + Wails (ringan & cepat)",
          traditional: "Electron / Chromium (berat di RAM)",
        },
        {
          feature: "Mode Offline & Penyimpanan",
          koda: "Local-first SQLite, 100% bisa offline",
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
          title: "Ringan & Cepat (Native Go + Wails)",
          description:
            "Dibangun di atas Go dan native WebView — bukan Electron. Startup instan, konsumsi RAM jauh lebih kecil, dan responsif bahkan untuk payload JSON besar.",
        },
        {
          title: "Local-First dengan SQLite",
          description:
            "Semua workspace, collection, dan environment tersimpan lokal di SQLite. Tetap bisa dipakai 100% offline tanpa dipaksa login ke cloud.",
        },
        {
          title: "Built-in Mock Server",
          description:
            "Buat mock endpoint lokal dalam hitungan detik agar tim frontend dan backend bisa bekerja paralel tanpa menunggu API selesai.",
        },
        {
          title: "Automated Test Suites & QuickJS",
          description:
            "Jalankan script pre-request, assertion, dan test suite otomatis dengan runtime QuickJS terintegrasi untuk validasi kontrak API.",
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
      faqBadge: "FAQ",
      faqTitle: "Pertanyaan yang Sering Diajukan",
      faqSubtitle:
        "Jawaban langsung seputar arsitektur Koda API, penyimpanan offline, protokol yang didukung, dan kompatibilitas sistem operasi.",
      faqs: [
        {
          question: "Apa itu Koda API?",
          answer:
            "Koda API adalah suite desktop native untuk pengembangan, mocking, dan pengujian API otomatis. Dibangun dengan Go dan Wails, Koda API menggabungkan debugging request, mock server lokal, dan test runner berbasis QuickJS dalam satu aplikasi ringan untuk macOS, Windows, dan Linux.",
        },
        {
          question: "Apa bedanya Koda API dengan Postman dan client berbasis Electron?",
          answer:
            "Berbeda dengan client berbasis Electron yang menjalankan browser Chromium penuh dan mengunci banyak fitur di balik login cloud, Koda API memakai Go dan native WebView sehingga konsumsi RAM jauh lebih kecil dan startup instan. Data disimpan lokal di SQLite dengan mock server dan test runner bawaan tanpa kuota artificial.",
        },
        {
          question: "Apakah Koda API bisa dipakai offline tanpa akun cloud?",
          answer:
            "Ya. Koda API 100% local-first: workspace, collection, environment, dan secret tersimpan di database SQLite lokal pada perangkat Anda. Semua fitur inti bisa dipakai sepenuhnya secara offline tanpa login, dan sinkronisasi terenkripsi Koda Cloud hanya opsional untuk kolaborasi tim.",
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
