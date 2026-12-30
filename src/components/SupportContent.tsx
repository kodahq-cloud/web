"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  HelpCircle,
  LifeBuoy,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const SUPPORT_EMAIL = "kodahq.cloud@gmail.com";
const GITHUB_URL = "https://github.com/kodahq-cloud";

const COPY = {
  en: {
    badge: "Support",
    title: "How can we help?",
    subtitle:
      "Get technical help for Koda API, Koda DB, and Koda Term — or reach out about billing, Pro licenses, and Enterprise plans.",
    emailTitle: "Email Support",
    emailDesc:
      "Direct help from the Koda team for technical issues, billing, licenses, and partnership inquiries.",
    emailAction: "Send an email",
    copyEmail: "Copy email",
    copied: "Copied!",
    githubTitle: "GitHub",
    githubDesc:
      "Browse repositories, track public releases, report bugs, or suggest new features for the Koda suite.",
    githubAction: "Open GitHub",
    docsTitle: "Docs & Releases",
    docsDesc:
      "Check quick-start guides, platform install notes, and download older or latest builds.",
    docsAction: "View documentation",
    formTitle: "Send a Support Message",
    formSubtitle:
      "Fill out the details below and your message will go straight to our support inbox.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Your Email",
    emailPlaceholder: "you@example.com",
    productLabel: "Product",
    topicLabel: "Topic",
    messageLabel: "Message",
    messagePlaceholder:
      "Describe your question or issue. For bugs, include your OS, app version, and steps to reproduce.",
    submitLabel: "Send Message",
    submittingLabel: "Sending...",
    successTitle: "Message received!",
    successDesc:
      "Thanks for reaching out. Your support ticket has been saved and our team will follow up at your email address.",
    ticketIdLabel: "Ticket ID",
    sendAnother: "Send another message",
    errorFallback:
      "Failed to send your message. Please try again or email us directly.",
    directNote: "Or email us directly at",
    products: [
      { value: "Koda API", label: "Koda API" },
      { value: "Koda DB", label: "Koda DB" },
      { value: "Koda Term", label: "Koda Term" },
      { value: "Billing & Account", label: "Billing & Account" },
      { value: "General", label: "General Inquiry" },
    ],
    topics: [
      { value: "Technical Help", label: "Technical Help" },
      { value: "Bug Report", label: "Bug Report" },
      { value: "Feature Request", label: "Feature Request" },
      { value: "Billing & License", label: "Billing & License" },
      { value: "Enterprise / Teams", label: "Enterprise / Teams" },
    ],
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Quick answers to the most common support questions.",
    faqs: [
      {
        question: "What should I include when reporting a bug?",
        answer:
          "Please include the product name (Koda API, Koda DB, or Koda Term), app version, your operating system (macOS, Windows, or Linux), steps to reproduce the issue, and any relevant screenshots or error messages.",
      },
      {
        question: "How do I get help with billing, Pro upgrades, or Enterprise plans?",
        answer:
          "Email us at kodahq.cloud@gmail.com with the subject mentioning your account email and product. For Enterprise seat allocations, custom agreements, or invoicing, select the Enterprise / Teams topic in the form above.",
      },
      {
        question: "Where is my local data stored?",
        answer:
          "Koda apps are built local-first. Your collections, environments, and workspace settings stay on your machine by default unless you explicitly opt into encrypted cloud sync.",
      },
      {
        question: "Which operating systems are supported?",
        answer:
          "Koda desktop apps support macOS, Windows, and Linux. You can check the latest builds and previous versions in the release archive for each product.",
      },
      {
        question: "Do you offer installation help for macOS or Linux?",
        answer:
          "Yes. Visit the release archive or documentation pages for platform-specific verification and install instructions, or email us if you run into permission or package issues.",
      },
    ],
    quickLinksTitle: "Release Archives",
    location: "Bandung, Indonesia",
    status: "All Systems Operational",
    privacyNote: "Local-first & privacy-focused",
    mailTemplateIntro: "Hi Koda Support,",
    mailTemplateName: "Name",
    mailTemplateEmail: "Reply-To Email",
    mailTemplateProduct: "Product",
    mailTemplateTopic: "Topic",
  },
  id: {
    badge: "Bantuan",
    title: "Ada yang bisa kami bantu?",
    subtitle:
      "Dapatkan bantuan teknis untuk Koda API, Koda DB, dan Koda Term — atau hubungi kami terkait billing, lisensi Pro, dan paket Enterprise.",
    emailTitle: "Support Email",
    emailDesc:
      "Bantuan langsung dari tim Koda untuk kendala teknis, billing, lisensi, dan pertanyaan kerja sama.",
    emailAction: "Kirim email",
    copyEmail: "Salin email",
    copied: "Disalin!",
    githubTitle: "GitHub",
    githubDesc:
      "Lihat repository, pantau rilis publik, laporkan bug, atau ajukan permintaan fitur untuk suite Koda.",
    githubAction: "Buka GitHub",
    docsTitle: "Dokumentasi & Rilis",
    docsDesc:
      "Baca panduan cepat, catatan instalasi per platform, dan unduh versi terbaru maupun arsip versi lama.",
    docsAction: "Lihat dokumentasi",
    formTitle: "Kirim Pesan Bantuan",
    formSubtitle:
      "Lengkapi detail di bawah ini dan pesan Anda akan langsung masuk ke tim support kami.",
    nameLabel: "Nama",
    namePlaceholder: "Nama Anda",
    emailLabel: "Email Anda",
    emailPlaceholder: "anda@contoh.com",
    productLabel: "Produk",
    topicLabel: "Topik",
    messageLabel: "Pesan",
    messagePlaceholder:
      "Jelaskan pertanyaan atau kendala Anda. Untuk laporan bug, sertakan OS, versi aplikasi, dan langkah reproduksi.",
    submitLabel: "Kirim Pesan",
    submittingLabel: "Mengirim...",
    successTitle: "Pesan terkirim!",
    successDesc:
      "Terima kasih telah menghubungi kami. Tiket bantuan Anda sudah tersimpan dan tim kami akan membalas melalui email Anda.",
    ticketIdLabel: "ID Tiket",
    sendAnother: "Kirim pesan lain",
    errorFallback:
      "Gagal mengirim pesan. Silakan coba lagi atau kirim email langsung kepada kami.",
    directNote: "Atau kirim email langsung ke",
    products: [
      { value: "Koda API", label: "Koda API" },
      { value: "Koda DB", label: "Koda DB" },
      { value: "Koda Term", label: "Koda Term" },
      { value: "Billing & Account", label: "Billing & Akun" },
      { value: "General", label: "Pertanyaan Umum" },
    ],
    topics: [
      { value: "Technical Help", label: "Bantuan Teknis" },
      { value: "Bug Report", label: "Laporan Bug" },
      { value: "Feature Request", label: "Permintaan Fitur" },
      { value: "Billing & License", label: "Billing & Lisensi" },
      { value: "Enterprise / Teams", label: "Enterprise / Tim" },
    ],
    faqTitle: "Pertanyaan yang Sering Diajukan",
    faqSubtitle: "Jawaban cepat untuk pertanyaan bantuan yang paling umum.",
    faqs: [
      {
        question: "Apa yang perlu disertakan saat melaporkan bug?",
        answer:
          "Sertakan nama produk (Koda API, Koda DB, atau Koda Term), versi aplikasi, sistem operasi (macOS, Windows, atau Linux), langkah untuk mereproduksi masalah, serta tangkapan layar atau pesan error jika ada.",
      },
      {
        question: "Bagaimana cara meminta bantuan terkait billing, upgrade Pro, atau Enterprise?",
        answer:
          "Kirim email ke kodahq.cloud@gmail.com dengan menyertakan email akun dan produk yang digunakan. Untuk kebutuhan kursi Enterprise, perjanjian khusus, atau invoice, pilih topik Enterprise / Tim pada formulir di atas.",
      },
      {
        question: "Di mana data lokal saya disimpan?",
        answer:
          "Aplikasi Koda dirancang local-first. Collection, environment, dan pengaturan workspace Anda tetap tersimpan di perangkat secara default kecuali Anda secara eksplisit mengaktifkan sync cloud terenkripsi.",
      },
      {
        question: "Sistem operasi apa saja yang didukung?",
        answer:
          "Aplikasi desktop Koda mendukung macOS, Windows, dan Linux. Anda dapat melihat build terbaru maupun versi sebelumnya di arsip rilis masing-masing produk.",
      },
      {
        question: "Apakah tersedia panduan instalasi untuk macOS atau Linux?",
        answer:
          "Ya. Kunjungi halaman arsip rilis atau dokumentasi untuk panduan verifikasi dan instalasi spesifik platform, atau kirim email kepada kami jika menemui kendala izin atau paket.",
      },
    ],
    quickLinksTitle: "Arsip Rilis",
    location: "Bandung, Indonesia",
    status: "All Systems Operational",
    privacyNote: "Local-first & fokus privasi",
    mailTemplateIntro: "Halo Tim Support Koda,",
    mailTemplateName: "Nama",
    mailTemplateEmail: "Email Balasan",
    mailTemplateProduct: "Produk",
    mailTemplateTopic: "Topik",
  },
} as const;

export function SupportContent() {
  const { locale } = useLanguage();
  const c = COPY[locale];
  const prefix = locale === "id" ? "/id" : "";

  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState<string>(c.products[0].value);
  const [topic, setTopic] = useState<string>(c.topics[0].value);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedTicketId, setSubmittedTicketId] = useState<string | null>(null);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/v1/platform/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          product,
          topic,
          subject: `[${product}] ${topic}`,
          message: message.trim(),
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        message?: string;
        data?: { id?: string };
      } | null;

      if (!res.ok) {
        setSubmitError(json?.message || c.errorFallback);
        return;
      }

      setSubmittedTicketId(json?.data?.id || "");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setSubmitError(c.errorFallback);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex-1 bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-linear-to-b from-blue-50/70 via-white to-white">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-14 text-center sm:px-6 sm:pb-16 sm:pt-20">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">
            <LifeBuoy className="h-3.5 w-3.5" />
            {c.badge}
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {c.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {c.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-primary" />
              {SUPPORT_EMAIL}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {c.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              {c.privacyNote}
            </span>
          </div>
        </div>
      </section>

      {/* Contact Channels */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {/* Email Card */}
          <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:border-blue-200 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-primary ring-1 ring-blue-100">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">{c.emailTitle}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.emailDesc}</p>
            <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700">
              {SUPPORT_EMAIL}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
              >
                {c.emailAction}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">{c.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {c.copyEmail}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:border-slate-300 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-800 ring-1 ring-slate-200">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">{c.githubTitle}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.githubDesc}</p>
            <div className="mt-5">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800"
              >
                {c.githubAction}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Docs & Releases Card */}
          <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:border-emerald-200 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">{c.docsTitle}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.docsDesc}</p>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
              <Link href={`${prefix}/koda-api/versions`} className="transition hover:text-primary">
                Koda API
              </Link>
              <span className="text-slate-300">•</span>
              <Link href={`${prefix}/koda-db/versions`} className="transition hover:text-emerald-600">
                Koda DB
              </Link>
              <span className="text-slate-300">•</span>
              <Link href={`${prefix}/koda-term/versions`} className="transition hover:text-sky-600">
                Koda Term
              </Link>
            </div>
            <div className="mt-4">
              <Link
                href={`${prefix}/koda-api/docs`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
              >
                {c.docsAction}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Support Message Form */}
      <section className="border-y border-slate-200/70 bg-slate-50/70 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-primary ring-1 ring-blue-100">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                  {c.formTitle}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{c.formSubtitle}</p>
              </div>
            </div>

            {submittedTicketId !== null ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  {c.successTitle}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{c.successDesc}</p>
                {submittedTicketId ? (
                  <p className="mt-3 inline-block rounded-lg border border-emerald-200 bg-white px-3 py-1 font-mono text-xs text-slate-700">
                    {c.ticketIdLabel}: {submittedTicketId}
                  </p>
                ) : null}
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setSubmittedTicketId(null)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    {c.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {submitError ? (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              ) : null}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="support-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {c.nameLabel}
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={c.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="support-email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {c.emailLabel} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={c.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="support-product"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {c.productLabel}
                  </label>
                  <select
                    id="support-product"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  >
                    {c.products.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="support-topic"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {c.topicLabel}
                  </label>
                  <select
                    id="support-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  >
                    {c.topics.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-message"
                  className="block text-xs font-semibold text-slate-700"
                >
                  {c.messageLabel} <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="support-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={c.messagePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500">
                  {c.directNote}{" "}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {submitting ? c.submittingLabel : c.submitLabel}
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
            <HelpCircle className="h-3.5 w-3.5" />
            FAQ
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {c.faqTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600">{c.faqSubtitle}</p>
        </div>

        <div className="mt-8 space-y-3">
          {c.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition hover:bg-slate-50/70"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                {isOpen ? (
                  <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
