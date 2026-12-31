import Link from "next/link";
import { LuArrowLeft, LuArrowRight, LuCircleCheck, LuScale } from "react-icons/lu";

export type DbCompareLocale = "en" | "id";

export const KODA_DB_COMPARE_FAQS = {
  en: [
    {
      question: "Which database GUI handles SQL, NoSQL, Vector, and Search in one lightweight app?",
      answer:
        "Koda DB supports 11 engines—PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, ClickHouse, MongoDB, Redis, Qdrant, and Elasticsearch—inside one lightweight native desktop app built for keyboard-first workflows.",
    },
    {
      question: "How is Koda DB different from DBeaver?",
      answer:
        "DBeaver runs on Java/Eclipse and supports a very broad catalog of JDBC drivers, but feels heavier to start and navigate. Koda DB focuses on fast native desktop startup, keyboard-first SQL/NoSQL editing, and built-in support for modern OLAP, Vector (Qdrant), and Search (Elasticsearch) engines without driver clutter.",
    },
    {
      question: "How is Koda DB different from TablePlus and DataGrip?",
      answer:
        "DataGrip is a full JetBrains Java IDE best suited for developers already using IntelliJ tooling, while TablePlus is a polished native SQL/NoSQL GUI priced per license/seat. Koda DB offers a local-first free tier, affordable team pricing, and unified support for Qdrant, ClickHouse, MongoDB, Redis, and Elasticsearch alongside relational databases.",
    },
    {
      question: "Does Koda DB store database credentials locally?",
      answer:
        "Yes. Koda DB is 100% local-first by default with encrypted local connection profiles. Optional team sync via Koda Cloud is available only when you need shared encrypted workspaces.",
    },
  ],
  id: [
    {
      question: "Database GUI mana yang mendukung SQL, NoSQL, Vector, dan Search dalam satu aplikasi ringan?",
      answer:
        "Koda DB mendukung 11 engine—PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, ClickHouse, MongoDB, Redis, Qdrant, dan Elasticsearch—dalam satu aplikasi desktop native yang ringan dan keyboard-first.",
    },
    {
      question: "Apa beda Koda DB dengan DBeaver?",
      answer:
        "DBeaver berjalan di atas Java/Eclipse dengan katalog driver JDBC sangat luas, namun cenderung lebih berat saat startup. Koda DB berfokus pada performa desktop native yang cepat, editor keyboard-first, serta dukungan bawaan untuk ClickHouse, Qdrant, dan Elasticsearch tanpa kerumitan instalasi driver.",
    },
    {
      question: "Apa beda Koda DB dengan TablePlus dan DataGrip?",
      answer:
        "DataGrip adalah IDE Java dari JetBrains yang cocok untuk pengguna ekosistem IntelliJ, sedangkan TablePlus adalah GUI SQL/NoSQL native berlisensi per seat. Koda DB menawarkan paket gratis local-first, harga terjangkau, serta dukungan terpadu untuk SQL, OLAP, NoSQL, Vector, dan Search.",
    },
    {
      question: "Apakah kredensial database di Koda DB disimpan secara lokal?",
      answer:
        "Ya. Koda DB bersifat 100% local-first dengan profil koneksi terenkripsi secara lokal. Sync tim melalui Koda Cloud bersifat opsional jika Anda butuh berbagi workspace secara aman.",
    },
  ],
} as const;

const COPY = {
  en: {
    backToProduct: "Back to Koda DB",
    badge: "Database GUI Comparison · 2026",
    title: "DBeaver vs TablePlus vs DataGrip vs Koda DB",
    subtitle:
      "Compare architecture, engine coverage, startup speed, offline privacy, and pricing models across four popular desktop database clients.",
    lastUpdated: "Last updated: December 30, 2026",
    summaryTitle: "Short Answer",
    summaryBody:
      "Choose Koda DB if you want one lightweight, keyboard-first native desktop client covering 11 modern engines (SQL, ClickHouse, MongoDB, Redis, Qdrant, Elasticsearch) with local-first encrypted profiles and optional team sync. Choose DBeaver for niche JDBC drivers, TablePlus for macOS-centric SQL workflows, or DataGrip if your team lives inside JetBrains IDEs.",
    tableHeading: "Feature & Architecture Comparison",
    columns: {
      dimension: "Feature",
      koda: "Koda DB",
      dbeaver: "DBeaver",
      tableplus: "TablePlus",
      datagrip: "DataGrip",
    },
    rows: [
      {
        dimension: "Runtime & Speed",
        koda: "Native desktop app (fast startup, lightweight)",
        dbeaver: "Java / Eclipse RCP (heavier startup & RAM)",
        tableplus: "Native desktop app (fast startup)",
        datagrip: "JetBrains JVM IDE (heavier RAM footprint)",
      },
      {
        dimension: "SQL Engines",
        koda: "PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle",
        dbeaver: "Broad JDBC coverage (100+ databases)",
        tableplus: "PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, etc.",
        datagrip: "PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, etc.",
      },
      {
        dimension: "OLAP / NoSQL / Vector / Search",
        koda: "ClickHouse, MongoDB, Redis, Qdrant, Elasticsearch",
        dbeaver: "Mostly in paid PRO editions",
        tableplus: "ClickHouse, MongoDB, Redis, Cassandra",
        datagrip: "ClickHouse, MongoDB, Redis (via drivers/plugins)",
      },
      {
        dimension: "Offline & Local-First",
        koda: "100% local-first encrypted connection profiles",
        dbeaver: "Local-first workspace files",
        tableplus: "Local-first connection storage",
        datagrip: "Local project files",
      },
      {
        dimension: "Team Sync & Encryption",
        koda: "Optional Zero-Knowledge encrypted Koda Cloud sync",
        dbeaver: "Git / Team Edition (paid)",
        tableplus: "Export/import or external sync",
        datagrip: "Settings sync / VCS sharing",
      },
      {
        dimension: "Free Tier",
        koda: "Free local-first core SQL/NoSQL workflows",
        dbeaver: "Community Edition (open source, SQL-focused)",
        tableplus: "Free trial with tab/window limits",
        datagrip: "Paid subscription (free trial / non-commercial options)",
      },
    ],
    breakdownHeading: "Which Database Client Fits Your Stack?",
    tools: [
      {
        name: "Koda DB",
        body: "Best for backend and full-stack teams juggling relational SQL alongside ClickHouse, MongoDB, Redis, Qdrant, and Elasticsearch in one fast native desktop client.",
      },
      {
        name: "DBeaver",
        body: "Best for data engineers who need obscure or legacy JDBC drivers and don't mind a heavier Eclipse/Java interface.",
      },
      {
        name: "TablePlus",
        body: "Best for developers who want a clean, native single-database SQL GUI and are comfortable with per-seat commercial licensing.",
      },
      {
        name: "DataGrip",
        body: "Best for developers already using IntelliJ IDEA, PyCharm, or GoLand who prefer JetBrains' deep SQL refactoring and JVM IDE shortcuts.",
      },
    ],
    faqHeading: "Frequently Asked Questions",
    suiteHeading: "Explore the Koda Desktop Suite",
    suiteCards: [
      {
        name: "Koda DB",
        desc: "Keyboard-first SQL & NoSQL GUI supporting 11 database engines.",
        href: "/koda-db",
        cta: "Explore Koda DB",
      },
      {
        name: "Koda API",
        desc: "Native REST, GraphQL, gRPC, WebSocket & SSE client (< 20 MB idle RAM).",
        href: "/koda-api",
        cta: "Explore Koda API",
      },
      {
        name: "Koda Term",
        desc: "Native terminal and SSH workspace with SFTP & encrypted keychain.",
        href: "/koda-term",
        cta: "Explore Koda Term",
      },
    ],
    ctaDownload: "Download Koda DB",
    ctaPricing: "View Pricing",
  },
  id: {
    backToProduct: "Kembali ke Koda DB",
    badge: "Perbandingan Database GUI · 2026",
    title: "DBeaver vs TablePlus vs DataGrip vs Koda DB",
    subtitle:
      "Bandingkan arsitektur, dukungan engine database, kecepatan startup, privasi offline, dan skema gratis/berbayar dari empat client database desktop populer.",
    lastUpdated: "Terakhir diperbarui: 30 Desember 2026",
    summaryTitle: "Jawaban Singkat",
    summaryBody:
      "Pilih Koda DB jika Anda menginginkan satu client desktop native yang ringan dan keyboard-first untuk 11 engine modern (SQL, ClickHouse, MongoDB, Redis, Qdrant, Elasticsearch) dengan profil terenkripsi local-first dan opsi sync tim. Pilih DBeaver untuk driver JDBC langka, TablePlus untuk GUI SQL native sederhana, atau DataGrip jika tim Anda sudah terbiasa dengan IDE JetBrains.",
    tableHeading: "Perbandingan Fitur & Arsitektur",
    columns: {
      dimension: "Fitur",
      koda: "Koda DB",
      dbeaver: "DBeaver",
      tableplus: "TablePlus",
      datagrip: "DataGrip",
    },
    rows: [
      {
        dimension: "Runtime & Kecepatan",
        koda: "Aplikasi desktop native (startup cepat & ringan)",
        dbeaver: "Java / Eclipse RCP (startup & RAM lebih berat)",
        tableplus: "Aplikasi desktop native (startup cepat)",
        datagrip: "JetBrains JVM IDE (RAM lebih besar)",
      },
      {
        dimension: "Engine SQL",
        koda: "PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle",
        dbeaver: "Dukungan JDBC sangat luas (100+ database)",
        tableplus: "PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, dll.",
        datagrip: "PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, dll.",
      },
      {
        dimension: "OLAP / NoSQL / Vector / Search",
        koda: "ClickHouse, MongoDB, Redis, Qdrant, Elasticsearch",
        dbeaver: "Sebagian besar di edisi PRO berbayar",
        tableplus: "ClickHouse, MongoDB, Redis, Cassandra",
        datagrip: "ClickHouse, MongoDB, Redis (via driver/plugin)",
      },
      {
        dimension: "Offline & Local-First",
        koda: "100% local-first dengan profil koneksi terenkripsi",
        dbeaver: "File workspace lokal",
        tableplus: "Penyimpanan koneksi lokal",
        datagrip: "File proyek lokal",
      },
      {
        dimension: "Sync Tim & Enkripsi",
        koda: "Opsional Zero-Knowledge via Koda Cloud",
        dbeaver: "Git / Team Edition (berbayar)",
        tableplus: "Ekspor/impor atau sync eksternal",
        datagrip: "Settings sync / berbagi via VCS",
      },
      {
        dimension: "Paket Gratis",
        koda: "Gratis local-first untuk alur kerja SQL/NoSQL inti",
        dbeaver: "Community Edition (open source, fokus SQL)",
        tableplus: "Uji coba gratis dengan batas tab/window",
        datagrip: "Berlangganan berbayar (trial / opsi non-komersial)",
      },
    ],
    breakdownHeading: "Mana yang Paling Cocok untuk Stack Anda?",
    tools: [
      {
        name: "Koda DB",
        body: "Cocok untuk tim backend & full-stack yang memakai SQL relasional sekaligus ClickHouse, MongoDB, Redis, Qdrant, dan Elasticsearch dalam satu aplikasi desktop native.",
      },
      {
        name: "DBeaver",
        body: "Cocok untuk data engineer yang membutuhkan driver JDBC legacy/khusus dan tidak keberatan dengan antarmuka Java/Eclipse yang lebih berat.",
      },
      {
        name: "TablePlus",
        body: "Cocok untuk developer yang menginginkan GUI SQL native minimalis dengan lisensi komersial per seat.",
      },
      {
        name: "DataGrip",
        body: "Cocok untuk pengguna IntelliJ IDEA, PyCharm, atau GoLand yang mengandalkan fitur refactoring SQL khas JetBrains.",
      },
    ],
    faqHeading: "Pertanyaan yang Sering Diajukan",
    suiteHeading: "Jelajahi Suite Desktop Koda",
    suiteCards: [
      {
        name: "Koda DB",
        desc: "GUI SQL & NoSQL keyboard-first untuk 11 engine database.",
        href: "/id/koda-db",
        cta: "Lihat Koda DB",
      },
      {
        name: "Koda API",
        desc: "Client native REST, GraphQL, gRPC, WebSocket & SSE (RAM idle < 20 MB).",
        href: "/id/koda-api",
        cta: "Lihat Koda API",
      },
      {
        name: "Koda Term",
        desc: "Terminal native dan workspace SSH dengan SFTP & keychain terenkripsi.",
        href: "/id/koda-term",
        cta: "Lihat Koda Term",
      },
    ],
    ctaDownload: "Unduh Koda DB",
    ctaPricing: "Lihat Harga",
  },
} as const;

export function KodaDbCompareContent({ locale = "en" }: { locale?: DbCompareLocale }) {
  const c = COPY[locale];
  const faqs = KODA_DB_COMPARE_FAQS[locale];
  const prefix = locale === "id" ? "/id" : "";

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-emerald-100 pb-6">
        <Link
          href={`${prefix}/koda-db`}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 transition hover:text-emerald-800"
        >
          <LuArrowLeft className="h-3.5 w-3.5" />
          {c.backToProduct}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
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

      <section className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5 sm:p-6">
        <h2 className="text-base font-bold text-slate-900">{c.summaryTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">{c.summaryBody}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">{c.tableHeading}</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-emerald-100 bg-white shadow-xs">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-emerald-100 bg-emerald-50/70 text-xs font-bold uppercase tracking-wider text-slate-700">
                <th scope="col" className="px-4 py-3.5 sm:px-5">
                  {c.columns.dimension}
                </th>
                <th scope="col" className="bg-emerald-50 px-4 py-3.5 text-emerald-800 sm:px-5">
                  {c.columns.koda}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.dbeaver}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.tableplus}
                </th>
                <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {c.columns.datagrip}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {c.rows.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <th scope="row" className="px-4 py-4 font-semibold text-slate-900 sm:px-5">
                    {row.dimension}
                  </th>
                  <td className="bg-emerald-50/30 px-4 py-4 font-medium text-emerald-900 sm:px-5">
                    <span className="inline-flex items-start gap-2">
                      <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{row.koda}</span>
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.dbeaver}</td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.tableplus}</td>
                  <td className="px-4 py-4 text-slate-600 sm:px-5">{row.datagrip}</td>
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
                tool.name === "Koda DB"
                  ? "border-emerald-200 bg-emerald-50/40"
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
              className="group rounded-xl border border-slate-200 p-4 transition hover:border-emerald-200 hover:bg-emerald-50/30"
            >
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                {card.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{card.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                {card.cta}
                <LuArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={`${prefix}/koda-db#download`}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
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
