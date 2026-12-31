"use client";

import Link from "next/link";
import { LuArrowRight, LuMail, LuMapPin, LuShieldCheck } from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";

const SUPPORT_EMAIL = "kodahq.cloud@gmail.com";

type Section = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

const COPY = {
  en: {
    badge: "Privacy Policy",
    title: "Your Data Stays Yours",
    subtitle:
      "Koda is built local-first. This policy explains what data our desktop apps and website collect, how we use it, and the choices you have.",
    lastUpdated: "Last updated: December 30, 2026",
    tocTitle: "On this page",
    summaryCards: [
      {
        title: "Local-First by Default",
        desc: "Your API collections, database connections, and terminal workspaces stay on your machine.",
      },
      {
        title: "No Data Selling",
        desc: "We never sell, rent, or trade your personal information or workspace data to third parties.",
      },
      {
        title: "Minimal Web Analytics",
        desc: "Only basic page-visit metrics and your language preference are used on kodahq.cloud.",
      },
    ],
    sections: [
      {
        id: "overview",
        title: "1. Overview",
        paragraphs: [
          "This Privacy Policy applies to the Koda website (kodahq.cloud) and Koda desktop applications, including Koda API, Koda DB, and Koda Term (collectively, \"Koda\"), operated by KodaHQ in Bandung, Indonesia.",
          "By using our website or applications, you agree to the practices described in this policy.",
        ],
      },
      {
        id: "desktop-apps",
        title: "2. Desktop Applications (Local-First Data)",
        paragraphs: [
          "Koda API, Koda DB, and Koda Term are designed to work offline and store your working data locally on your device by default.",
        ],
        bullets: [
          "Collections, requests, environments, SQL queries, connection profiles, and terminal configurations remain on your computer unless you explicitly choose to enable cloud sync.",
          "We do not read, transmit, or store your local workspace contents on Koda servers when you use the apps offline.",
        ],
      },
      {
        id: "website-data",
        title: "3. Website Data & Storage",
        paragraphs: [
          "When you visit kodahq.cloud, we use limited technical storage and analytics to keep the site functional and understand aggregate traffic:",
        ],
        bullets: [
          "Language preference: Stored locally in your browser via localStorage (koda_web_lang) so the site remembers your English or Indonesian preference.",
          "Visit analytics: A temporary per-tab identifier stored in sessionStorage (koda_visitor_session_id) along with the page path is sent to our analytics endpoint to measure active visits and page popularity.",
          "Third-party analytics: We use Google Tag Manager / Google Analytics (when configured) to collect aggregated usage metrics such as page views, browser type, and general region.",
        ],
      },
      {
        id: "accounts-billing",
        title: "4. Accounts, Cloud Sync & Billing",
        paragraphs: [
          "If you sign in to a Koda account, subscribe to a Pro or Enterprise plan, or opt in to cloud sync, we may process:",
        ],
        bullets: [
          "Account details such as your email address and display name for authentication and license management.",
          "Subscription and billing metadata required to activate and manage your plan.",
          "Encrypted workspace data solely to sync your data across your authorized devices.",
        ],
      },
      {
        id: "how-we-use",
        title: "5. How We Use Information",
        bullets: [
          "To deliver, maintain, and improve Koda applications and documentation.",
          "To respond to your support requests, bug reports, and billing inquiries.",
          "To manage licenses, authenticate accounts, and prevent abuse or unauthorized access.",
          "To understand aggregate website usage and release download trends.",
        ],
      },
      {
        id: "sharing",
        title: "6. Data Sharing & Third Parties",
        paragraphs: [
          "We do not sell or rent your personal data. We only share information when strictly necessary to operate the service (for example, infrastructure hosting, payment processing, or email delivery) or when required by applicable law.",
        ],
      },
      {
        id: "retention-security",
        title: "7. Data Retention & Security",
        paragraphs: [
          "Local data on your device stays under your control until you delete it. Account and support records are retained only as long as needed to provide the service or comply with legal obligations.",
          "We use reasonable technical and organizational safeguards to protect data in transit and at rest. However, no method of internet transmission or electronic storage is completely immune from risk.",
        ],
      },
      {
        id: "your-rights",
        title: "8. Your Choices & Rights",
        bullets: [
          "Use Koda desktop apps offline without creating an account.",
          "Clear your browser's localStorage and sessionStorage anytime to remove web preferences and temporary session IDs.",
          "Request access, correction, or deletion of your account or support email records by contacting us.",
        ],
      },
      {
        id: "updates",
        title: "9. Changes to This Policy",
        paragraphs: [
          "We may update this Privacy Policy from time to time to reflect product or legal changes. Any updates will be posted on this page with a revised \"Last updated\" date.",
        ],
      },
      {
        id: "contact",
        title: "10. Contact Us",
        paragraphs: [
          "If you have any questions about this Privacy Policy or how your data is handled, please contact us at kodahq.cloud@gmail.com or visit our Support page.",
        ],
      },
    ] satisfies readonly Section[],
    supportCta: "Visit Support Page",
    emailCta: "Email Privacy Team",
    location: "Bandung, Indonesia",
  },
  id: {
    badge: "Kebijakan Privasi",
    title: "Data Anda Tetap Milik Anda",
    subtitle:
      "Koda dibangun dengan pendekatan local-first. Kebijakan ini menjelaskan data apa yang dikumpulkan oleh aplikasi desktop dan situs web kami, bagaimana kami menggunakannya, serta pilihan yang Anda miliki.",
    lastUpdated: "Terakhir diperbarui: 30 Desember 2026",
    tocTitle: "Di halaman ini",
    summaryCards: [
      {
        title: "Local-First Secara Default",
        desc: "Collection API, koneksi database, dan workspace terminal Anda tetap tersimpan di perangkat Anda.",
      },
      {
        title: "Tidak Menjual Data",
        desc: "Kami tidak pernah menjual, menyewakan, atau memperdagangkan informasi pribadi maupun data workspace Anda kepada pihak ketiga.",
      },
      {
        title: "Analitik Web Minimal",
        desc: "Hanya metrik kunjungan halaman dasar dan preferensi bahasa yang digunakan di kodahq.cloud.",
      },
    ],
    sections: [
      {
        id: "overview",
        title: "1. Ringkasan",
        paragraphs: [
          "Kebijakan Privasi ini berlaku untuk situs web Koda (kodahq.cloud) dan aplikasi desktop Koda, termasuk Koda API, Koda DB, dan Koda Term (secara kolektif disebut \"Koda\"), yang dikelola oleh KodaHQ di Bandung, Indonesia.",
          "Dengan menggunakan situs web atau aplikasi kami, Anda menyetujui praktik yang dijelaskan dalam kebijakan ini.",
        ],
      },
      {
        id: "desktop-apps",
        title: "2. Aplikasi Desktop (Data Local-First)",
        paragraphs: [
          "Koda API, Koda DB, dan Koda Term dirancang untuk bekerja secara offline dan menyimpan data kerja Anda secara lokal di perangkat secara default.",
        ],
        bullets: [
          "Collection, request, environment, query SQL, profil koneksi, dan konfigurasi terminal tetap berada di komputer Anda kecuali Anda secara eksplisit mengaktifkan sinkronisasi cloud.",
          "Kami tidak membaca, mengirimkan, atau menyimpan isi workspace lokal Anda di server Koda saat Anda menggunakan aplikasi secara offline.",
        ],
      },
      {
        id: "website-data",
        title: "3. Data & Penyimpanan Situs Web",
        paragraphs: [
          "Saat Anda mengunjungi kodahq.cloud, kami menggunakan penyimpanan teknis dan analitik terbatas agar situs berfungsi dengan baik dan untuk memahami trafik secara agregat:",
        ],
        bullets: [
          "Preferensi bahasa: Disimpan secara lokal di browser melalui localStorage (koda_web_lang) agar situs mengingat pilihan Bahasa Inggris atau Indonesia Anda.",
          "Analitik kunjungan: ID sesi sementara per tab yang disimpan di sessionStorage (koda_visitor_session_id) beserta path halaman dikirim ke endpoint analitik kami untuk mengukur kunjungan aktif dan halaman populer.",
          "Analitik pihak ketiga: Kami menggunakan Google Tag Manager / Google Analytics (saat dikonfigurasi) untuk mengumpulkan metrik penggunaan agregat seperti tampilan halaman, jenis browser, dan wilayah umum.",
        ],
      },
      {
        id: "accounts-billing",
        title: "4. Akun, Cloud Sync & Billing",
        paragraphs: [
          "Jika Anda masuk ke akun Koda, berlangganan paket Pro atau Enterprise, atau mengaktifkan cloud sync, kami dapat memproses:",
        ],
        bullets: [
          "Detail akun seperti alamat email dan nama tampilan untuk autentikasi dan pengelolaan lisensi.",
          "Metadata langganan dan pembayaran yang diperlukan untuk mengaktifkan dan mengelola paket Anda.",
          "Data workspace terenkripsi semata-mata untuk menyinkronkan data di perangkat yang Anda otorisasi.",
        ],
      },
      {
        id: "how-we-use",
        title: "5. Cara Kami Menggunakan Informasi",
        bullets: [
          "Untuk menyediakan, memelihara, dan meningkatkan aplikasi serta dokumentasi Koda.",
          "Untuk menanggapi permintaan bantuan, laporan bug, dan pertanyaan billing Anda.",
          "Untuk mengelola lisensi, autentikasi akun, serta mencegah penyalahgunaan atau akses tidak sah.",
          "Untuk memahami penggunaan situs web dan tren unduhan rilis secara agregat.",
        ],
      },
      {
        id: "sharing",
        title: "6. Berbagi Data & Pihak Ketiga",
        paragraphs: [
          "Kami tidak menjual atau menyewakan data pribadi Anda. Kami hanya membagikan informasi jika benar-benar diperlukan untuk mengoperasikan layanan (misalnya hosting infrastruktur, pemrosesan pembayaran, atau pengiriman email) atau jika diwajibkan oleh hukum yang berlaku.",
        ],
      },
      {
        id: "retention-security",
        title: "7. Retensi Data & Keamanan",
        paragraphs: [
          "Data lokal di perangkat Anda tetap berada dalam kendali Anda hingga Anda menghapusnya. Data akun dan riwayat bantuan disimpan hanya selama diperlukan untuk menyediakan layanan atau memenuhi kewajiban hukum.",
          "Kami menerapkan langkah pengamanan teknis dan operasional yang wajar untuk melindungi data saat dikirim maupun disimpan. Namun, tidak ada metode transmisi internet atau penyimpanan elektronik yang sepenuhnya bebas risiko.",
        ],
      },
      {
        id: "your-rights",
        title: "8. Pilihan & Hak Anda",
        bullets: [
          "Menggunakan aplikasi desktop Koda secara offline tanpa membuat akun.",
          "Menghapus localStorage dan sessionStorage browser kapan saja untuk menghapus preferensi web dan ID sesi sementara.",
          "Meminta akses, koreksi, atau penghapusan data akun maupun riwayat email bantuan dengan menghubungi kami.",
        ],
      },
      {
        id: "updates",
        title: "9. Perubahan Kebijakan",
        paragraphs: [
          "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu mengikuti perubahan produk atau ketentuan hukum. Setiap pembaruan akan dipublikasikan di halaman ini dengan tanggal \"Terakhir diperbarui\" yang baru.",
        ],
      },
      {
        id: "contact",
        title: "10. Hubungi Kami",
        paragraphs: [
          "Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini atau cara kami mengelola data, silakan hubungi kami di kodahq.cloud@gmail.com atau kunjungi halaman Bantuan.",
        ],
      },
    ] satisfies readonly Section[],
    supportCta: "Buka Halaman Bantuan",
    emailCta: "Email Tim Privasi",
    location: "Bandung, Indonesia",
  },
} as const;

export function PrivacyContent() {
  const { locale } = useLanguage();
  const c = COPY[locale];
  const prefix = locale === "id" ? "/id" : "";

  return (
    <main className="flex-1 bg-white">
      {/* Hero */}
      <section className="border-b border-slate-200/70 bg-linear-to-b from-blue-50/70 via-white to-white">
        <div className="mx-auto max-w-5xl px-4 pb-12 pt-14 text-center sm:px-6 sm:pb-14 sm:pt-20">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">
            <LuShieldCheck className="h-3.5 w-3.5" />
            {c.badge}
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {c.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {c.subtitle}
          </p>
          <p className="mt-5 text-xs font-medium text-slate-500">{c.lastUpdated}</p>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 sm:pt-12">
        <div className="grid gap-4 md:grid-cols-3">
          {c.summaryCards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5"
            >
              <h2 className="text-sm font-semibold text-slate-900">{card.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Content + Sticky TOC */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          {/* Table of Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {c.tocTitle}
              </p>
              <nav className="mt-3 space-y-1.5">
                {c.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-lg px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-white hover:text-primary"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Policy Body */}
          <div className="space-y-8">
            {c.sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-b border-slate-100 pb-8 last:border-b-0 last:pb-0"
              >
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                  {section.title}
                </h2>
                {"paragraphs" in section && section.paragraphs ? (
                  <div className="mt-3 space-y-3">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-relaxed text-slate-600"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : null}
                {"bullets" in section && section.bullets ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 marker:text-primary">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}

            {/* Contact CTA */}
            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <LuMail className="h-3.5 w-3.5 text-primary" />
                  {SUPPORT_EMAIL}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <LuMapPin className="h-3.5 w-3.5 text-primary" />
                  {c.location}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={`${prefix}/support`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
                >
                  {c.supportCta}
                  <LuArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                    "Privacy Inquiry",
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {c.emailCta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
