import Link from "next/link";
import { LuArrowLeft, LuArrowRight, LuCircleCheck, LuScale } from "react-icons/lu";

export type TermCompareLocale = "en" | "id";

export const KODA_TERM_COMPARE_FAQS = {
  en: [
    {
      question: "What is the best lightweight local-first alternative to Termius?",
      answer:
        "Koda Term is a native desktop terminal and SSH session manager built for offline-first workflows with saved host profiles, split panes, SFTP, port forwarding, and an encrypted local keychain—without forcing cloud account login.",
    },
    {
      question: "How is Koda Term different from Tabby?",
      answer:
        "Tabby is built with Electron/TypeScript and offers a large plugin ecosystem, but uses more memory than a native app. Koda Term focuses on lightweight native desktop speed, built-in SSH/SFTP/port forwarding workflows, and shared themes across Koda API and Koda DB.",
    },
    {
      question: "How is Koda Term different from Warp?",
      answer:
        "Warp is a modern terminal focused on AI command assistance and cloud-backed team features. Koda Term is built for developers who prioritize 100% local-first SSH host management, SFTP file transfers, port forwarding, and encrypted keychain privacy.",
    },
    {
      question: "Does Koda Term include SFTP and port forwarding?",
      answer:
        "Yes. Koda Term includes built-in SFTP browsing/file transfer, local/remote/dynamic port forwarding, split panes, reusable command snippets, and saved SSH host profiles.",
    },
  ],
  id: [
    {
      question: "Apa alternatif Termius yang ringan dan local-first?",
      answer:
        "Koda Term adalah terminal desktop native dan pengelola sesi SSH yang dirancang offline-first dengan profil host tersimpan, split pane, SFTP, port forwarding, dan keychain lokal terenkripsi tanpa wajib login cloud.",
    },
    {
      question: "Apa beda Koda Term dengan Tabby?",
      answer:
        "Tabby dibangun dengan Electron/TypeScript dan punya banyak plugin, namun memakan RAM lebih besar. Koda Term berfokus pada performa desktop native yang ringan, fitur SSH/SFTP/port forwarding bawaan, serta 10 theme yang seragam dengan Koda API dan Koda DB.",
    },
    {
      question: "Apa beda Koda Term dengan Warp?",
      answer:
        "Warp adalah terminal modern yang menonjolkan fitur AI dan kolaborasi cloud. Koda Term ditujukan untuk developer yang mengutamakan pengelolaan host SSH 100% local-first, transfer file SFTP, port forwarding, dan privasi keychain terenkripsi.",
    },
    {
      question: "Apakah Koda Term sudah mendukung SFTP dan port forwarding?",
      answer:
        "Ya. Koda Term sudah dilengkapi browser/transfer file SFTP bawaan, port forwarding (local, remote, dynamic), split pane, snippet perintah, dan profil host SSH tersimpan.",
    },
  ],
} as const;

const COPY = {
  en: {
    backToProduct: "Back to Koda Term",
    badge: "SSH Client & Terminal Comparison · 2026",
    title: "Termius vs Tabby vs Warp vs Koda Term",
    subtitle:
      "Compare architecture, SSH host management, SFTP, port forwarding, and offline-first privacy across four popular developer terminals.",
    lastUpdated: "Last updated: December 30, 2026",
    summaryTitle: "Short Answer",
    summaryBody:
      "Choose Koda Term if you want a fast, local-first native terminal and SSH workspace with built-in SFTP, port forwarding, encrypted keychain, and split panes—without mandatory cloud accounts. Choose Termius for cross-device mobile SSH sync, Tabby for Electron plugins, or Warp for AI-assisted local shell workflows.",
    tableHeading: "Feature & Architecture Comparison",
    columns: {
      dimension: "Feature",
      koda: "Koda Term",
      termius: "Termius",
      tabby: "Tabby",
      warp: "Warp",
    },
    rows: [
      {
        dimension: "Runtime & Architecture",
        koda: "Native desktop app (lightweight)",
        termius: "Electron / cross-platform app",
        tabby: "Electron / TypeScript",
        warp: "Native GPU-accelerated app",
      },
      {
        dimension: "Offline & Local-First",
        koda: "100% local-first; no mandatory login",
        termius: "Cloud-first account sync model",
        tabby: "Local-first config files",
        warp: "Optional/account-based cloud features",
      },
      {
        dimension: "SSH Host Manager",
        koda: "Built-in host profiles & encrypted keychain",
        termius: "Built-in vaults & SSH host sync",
        tabby: "Built-in SSH profiles",
        warp: "CLI SSH (wrapper/workflow focused)",
      },
      {
        dimension: "Built-in SFTP & Port Forwarding",
        koda: "Yes — SFTP browser & port forwarding",
        termius: "Yes (SFTP & port forwarding)",
        tabby: "Yes (SFTP & port forwarding)",
        warp: "External CLI tools (scp/ssh -L)",
      },
      {
        dimension: "Split Panes & Snippets",
        koda: "Split panes, tabs & command snippets",
        termius: "Split views & snippets (tier-dependent)",
        tabby: "Split panes & profiles",
        warp: "Split panes, blocks & workflows",
      },
      {
        dimension: "Suite Integration",
        koda: "10 shared themes across Koda API & Koda DB",
        termius: "Standalone SSH workspace",
        tabby: "Standalone terminal",
        warp: "Standalone terminal",
      },
    ],
    breakdownHeading: "Which Terminal Should You Choose?",
    tools: [
      {
        name: "Koda Term",
        body: "Best for engineers managing servers locally who want native speed, saved SSH profiles, built-in SFTP, port forwarding, and an encrypted keychain without forced cloud accounts.",
      },
      {
        name: "Termius",
        body: "Best for ops teams that need paid cloud-synced SSH vaults across desktop and mobile (iOS/Android) clients.",
      },
      {
        name: "Tabby",
        body: "Best for developers who want an open-source, heavily customizable Electron terminal with community plugins.",
      },
      {
        name: "Warp",
        body: "Best for developers who primarily want a GPU-accelerated local shell with built-in AI command suggestions and block-based output.",
      },
    ],
    faqHeading: "Frequently Asked Questions",
    suiteHeading: "Explore the Koda Desktop Suite",
    suiteCards: [
      {
        name: "Koda Term",
        desc: "Native terminal and SSH workspace with SFTP & encrypted keychain.",
        href: "/koda-term",
        cta: "Explore Koda Term",
      },
      {
        name: "Koda API",
        desc: "Native REST, GraphQL, gRPC, WebSocket & SSE client (< 20 MB idle RAM).",
        href: "/koda-api",
        cta: "Explore Koda API",
      },
      {
        name: "Koda DB",
        desc: "Keyboard-first SQL & NoSQL GUI supporting 11 database engines.",
        href: "/koda-db",
        cta: "Explore Koda DB",
      },
    ],
    ctaDownload: "Download Koda Term",
    ctaPricing: "View Pricing",
  },
  id: {
    backToProduct: "Kembali ke Koda Term",
    badge: "Perbandingan SSH Client & Terminal · 2026",
    title: "Termius vs Tabby vs Warp vs Koda Term",
    subtitle:
      "Bandingkan arsitektur, manajemen host SSH, SFTP, port forwarding, dan privasi offline-first dari empat terminal developer populer.",
    lastUpdated: "Terakhir diperbarui: 30 Desember 2026",
    summaryTitle: "Jawaban Singkat",
    summaryBody:
      "Pilih Koda Term jika Anda menginginkan terminal native dan workspace SSH yang ringan, local-first, dengan SFTP bawaan, port forwarding, keychain terenkripsi, dan split pane tanpa wajib login cloud. Pilih Termius untuk sinkronisasi SSH ke aplikasi mobile, Tabby untuk plugin Electron, atau Warp untuk alur kerja shell lokal berbasis AI.",
    tableHeading: "Perbandingan Fitur & Arsitektur",
    columns: {
      dimension: "Fitur",
      koda: "Koda Term",
      termius: "Termius",
      tabby: "Tabby",
      warp: "Warp",
    },
    rows: [
      {
        dimension: "Runtime & Arsitektur",
        koda: "Aplikasi desktop native (ringan)",
        termius: "Electron / aplikasi lintas platform",
        tabby: "Electron / TypeScript",
        warp: "Aplikasi native GPU-accelerated",
      },
      {
        dimension: "Offline & Local-First",
        koda: "100% local-first; tanpa login wajib",
        termius: "Berbasis akun cloud untuk sync",
        tabby: "File konfigurasi lokal",
        warp: "Fitur cloud opsional/berbasis akun",
      },
      {
        dimension: "Manajer Host SSH",
        koda: "Profil host & keychain terenkripsi bawaan",
        termius: "Vault & sinkronisasi host SSH",
        tabby: "Profil SSH bawaan",
        warp: "SSH via CLI",
      },
      {
        dimension: "SFTP & Port Forwarding",
        koda: "Ya — browser SFTP & port forwarding",
        termius: "Ya (SFTP & port forwarding)",
        tabby: "Ya (SFTP & port forwarding)",
        warp: "Tool CLI eksternal (scp/ssh -L)",
      },
      {
        dimension: "Split Pane & Snippet",
        koda: "Split pane, tab & snippet perintah",
        termius: "Split view & snippet (tergantung paket)",
        tabby: "Split pane & profil",
        warp: "Split pane, blocks & workflows",
      },
      {
        dimension: "Integrasi Suite",
        koda: "10 theme seragam dengan Koda API & Koda DB",
        termius: "Workspace SSH mandiri",
        tabby: "Terminal mandiri",
        warp: "Terminal mandiri",
      },
    ],
    breakdownHeading: "Mana yang Paling Cocok untuk Anda?",
    tools: [
      {
        name: "Koda Term",
        body: "Cocok untuk engineer yang mengelola server secara lokal dengan kecepatan native, profil SSH tersimpan, SFTP bawaan, port forwarding, dan keychain terenkripsi.",
      },
      {
        name: "Termius",
        body: "Cocok untuk tim ops yang membutuhkan vault SSH berbayar dengan sinkronisasi cloud ke desktop dan mobile (iOS/Android).",
      },
      {
        name: "Tabby",
        body: "Cocok untuk developer yang menginginkan terminal open-source berbasis Electron dengan ekosistem plugin komunitas.",
      },
      {
        name: "Warp",
        body: "Cocok untuk developer yang fokus pada shell lokal cepat dengan saran perintah AI dan tampilan output berbasis blok.",
      },
    ],
    faqHeading: "Pertanyaan yang Sering Diajukan",
    suiteHeading: "Jelajahi Suite Desktop Koda",
    suiteCards: [
      {
        name: "Koda Term",
        desc: "Terminal native dan workspace SSH dengan SFTP & keychain terenkripsi.",
        href: "/id/koda-term",
        cta: "Lihat Koda Term",
      },
      {
        name: "Koda API",
        desc: "Client native REST, GraphQL, gRPC, WebSocket & SSE (RAM idle < 20 MB).",
        href: "/id/koda-api",
        cta: "Lihat Koda API",
      },
      {
        name: "Koda DB",
        desc: "GUI SQL & NoSQL keyboard-first untuk 11 engine database.",
        href: "/id/koda-db",
        cta: "Lihat Koda DB",
      },
    ],
    ctaDownload: "Unduh Koda Term",
    ctaPricing: "Lihat Harga",
  },
} as const;

export function KodaTermCompareContent({ locale = "en" }: { locale?: TermCompareLocale }) {
  const c = COPY[locale];
  const faqs = KODA_TERM_COMPARE_FAQS[locale];
  const prefix = locale === "id" ? "/id" : "";

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-sky-100 pb-6">
        <Link
          href={`${prefix}/koda-term`}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 transition hover:text-sky-800"
        >
          <LuArrowLeft className="h-3.5 w-3.5" />
          {c.backToProduct}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            <LuScale className="h-3.5 w-3.5" />
            {c.badge}
          </span>
          <span className="text-xs text-slate-500">{c.lastUpdated}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {c.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{c.subtitle}</p>
      </div>

      <section className="mt-8 rounded-2xl border border-sky-100 bg-sky-50/40 p-5 sm:p-6">
        <h2 className="text-base font-bold text-slate-900">{c.summaryTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">{c.summaryBody}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">{c.tableHeading}</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-sky-100 bg-white shadow-xs">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-sky-100 bg-sky-50/70 text-xs font-bold uppercase tracking-wider text-slate-700">
                <th scope="col" className="px-4 py-3.5 sm:px-5">
                  {c.columns.dimension}
                </th>
                <th scope="col" className="bg-sky-50 px-4 py-3.5 text-sky-800 sm:px-5">
                  {c.columns.koda}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.termius}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.tabby}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.warp}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {c.rows.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <th scope="row" className="px-4 py-4 font-semibold text-slate-900 sm:px-5">
                    {row.dimension}
                  </th>
                  <td className="bg-sky-50/30 px-4 py-4 font-medium text-sky-900 sm:px-5">
                    <span className="inline-flex items-start gap-2">
                      <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                      <span>{row.koda}</span>
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.termius}</td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.tabby}</td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.warp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">{c.breakdownHeading}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {c.tools.map((tool) => (
            <article
              key={tool.name}
              className={`rounded-2xl border p-5 ${
                tool.name === "Koda Term"
                  ? "border-sky-200 bg-sky-50/40"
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
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {c.suiteCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-xl border border-slate-200 p-4 transition hover:border-sky-200 hover:bg-sky-50/30"
            >
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-700">
                {card.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{card.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                {card.cta}
                <LuArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={`${prefix}/koda-term#download`}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-sky-700"
        >
          {c.ctaDownload}
          <LuArrowRight className="h-4 w-4" />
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
