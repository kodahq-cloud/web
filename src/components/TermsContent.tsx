"use client";

import Link from "next/link";
import { LuFileText, LuMail } from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";

const SUPPORT_EMAIL = "kodahq.cloud@gmail.com";
const LAST_UPDATED_EN = "December 30, 2026";
const LAST_UPDATED_ID = "30 Desember 2026";

const COPY = {
  en: {
    badge: "Legal",
    title: "Terms of Service",
    subtitle:
      "These terms govern your use of Koda API, Koda DB, Koda Term, and the services provided at kodahq.cloud.",
    updatedLabel: "Last updated",
    updatedDate: LAST_UPDATED_EN,
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: [
          "By downloading, installing, accessing, or using Koda API, Koda DB, Koda Term, or any website or service operated by KodaHQ (\"Koda\", \"we\", \"us\"), you agree to be bound by these Terms of Service. If you do not agree, do not use the software or services.",
        ],
      },
      {
        heading: "2. License Grant",
        body: [
          "Koda desktop applications are proprietary software. Subject to your compliance with these terms and any applicable subscription plan, we grant you a limited, non-exclusive, non-transferable, revocable license to install and use the software on devices you own or control for personal or internal business purposes.",
          "All rights, title, and interest in and to the software, documentation, branding, and related intellectual property remain the exclusive property of KodaHQ.",
        ],
      },
      {
        heading: "3. Restrictions",
        body: [
          "Unless expressly permitted in writing by KodaHQ, you may not:",
        ],
        bullets: [
          "Redistribute, sublicense, rent, lease, sell, or resell Koda installers or license keys.",
          "Modify, decompile, disassemble, or reverse engineer the software except to the extent permitted by applicable law.",
          "Bypass or tamper with license verification, authentication, or security mechanisms.",
          "Use the software or services for unlawful, abusive, or harmful activities.",
        ],
      },
      {
        heading: "4. Accounts & Subscriptions",
        body: [
          "Certain features may require a Koda account or a paid subscription (such as Pro or Enterprise plans). You are responsible for keeping your account credentials secure and for all activity under your account.",
          "Pricing, plan features, and billing cycles are published on our pricing page. Unless otherwise stated in an Enterprise agreement, paid subscriptions renew according to the selected billing period until canceled.",
        ],
      },
      {
        heading: "5. Local-First Data & Privacy",
        body: [
          "Koda applications are designed to be local-first. Your collections, queries, environments, SSH profiles, and workspace settings remain stored on your local device by default unless you explicitly enable cloud sync or other online features.",
          "You are solely responsible for backing up your local data and for the security of the credentials, endpoints, and databases you connect to using Koda.",
        ],
      },
      {
        heading: "6. Updates & Availability",
        body: [
          "We may release updates, patches, or new versions to improve functionality, compatibility, and security. We reserve the right to modify or discontinue features or services with reasonable notice where practicable.",
        ],
      },
      {
        heading: "7. Disclaimer of Warranties",
        body: [
          "To the maximum extent permitted by applicable law, Koda software and services are provided \"as is\" and \"as available\" without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement.",
        ],
      },
      {
        heading: "8. Limitation of Liability",
        body: [
          "To the maximum extent permitted by applicable law, KodaHQ shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, data, or business opportunities arising out of or related to your use of the software or services.",
        ],
      },
      {
        heading: "9. Changes to These Terms",
        body: [
          "We may update these Terms of Service from time to time. The updated version will be posted on this page with a revised \"Last updated\" date. Continued use of Koda after changes take effect constitutes acceptance of the updated terms.",
        ],
      },
      {
        heading: "10. Contact",
        body: [
          "If you have any questions about these Terms of Service, licensing, or Enterprise agreements, please contact us at:",
        ],
      },
    ],
    supportLinkLabel: "Visit Support",
    pricingLinkLabel: "View Pricing",
  },
  id: {
    badge: "Legal",
    title: "Syarat & Ketentuan",
    subtitle:
      "Ketentuan ini mengatur penggunaan Koda API, Koda DB, Koda Term, dan layanan yang tersedia di kodahq.cloud.",
    updatedLabel: "Terakhir diperbarui",
    updatedDate: LAST_UPDATED_ID,
    sections: [
      {
        heading: "1. Penerimaan Ketentuan",
        body: [
          "Dengan mengunduh, menginstal, mengakses, atau menggunakan Koda API, Koda DB, Koda Term, maupun situs web dan layanan yang dioperasikan oleh KodaHQ (\"Koda\", \"kami\"), Anda setuju untuk terikat dengan Syarat & Ketentuan ini. Jika tidak setuju, mohon jangan menggunakan perangkat lunak atau layanan kami.",
        ],
      },
      {
        heading: "2. Pemberian Lisensi",
        body: [
          "Aplikasi desktop Koda merupakan perangkat lunak proprietary (berhak cipta). Selama Anda mematuhi ketentuan ini dan paket langganan yang berlaku, kami memberikan lisensi terbatas, non-eksklusif, tidak dapat dipindahtangankan, dan dapat dicabut untuk menginstal serta menggunakan aplikasi pada perangkat milik atau di bawah kendali Anda untuk keperluan pribadi atau internal bisnis.",
          "Seluruh hak cipta, merek dagang, dan kekayaan intelektual atas perangkat lunak, dokumentasi, serta layanan tetap menjadi milik eksklusif KodaHQ.",
        ],
      },
      {
        heading: "3. Batasan Penggunaan",
        body: [
          "Kecuali diizinkan secara tertulis oleh KodaHQ, Anda tidak diperkenankan untuk:",
        ],
        bullets: [
          "Mendistribusikan ulang, mensublisensikan, menyewakan, atau menjual kembali installer maupun license key Koda.",
          "Memodifikasi, mendekompilasi, membongkar, atau melakukan reverse engineering terhadap aplikasi kecuali diizinkan oleh hukum yang berlaku.",
          "Melewati atau memanipulasi mekanisme verifikasi lisensi, autentikasi, atau keamanan.",
          "Menggunakan aplikasi atau layanan untuk aktivitas yang melanggar hukum atau merugikan pihak lain.",
        ],
      },
      {
        heading: "4. Akun & Langganan",
        body: [
          "Beberapa fitur memerlukan akun Koda atau langganan berbayar (seperti paket Pro atau Enterprise). Anda bertanggung jawab menjaga keamanan kredensial akun dan seluruh aktivitas yang terjadi di akun Anda.",
          "Harga, fitur paket, dan siklus penagihan ditampilkan pada halaman harga. Kecuali ditentukan lain dalam perjanjian Enterprise, langganan berbayar akan diperpanjang sesuai periode yang dipilih hingga dibatalkan.",
        ],
      },
      {
        heading: "5. Data Local-First & Privasi",
        body: [
          "Aplikasi Koda dirancang dengan pendekatan local-first. Koleksi, query, environment, profil SSH, dan pengaturan workspace disimpan secara default di perangkat lokal Anda, kecuali Anda mengaktifkan fitur sinkronisasi cloud atau layanan daring lainnya secara eksplisit.",
          "Anda bertanggung jawab penuh atas pencadangan (backup) data lokal serta keamanan kredensial, endpoint, dan database yang Anda hubungkan melalui Koda.",
        ],
      },
      {
        heading: "6. Pembaruan & Ketersediaan",
        body: [
          "Kami dapat merilis pembaruan, patch, atau versi baru untuk meningkatkan fungsi, kompatibilitas, dan keamanan. Kami berhak mengubah atau menghentikan fitur atau layanan dengan pemberitahuan yang wajar bila memungkinkan.",
        ],
      },
      {
        heading: "7. Penyangkalan Jaminan",
        body: [
          "Sejauh diizinkan oleh hukum yang berlaku, perangkat lunak dan layanan Koda disediakan \"sebagaimana adanya\" (\"as is\") tanpa jaminan apa pun, baik tersurat maupun tersirat, termasuk jaminan kelayakan jual, kesesuaian untuk tujuan tertentu, maupun bebas pelanggaran hak.",
        ],
      },
      {
        heading: "8. Batasan Tanggung Jawab",
        body: [
          "Sejauh diizinkan oleh hukum yang berlaku, KodaHQ tidak bertanggung jawab atas kerugian tidak langsung, insidental, khusus, atau konsekuensial, maupun kehilangan keuntungan, data, atau peluang bisnis yang timbul dari penggunaan aplikasi atau layanan kami.",
        ],
      },
      {
        heading: "9. Perubahan Ketentuan",
        body: [
          "Kami dapat memperbarui Syarat & Ketentuan ini sewaktu-waktu. Versi terbaru akan ditampilkan pada halaman ini dengan tanggal pembaruan terbaru. Penggunaan berkelanjutan setelah perubahan berlaku dianggap sebagai persetujuan atas ketentuan yang diperbarui.",
        ],
      },
      {
        heading: "10. Kontak",
        body: [
          "Jika Anda memiliki pertanyaan terkait Syarat & Ketentuan ini, lisensi, atau perjanjian Enterprise, silakan hubungi kami di:",
        ],
      },
    ],
    supportLinkLabel: "Kunjungi Bantuan",
    pricingLinkLabel: "Lihat Harga",
  },
};

export function TermsContent() {
  const { locale } = useLanguage();
  const isId = locale === "id";
  const prefix = isId ? "/id" : "";
  const copy = isId ? COPY.id : COPY.en;

  return (
    <main className="flex-1 bg-white">
      {/* Header */}
      <section className="border-b border-blue-100 bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 text-xs font-medium text-primary">
            <LuFileText className="h-3.5 w-3.5" />
            <span>{copy.badge}</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            {copy.subtitle}
          </p>
          <p className="mt-4 text-xs font-medium text-slate-500">
            {copy.updatedLabel}: {copy.updatedDate}
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="space-y-10">
          {copy.sections.map((section) => (
            <div key={section.heading} className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
                {section.heading}
              </h2>
              {section.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-600 sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Contact Box */}
          <div className="rounded-2xl border border-blue-100 bg-slate-50/80 p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <LuMail className="h-4 w-4" />
                  {SUPPORT_EMAIL}
                </a>
                <p className="text-xs text-slate-500">KodaHQ • Bandung, Indonesia</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                <Link
                  href={`${prefix}/support`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 transition hover:border-primary/40 hover:text-primary"
                >
                  {copy.supportLinkLabel}
                </Link>
                <Link
                  href={`${prefix}/pricing`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 transition hover:border-primary/40 hover:text-primary"
                >
                  {copy.pricingLinkLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
