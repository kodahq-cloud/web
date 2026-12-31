import Link from "next/link";
import { LuArrowLeft, LuArrowRight, LuCircleCheck, LuScale } from "react-icons/lu";
import { Badge, Card } from "@/components/ui";

export type CompareLocale = "en" | "id";

export const COMPARE_FAQS = {
  en: [
    {
      question: "Which API client is lightest on RAM?",
      answer:
        "Koda API is built as a native desktop app using Go and Wails, keeping idle RAM under 20 MB. Electron-based clients such as Postman, Insomnia, and Bruno bundle a Chromium runtime and typically consume significantly more memory.",
    },
    {
      question: "Can I migrate my existing Postman collections to Koda API?",
      answer:
        "Yes. Koda API supports direct import and export of Postman collections and cURL commands, so you can move existing REST workspaces without rewriting requests manually.",
    },
    {
      question: "Does Koda API work 100% offline without creating an account?",
      answer:
        "Yes. All workspaces, collections, environments, and the built-in local mock server work locally without mandatory login. Optional encrypted team sync via Koda Cloud is available only when you need collaboration.",
    },
    {
      question: "How is Koda API different from Bruno and Hoppscotch?",
      answer:
        "Bruno focuses on Git-friendly plain-text files inside an Electron app, and Hoppscotch is primarily web-first. Koda API combines native desktop performance (< 20 MB idle RAM), a built-in local mock server, automated functional/load test runners, multi-protocol support (REST, GraphQL, gRPC, WebSocket, SSE), and optional Zero-Knowledge encrypted team sync.",
    },
  ],
  id: [
    {
      question: "API client mana yang paling ringan konsumsi RAM-nya?",
      answer:
        "Koda API dibangun sebagai aplikasi desktop native dengan Go dan Wails sehingga RAM idle berada di bawah 20 MB. Client berbasis Electron seperti Postman, Insomnia, dan Bruno menyertakan runtime Chromium sehingga umumnya menggunakan memori jauh lebih besar.",
    },
    {
      question: "Apakah koleksi Postman bisa langsung diimpor ke Koda API?",
      answer:
        "Ya. Koda API mendukung impor dan ekspor langsung koleksi Postman serta perintah cURL, jadi Anda bisa memigrasikan workspace REST yang sudah ada tanpa menulis ulang request.",
    },
    {
      question: "Apakah Koda API bisa dipakai 100% offline tanpa login?",
      answer:
        "Ya. Semua workspace, koleksi, environment, dan local mock server berjalan lokal di perangkat Anda tanpa akun wajib. Sync tim terenkripsi via Koda Cloud bersifat opsional jika dibutuhkan.",
    },
    {
      question: "Apa beda Koda API dengan Bruno dan Hoppscotch?",
      answer:
        "Bruno berfokus pada file teks lokal ramah Git di atas Electron, sedangkan Hoppscotch berbasis web-first. Koda API menggabungkan performa desktop native (RAM idle < 20 MB), local mock server bawaan, functional/load test runner, dukungan multi-protokol (REST, GraphQL, gRPC, WebSocket, SSE), dan opsi sync tim terenkripsi Zero-Knowledge.",
    },
  ],
} as const;

const COMPARE_COPY = {
  en: {
    backToHome: "Back to Koda API",
    badge: "API Client Comparison · 2026",
    title: "Postman vs Insomnia vs Bruno vs Hoppscotch vs Koda API",
    subtitle:
      "A practical side-by-side comparison of architecture, offline-first privacy, mock servers, protocol support, and team sync across five popular API clients.",
    lastUpdated: "Last updated: December 30, 2026",
    summaryTitle: "Short Answer",
    summaryBody:
      "If you want a native desktop API client under 20 MB idle RAM with 100% offline storage, a built-in local mock server, multi-protocol support (REST, GraphQL, gRPC, WebSocket, SSE), and direct Postman collection import without forced cloud login, Koda API is built for that workflow. Postman fits large enterprises standardized on its cloud ecosystem; Bruno excels for Git-stored plain-text collections; Hoppscotch shines for quick browser-based testing.",
    tableHeading: "Feature & Architecture Comparison",
    columns: {
      dimension: "Feature",
      koda: "Koda API",
      postman: "Postman",
      insomnia: "Insomnia",
      bruno: "Bruno",
      hoppscotch: "Hoppscotch",
    },
    rows: [
      {
        dimension: "Runtime & Architecture",
        koda: "Native desktop (Go + Wails, < 20 MB idle RAM)",
        postman: "Electron (Chromium-wrapped)",
        insomnia: "Electron (Chromium-wrapped)",
        bruno: "Electron (Chromium-wrapped)",
        hoppscotch: "Web-first (PWA / optional desktop wrapper)",
      },
      {
        dimension: "Offline & Local-First",
        koda: "100% local-first by default; no login required",
        postman: "Cloud-first; account required for most workflows",
        insomnia: "Local scratchpad + cloud sync options",
        bruno: "Offline-first using plain-text files on disk",
        hoppscotch: "Browser-based; self-host or cloud for persistence",
      },
      {
        dimension: "Protocols Supported",
        koda: "REST, GraphQL, gRPC, WebSocket, SSE",
        postman: "REST, GraphQL, gRPC, WebSocket, SOAP, SSE",
        insomnia: "REST, GraphQL, gRPC, WebSocket, SSE",
        bruno: "REST, GraphQL, gRPC (tier-dependent)",
        hoppscotch: "REST, GraphQL, WebSocket, SSE, Socket.IO, MQTT",
      },
      {
        dimension: "Built-in Local Mock Server",
        koda: "Yes — local, zero-restart, no desktop quota",
        postman: "Cloud mock servers (request quotas on plans)",
        insomnia: "Design/mock plugins or external tools",
        bruno: "Not built-in (use external mock tool)",
        hoppscotch: "Not built-in (external mock server)",
      },
      {
        dimension: "Automated Testing",
        koda: "Built-in functional & load test runner + flow graph",
        postman: "Collection runner (run limits on free tier)",
        insomnia: "Basic tests & CLI runner (Inso)",
        bruno: "Assertions, scripting & Bru CLI",
        hoppscotch: "Pre/post scripts & CLI runner",
      },
      {
        dimension: "Team Sync & Security",
        koda: "Optional Zero-Knowledge E2EE (RSA-4096 & AES-256)",
        postman: "Cloud workspaces with RBAC",
        insomnia: "Encrypted cloud sync / Git sync",
        bruno: "Git-based collaboration (free) / paid licenses",
        hoppscotch: "Cloud or self-hosted team workspaces",
      },
      {
        dimension: "Postman & cURL Import",
        koda: "Direct import & export",
        postman: "Native format",
        insomnia: "Supports Postman & cURL import",
        bruno: "Supports Postman & cURL import",
        hoppscotch: "Supports Postman & cURL import",
      },
    ],
    breakdownHeading: "Which Tool Should You Choose?",
    tools: [
      {
        name: "Koda API",
        body: "Best for developers and teams who want native desktop speed (< 20 MB idle RAM), zero mandatory cloud login, a built-in local mock server, automated test suites, and optional Zero-Knowledge encrypted sync.",
      },
      {
        name: "Postman",
        body: "Best for large organizations already invested in Postman's cloud ecosystem, public API network, and enterprise governance—if heavy RAM usage and cloud-first accounts are acceptable.",
      },
      {
        name: "Insomnia",
        body: "Best for teams using Kong's API design workflow that want OpenAPI spec editing alongside request testing.",
      },
      {
        name: "Bruno",
        body: "Best for developers who specifically want API collections stored as human-readable Bru files committed directly into Git repositories.",
      },
      {
        name: "Hoppscotch",
        body: "Best for developers who prefer an open-source, browser-first API client that can be launched instantly without installing a desktop app.",
      },
    ],
    faqHeading: "Frequently Asked Questions",
    suiteHeading: "Explore the Koda Desktop Suite",
    suiteSubtitle: "Every Koda tool shares the same local-first, lightweight native philosophy.",
    suiteCards: [
      {
        name: "Koda API",
        desc: "Native REST, GraphQL, gRPC, WebSocket & SSE client with local mock server.",
        href: "/koda-api",
        cta: "Explore Koda API",
      },
      {
        name: "Koda DB",
        desc: "Keyboard-first SQL & NoSQL GUI supporting 11 database engines.",
        href: "/koda-db",
        cta: "Explore Koda DB",
      },
      {
        name: "Koda Term",
        desc: "Native terminal and SSH workspace with SFTP, split panes & encrypted keychain.",
        href: "/koda-term",
        cta: "Explore Koda Term",
      },
    ],
    ctaDownload: "Download Koda API",
    ctaDocs: "Read Migration Docs",
    ctaPricing: "View Pricing",
  },
  id: {
    backToHome: "Kembali ke Koda API",
    badge: "Perbandingan API Client · 2026",
    title: "Postman vs Insomnia vs Bruno vs Hoppscotch vs Koda API",
    subtitle:
      "Perbandingan arsitektur, privasi offline-first, local mock server, dukungan protokol, dan sync tim dari lima API client populer.",
    lastUpdated: "Terakhir diperbarui: 30 Desember 2026",
    summaryTitle: "Jawaban Singkat",
    summaryBody:
      "Jika Anda membutuhkan API client desktop native dengan RAM idle di bawah 20 MB, penyimpanan 100% offline tanpa login wajib, local mock server bawaan, dukungan multi-protokol (REST, GraphQL, gRPC, WebSocket, SSE), serta impor koleksi Postman langsung, Koda API dirancang untuk alur kerja tersebut. Postman cocok untuk organisasi besar yang sudah terikat ekosistem cloud-nya; Bruno cocok untuk koleksi berbasis file teks di Git; Hoppscotch cocok untuk pengujian cepat langsung dari browser.",
    tableHeading: "Perbandingan Fitur & Arsitektur",
    columns: {
      dimension: "Fitur",
      koda: "Koda API",
      postman: "Postman",
      insomnia: "Insomnia",
      bruno: "Bruno",
      hoppscotch: "Hoppscotch",
    },
    rows: [
      {
        dimension: "Runtime & Arsitektur",
        koda: "Desktop native (Go + Wails, RAM idle < 20 MB)",
        postman: "Electron (berbasis Chromium)",
        insomnia: "Electron (berbasis Chromium)",
        bruno: "Electron (berbasis Chromium)",
        hoppscotch: "Web-first (PWA / opsi wrapper desktop)",
      },
      {
        dimension: "Offline & Local-First",
        koda: "100% local-first default; tanpa login wajib",
        postman: "Cloud-first; sebagian besar alur kerja butuh akun",
        insomnia: "Local scratchpad + opsi sync cloud",
        bruno: "Offline-first berbasis file teks di disk",
        hoppscotch: "Berbasis browser; perlu cloud atau self-host",
      },
      {
        dimension: "Dukungan Protokol",
        koda: "REST, GraphQL, gRPC, WebSocket, SSE",
        postman: "REST, GraphQL, gRPC, WebSocket, SOAP, SSE",
        insomnia: "REST, GraphQL, gRPC, WebSocket, SSE",
        bruno: "REST, GraphQL, gRPC (tergantung paket)",
        hoppscotch: "REST, GraphQL, WebSocket, SSE, Socket.IO, MQTT",
      },
      {
        dimension: "Local Mock Server Bawaan",
        koda: "Ya — lokal, tanpa restart, tanpa kuota desktop",
        postman: "Cloud mock server (kuota request per paket)",
        insomnia: "Plugin desain/mock atau tool eksternal",
        bruno: "Belum bawaan (pakai tool mock eksternal)",
        hoppscotch: "Belum bawaan (mock server eksternal)",
      },
      {
        dimension: "Pengujian Otomatis",
        koda: "Functional & load test runner + flow graph",
        postman: "Collection runner (batas run di paket gratis)",
        insomnia: "Pengujian dasar & CLI runner (Inso)",
        bruno: "Assertions, scripting & Bru CLI",
        hoppscotch: "Pre/post script & CLI runner",
      },
      {
        dimension: "Sync Tim & Keamanan",
        koda: "Opsional Zero-Knowledge E2EE (RSA-4096 & AES-256)",
        postman: "Workspace cloud dengan RBAC",
        insomnia: "Cloud sync terenkripsi / Git sync",
        bruno: "Kolaborasi via Git (gratis) / lisensi berbayar",
        hoppscotch: "Workspace tim cloud atau self-hosted",
      },
      {
        dimension: "Impor Postman & cURL",
        koda: "Impor & ekspor langsung",
        postman: "Format native",
        insomnia: "Mendukung impor Postman & cURL",
        bruno: "Mendukung impor Postman & cURL",
        hoppscotch: "Mendukung impor Postman & cURL",
      },
    ],
    breakdownHeading: "Mana yang Paling Cocok untuk Anda?",
    tools: [
      {
        name: "Koda API",
        body: "Cocok untuk developer dan tim yang mengutamakan performa desktop native (RAM idle < 20 MB), tanpa login cloud wajib, local mock server bawaan, automated test suite, dan opsi sync terenkripsi Zero-Knowledge.",
      },
      {
        name: "Postman",
        body: "Cocok untuk perusahaan besar yang sudah terstandarisasi pada ekosistem cloud Postman dan governance enterprise—selama penggunaan RAM besar dan akun cloud bukan masalah.",
      },
      {
        name: "Insomnia",
        body: "Cocok untuk tim yang memakai workflow desain API Kong dan membutuhkan editor OpenAPI berdampingan dengan request testing.",
      },
      {
        name: "Bruno",
        body: "Cocok untuk developer yang ingin menyimpan koleksi API sebagai file teks Bru langsung di dalam repositori Git.",
      },
      {
        name: "Hoppscotch",
        body: "Cocok untuk developer yang menginginkan API client open-source berbasis browser agar bisa langsung dibuka tanpa instalasi desktop.",
      },
    ],
    faqHeading: "Pertanyaan yang Sering Diajukan",
    suiteHeading: "Jelajahi Suite Desktop Koda",
    suiteSubtitle: "Semua produk Koda berbagi arsitektur desktop native yang ringan dan local-first.",
    suiteCards: [
      {
        name: "Koda API",
        desc: "Client native REST, GraphQL, gRPC, WebSocket & SSE dengan local mock server.",
        href: "/id/koda-api",
        cta: "Lihat Koda API",
      },
      {
        name: "Koda DB",
        desc: "GUI SQL & NoSQL keyboard-first untuk 11 engine database.",
        href: "/id/koda-db",
        cta: "Lihat Koda DB",
      },
      {
        name: "Koda Term",
        desc: "Terminal native dan workspace SSH dengan SFTP, split pane & keychain terenkripsi.",
        href: "/id/koda-term",
        cta: "Lihat Koda Term",
      },
    ],
    ctaDownload: "Unduh Koda API",
    ctaDocs: "Baca Panduan Migrasi",
    ctaPricing: "Lihat Harga",
  },
} as const;

export function CompareContent({ locale = "en" }: { locale?: CompareLocale }) {
  const c = COMPARE_COPY[locale];
  const faqs = COMPARE_FAQS[locale];
  const prefix = locale === "id" ? "/id" : "";

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-blue-100 pb-6">
        <Link
          href={`${prefix}/koda-api`}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition hover:text-blue-700"
        >
          <LuArrowLeft className="h-3.5 w-3.5" />
          {c.backToHome}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <Badge
            variant="blue"
            className="gap-1.5 bg-blue-100 px-3 py-1 text-xs ring-0"
          >
            <LuScale className="h-3.5 w-3.5" />
            {c.badge}
          </Badge>
          <span className="text-xs text-slate-500">{c.lastUpdated}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {c.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{c.subtitle}</p>
      </div>

      <section className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/40 p-5 sm:p-6">
        <h2 className="text-base font-bold text-slate-900">{c.summaryTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">{c.summaryBody}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">{c.tableHeading}</h2>
        <Card padded={false} className="mt-4 overflow-x-auto border-blue-100 shadow-xs">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-blue-100 bg-blue-50/70 text-xs font-bold uppercase tracking-wider text-slate-700">
                <th scope="col" className="px-4 py-3.5 sm:px-5">
                  {c.columns.dimension}
                </th>
                <th scope="col" className="bg-blue-50 px-4 py-3.5 text-blue-700 sm:px-5">
                  {c.columns.koda}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.postman}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.insomnia}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.bruno}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.hoppscotch}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {c.rows.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <th scope="row" className="px-4 py-4 font-semibold text-slate-900 sm:px-5">
                    {row.dimension}
                  </th>
                  <td className="bg-blue-50/30 px-4 py-4 font-medium text-blue-800 sm:px-5">
                    <span className="inline-flex items-start gap-2">
                      <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{row.koda}</span>
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.postman}</td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.insomnia}</td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.bruno}</td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.hoppscotch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">{c.breakdownHeading}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.tools.map((tool) => (
            <article
              key={tool.name}
              className={`rounded-2xl border p-5 ${
                tool.name === "Koda API"
                  ? "border-blue-200 bg-blue-50/40"
                  : "border-slate-200 bg-white"
              }`}
            >
              <h3 className="text-base font-bold text-slate-900">{tool.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">{c.faqHeading}</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((faq) => (
            <article key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold text-slate-900">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">{c.suiteHeading}</h2>
        <p className="mt-1 text-sm text-slate-600">{c.suiteSubtitle}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {c.suiteCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/30"
            >
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700">
                {card.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{card.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                {card.cta}
                <LuArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={`${prefix}/koda-api#download`}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
        >
          {c.ctaDownload}
          <LuArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href={`${prefix}/koda-api/docs`}
          className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
        >
          {c.ctaDocs}
        </Link>
        <Link
          href={`${prefix}/pricing`}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          {c.ctaPricing}
        </Link>
      </div>
    </main>
  );
}
