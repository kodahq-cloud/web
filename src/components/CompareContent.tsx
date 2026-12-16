"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Scale } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const COMPARE_COPY = {
  en: {
    backToHome: "Back to Home",
    badge: "Global Comparison",
    title: "How Koda API Compares to Traditional API Clients",
    subtitle:
      "An architectural comparison between Koda API, browser-wrapped (Electron) cloud-first clients, and minimal CLI/text tools.",
    lastUpdated: "Last updated: December 15, 2026",
    summaryTitle: "Key Takeaway",
    summaryBody:
      "Koda API combines the full visual workflow of a modern desktop API suite (request builder, local mock server, automated test runner, multi-protocol support) with native performance (< 20 MB idle RAM) and 100% local-first offline storage.",
    columns: {
      dimension: "Dimension",
      koda: "Koda API",
      electron: "Browser-Wrapped / Cloud-First Clients",
      cli: "Minimal CLI / Editor Extensions",
    },
    rows: [
      {
        dimension: "Runtime & Idle RAM",
        koda: "Native desktop app (< 20 MB idle RAM, instant startup)",
        electron: "Browser-wrapped (Electron) — high memory footprint",
        cli: "Lightweight, but lacks visual workspace & test flow graph",
      },
      {
        dimension: "Offline Mode & Storage",
        koda: "100% local-first offline storage by default; no login required",
        electron: "Cloud-first; many workspaces & features require login",
        cli: "Local files only, no built-in encrypted team sync",
      },
      {
        dimension: "Local Mock Server",
        koda: "Built-in offline mock server with zero-restart edits & no quotas",
        electron: "Often cloud-hosted, quota-limited, or paid per seat",
        cli: "Requires separate external mock server tools",
      },
      {
        dimension: "Protocols Supported",
        koda: "REST, GraphQL, gRPC, WebSocket & SSE in one workspace",
        electron: "Varies; some protocols gated or plugin-dependent",
        cli: "Usually HTTP/REST-focused; streaming & gRPC need extra tools",
      },
      {
        dimension: "Automated Testing",
        koda: "Built-in Functional & Load Test runner, scripts & Test Flow Graph",
        electron: "Run limits on free tiers; cloud runner quotas",
        cli: "Manual scripting via external CI/test frameworks",
      },
      {
        dimension: "Team Sync & Encryption",
        koda: "Optional Koda Cloud sync with Zero-Knowledge RSA-4096 & AES-256",
        electron: "Mandatory or default cloud sync",
        cli: "Git-based manual sharing only (no RBAC)",
      },
      {
        dimension: "Migration",
        koda: "Direct Postman collection & cURL import/export",
        electron: "Format-dependent",
        cli: "Manual conversion often required",
      },
    ],
    ctaDownload: "Download Koda API",
    ctaDocs: "Read Migration Docs",
  },
  id: {
    backToHome: "Kembali ke Beranda",
    badge: "Perbandingan Global",
    title: "Perbandingan Koda API dengan API Client Tradisional",
    subtitle:
      "Perbandingan arsitektur antara Koda API, API client berbasis browser (Electron) yang cloud-first, serta tool CLI/ekstensi minimal.",
    lastUpdated: "Terakhir diperbarui: 15 Desember 2026",
    summaryTitle: "Ringkasan Utama",
    summaryBody:
      "Koda API menggabungkan alur kerja visual lengkap (request builder, local mock server, automated test runner, multi-protokol) dengan performa native (RAM idle < 20 MB) dan penyimpanan 100% local-first offline.",
    columns: {
      dimension: "Aspek",
      koda: "Koda API",
      electron: "Client Berbasis Browser / Cloud-First",
      cli: "CLI / Ekstensi Editor Minimal",
    },
    rows: [
      {
        dimension: "Runtime & RAM Idle",
        koda: "Aplikasi desktop native (RAM idle < 20 MB, startup instan)",
        electron: "Berbasis browser (Electron) — konsumsi RAM besar",
        cli: "Ringan, namun tanpa workspace visual & test flow graph",
      },
      {
        dimension: "Mode Offline & Penyimpanan",
        koda: "100% local-first offline secara default; tanpa login wajib",
        electron: "Cloud-first; banyak fitur terkunci tanpa akun",
        cli: "Hanya file lokal, tanpa sync tim terenkripsi bawaan",
      },
      {
        dimension: "Local Mock Server",
        koda: "Mock server lokal bawaan, edit tanpa restart & tanpa kuota",
        electron: "Sering berbasis cloud, dibatasi kuota, atau berbayar per seat",
        cli: "Harus menggunakan tool mock server terpisah",
      },
      {
        dimension: "Dukungan Protokol",
        koda: "REST, GraphQL, gRPC, WebSocket & SSE dalam satu workspace",
        electron: "Bervariasi; sebagian protokol butuh plugin/paket tertentu",
        cli: "Umumnya fokus HTTP/REST; streaming & gRPC butuh tool lain",
      },
      {
        dimension: "Pengujian Otomatis",
        koda: "Functional & Load Test runner bawaan, script & Test Flow Graph",
        electron: "Jumlah run dibatasi pada paket gratis",
        cli: "Scripting manual lewat framework CI/test terpisah",
      },
      {
        dimension: "Sync Tim & Enkripsi",
        koda: "Opsional via Koda Cloud dengan Zero-Knowledge RSA-4096 & AES-256",
        electron: "Sync cloud wajib atau aktif secara default",
        cli: "Berbagi manual via Git (tanpa kontrol RBAC)",
      },
      {
        dimension: "Migrasi",
        koda: "Impor/ekspor langsung koleksi Postman & perintah cURL",
        electron: "Bergantung format masing-masing",
        cli: "Sering memerlukan konversi manual",
      },
    ],
    ctaDownload: "Unduh Koda API",
    ctaDocs: "Baca Panduan Migrasi",
  },
} as const;

export function CompareContent() {
  const { locale } = useLanguage();
  const c = COMPARE_COPY[locale];
  const prefix = locale === "id" ? "/id" : "";

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-blue-100 pb-6">
        <Link
          href={`${prefix}/koda-api`}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition hover:text-blue-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {c.backToHome}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            <Scale className="h-3.5 w-3.5" />
            {c.badge}
          </span>
          <span className="text-xs text-slate-500">{c.lastUpdated}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {c.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{c.subtitle}</p>
      </div>

      <section className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/40 p-5 sm:p-6">
        <h2 className="text-base font-bold text-slate-900">{c.summaryTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">{c.summaryBody}</p>
      </section>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-blue-100 bg-white shadow-sm">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-blue-100 bg-blue-50/70 text-xs font-bold uppercase tracking-wider text-slate-700">
              <th scope="col" className="px-4 py-3.5 sm:px-5">
                {c.columns.dimension}
              </th>
              <th scope="col" className="px-4 py-3.5 text-blue-700 sm:px-5">
                {c.columns.koda}
              </th>
              <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                {c.columns.electron}
              </th>
              <th scope="col" className="px-4 py-3.5 text-slate-600 sm:px-5">
                {c.columns.cli}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {c.rows.map((row) => (
              <tr key={row.dimension} className="align-top">
                <th scope="row" className="px-4 py-4 font-semibold text-slate-900 sm:px-5">
                  {row.dimension}
                </th>
                <td className="px-4 py-4 font-medium text-blue-700 sm:px-5">
                  <span className="inline-flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{row.koda}</span>
                  </span>
                </td>
                <td className="px-4 py-4 text-slate-600 sm:px-5">{row.electron}</td>
                <td className="px-4 py-4 text-slate-600 sm:px-5">{row.cli}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={`${prefix}/koda-api#download`}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          {c.ctaDownload}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href={`${prefix}/koda-api/docs`}
          className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
        >
          {c.ctaDocs}
        </Link>
      </div>
    </main>
  );
}
