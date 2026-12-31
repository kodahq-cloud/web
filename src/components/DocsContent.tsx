"use client";

import Link from "next/link";
import { LuArrowLeft, LuArrowRight, LuBookOpen, LuFileCode2, LuLock, LuServer, LuTerminal } from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";

const DOCS_COPY = {
  en: {
    backToHome: "Back to Home",
    badge: "Documentation",
    title: "Koda API Documentation & Quickstart",
    subtitle:
      "Everything you need to install Koda API, import existing Postman or cURL collections, run a local mock server, and configure encrypted sync.",
    lastUpdated: "Last updated: December 15, 2026",
    sections: {
      overviewTitle: "What is Koda API?",
      overviewBody:
        "Koda API is a native desktop API development, mocking, and testing suite for macOS, Windows, and Linux. It stores workspaces, collections, environments, and secrets locally on your device so engineering teams can work 100% offline without mandatory cloud login, and optionally enable Zero-Knowledge encrypted team sync via Koda Cloud.",
      installTitle: "1. Installation & Supported Platforms",
      installIntro:
        "Download the latest native installer for your operating system from the homepage or the full release archive:",
      platforms: [
        {
          name: "macOS",
          formats: "Apple Silicon & Intel (.dmg / .pkg)",
          note: "Open the .dmg and drag Koda API to Applications, or run the .pkg installer.",
        },
        {
          name: "Windows",
          formats: "Windows 10 / 11 64-bit (.exe / .msi)",
          note: "Run the .exe setup wizard or deploy the .msi package for managed workstations.",
        },
        {
          name: "Linux",
          formats: "Debian/Ubuntu (.deb), AppImage & Tarball",
          note: "Install via dpkg/apt for .deb, chmod +x for AppImage, or extract the tarball archive.",
        },
      ],
      migrateTitle: "2. How to Migrate from Postman & cURL",
      migrateSteps: [
        "Export your existing collection or environment from Postman as a JSON file, or copy a cURL command.",
        "Open Koda API and click Import in your local workspace.",
        "Select the Postman Collection JSON or paste the raw cURL command directly.",
        "Review auto-generated headers, path parameters, and scoped environment variables ({{baseUrl}}), then execute immediately.",
      ],
      mockTitle: "3. Starting a Local Mock Server",
      mockSteps: [
        "Open any collection or folder in your Koda API workspace.",
        "Switch to the Local Mock Server tab and choose a custom local port.",
        "Define stubbed HTTP status codes, headers, and JSON response bodies.",
        "Start the server in one click. Edits to mock routes apply immediately with zero restarts, 100% offline.",
      ],
      protocolsTitle: "4. Supported Protocols & Testing",
      protocols: [
        { name: "HTTP / REST", detail: "Full request builder, header inspection, cookies, and auth helpers." },
        { name: "GraphQL", detail: "Query, mutation, and variable editing inside the unified workspace." },
        { name: "gRPC", detail: "Service invocation and protobuf payload testing." },
        { name: "WebSocket & SSE", detail: "Real-time bidirectional WebSocket and Server-Sent Events (SSE) streams." },
        { name: "Automated Test Runner", detail: "Pre-request scripts, assertions, Functional & Load Test modes, and Test Flow Graph." },
      ],
      securityTitle: "5. Local-First Storage & Encryption",
      securityBody:
        "By default, Koda API keeps all collections, environments, and API secrets strictly on your local disk. When you upgrade to Pro or Enterprise and enable Koda Cloud sync, payloads are protected with client-side Zero-Knowledge Encryption (RSA-4096 & AES-256) and granular role-based access controls.",
      resourcesTitle: "Machine-Readable & Release Links",
      ctaDownload: "Download Latest Release",
      ctaVersions: "Browse All Versions",
    },
  },
  id: {
    backToHome: "Kembali ke Beranda",
    badge: "Dokumentasi",
    title: "Dokumentasi & Panduan Cepat Koda API",
    subtitle:
      "Panduan lengkap untuk instalasi Koda API, impor koleksi Postman atau cURL, menjalankan local mock server, dan mengatur sinkronisasi terenkripsi.",
    lastUpdated: "Terakhir diperbarui: 15 Desember 2026",
    sections: {
      overviewTitle: "Apa itu Koda API?",
      overviewBody:
        "Koda API adalah suite desktop native untuk pengembangan, mocking, dan pengujian API di macOS, Windows, dan Linux. Semua workspace, koleksi, environment, dan secret disimpan secara lokal di perangkat Anda sehingga tim dapat bekerja 100% offline tanpa login cloud wajib, serta mendukung sinkronisasi tim terenkripsi Zero-Knowledge opsional via Koda Cloud.",
      installTitle: "1. Instalasi & Platform yang Didukung",
      installIntro:
        "Unduh installer native terbaru sesuai sistem operasi Anda dari beranda atau arsip rilis lengkap:",
      platforms: [
        {
          name: "macOS",
          formats: "Apple Silicon & Intel (.dmg / .pkg)",
          note: "Buka file .dmg lalu pindahkan Koda API ke Applications, atau jalankan installer .pkg.",
        },
        {
          name: "Windows",
          formats: "Windows 10 / 11 64-bit (.exe / .msi)",
          note: "Jalankan setup wizard .exe atau deploy paket .msi untuk workstation terkelola.",
        },
        {
          name: "Linux",
          formats: "Debian/Ubuntu (.deb), AppImage & Tarball",
          note: "Instal via dpkg/apt untuk .deb, chmod +x untuk AppImage, atau ekstrak arsip tarball.",
        },
      ],
      migrateTitle: "2. Cara Migrasi dari Postman & cURL",
      migrateSteps: [
        "Ekspor koleksi atau environment Anda dari Postman sebagai file JSON, atau salin perintah cURL.",
        "Buka Koda API dan klik Import di workspace lokal Anda.",
        "Pilih file JSON Postman Collection atau tempel langsung perintah cURL.",
        "Periksa header otomatis, parameter, serta variabel environment ({{baseUrl}}), lalu jalankan request secara instan.",
      ],
      mockTitle: "3. Menjalankan Local Mock Server",
      mockSteps: [
        "Buka koleksi atau folder mana saja di workspace Koda API.",
        "Masuk ke tab Local Mock Server dan tentukan port lokal pilihan Anda.",
        "Atur status HTTP, header, dan body JSON untuk endpoint stub.",
        "Jalankan server dalam satu klik. Perubahan rute mock langsung aktif tanpa restart, 100% offline.",
      ],
      protocolsTitle: "4. Protokol & Pengujian yang Didukung",
      protocols: [
        { name: "HTTP / REST", detail: "Request builder lengkap, inspeksi header, cookie, dan helper autentikasi." },
        { name: "GraphQL", detail: "Editor query, mutation, dan variabel dalam satu workspace." },
        { name: "gRPC", detail: "Pemanggilan service dan pengujian payload protobuf." },
        { name: "WebSocket & SSE", detail: "Koneksi real-time dua arah WebSocket dan stream Server-Sent Events (SSE)." },
        { name: "Automated Test Runner", detail: "Pre-request script, assertion, mode Functional & Load Test, serta Test Flow Graph." },
      ],
      securityTitle: "5. Penyimpanan Local-First & Enkripsi",
      securityBody:
        "Secara default, Koda API menyimpan seluruh koleksi, environment, dan token API di disk lokal Anda. Saat Anda beralih ke paket Pro atau Enterprise dan mengaktifkan Koda Cloud sync, data dilindungi dengan enkripsi client-side Zero-Knowledge (RSA-4096 & AES-256) serta kontrol akses berbasis peran (RBAC).",
      resourcesTitle: "Tautan Rilis & Resource Machine-Readable",
      ctaDownload: "Unduh Rilis Terbaru",
      ctaVersions: "Lihat Semua Versi",
    },
  },
} as const;

export function DocsContent() {
  const { locale } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";
  const d = DOCS_COPY[locale];
  const s = d.sections;

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-blue-100 pb-6">
        <Link
          href={`${prefix}/koda-api`}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition hover:text-blue-700"
        >
          <LuArrowLeft className="h-3.5 w-3.5" />
          {d.backToHome}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            <LuBookOpen className="h-3.5 w-3.5" />
            {d.badge}
          </span>
          <span className="text-xs text-slate-500">{d.lastUpdated}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {d.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{d.subtitle}</p>
      </div>

      <div className="mt-8 space-y-10">
        {/* Overview */}
        <section aria-labelledby="docs-overview">
          <h2 id="docs-overview" className="text-xl font-bold text-slate-900 sm:text-2xl">
            {s.overviewTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            {s.overviewBody}
          </p>
        </section>

        {/* Installation */}
        <section aria-labelledby="docs-install">
          <h2 id="docs-install" className="text-xl font-bold text-slate-900 sm:text-2xl">
            {s.installTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{s.installIntro}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {s.platforms.map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-blue-100 bg-white p-4 shadow-xs"
              >
                <h3 className="text-base font-bold text-slate-900">{p.name}</h3>
                <p className="mt-1 font-mono text-xs font-medium text-blue-700">{p.formats}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{p.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Migration */}
        <section aria-labelledby="docs-migrate" className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5">
            <LuFileCode2 className="h-5 w-5 text-primary" />
            <h2 id="docs-migrate" className="text-lg font-bold text-slate-900 sm:text-xl">
              {s.migrateTitle}
            </h2>
          </div>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700">
            {s.migrateSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        {/* Local Mock Server */}
        <section aria-labelledby="docs-mock" className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5">
            <LuServer className="h-5 w-5 text-primary" />
            <h2 id="docs-mock" className="text-lg font-bold text-slate-900 sm:text-xl">
              {s.mockTitle}
            </h2>
          </div>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700">
            {s.mockSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        {/* Protocols */}
        <section aria-labelledby="docs-protocols">
          <div className="flex items-center gap-2.5">
            <LuTerminal className="h-5 w-5 text-primary" />
            <h2 id="docs-protocols" className="text-xl font-bold text-slate-900 sm:text-2xl">
              {s.protocolsTitle}
            </h2>
          </div>
          <div className="mt-4 overflow-x-auto rounded-xl border border-blue-100 bg-white shadow-xs">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-blue-100 bg-blue-50/70 text-xs font-bold uppercase tracking-wider text-slate-700">
                  <th scope="col" className="px-4 py-3">Protocol / Feature</th>
                  <th scope="col" className="px-4 py-3">Capabilities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {s.protocols.map((item) => (
                  <tr key={item.name}>
                    <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                      {item.name}
                    </th>
                    <td className="px-4 py-3 text-slate-600">{item.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Security */}
        <section aria-labelledby="docs-security" className="rounded-2xl border border-blue-100 bg-blue-50/40 p-6">
          <div className="flex items-center gap-2.5">
            <LuLock className="h-5 w-5 text-primary" />
            <h2 id="docs-security" className="text-lg font-bold text-slate-900 sm:text-xl">
              {s.securityTitle}
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            {s.securityBody}
          </p>
        </section>

        {/* Links */}
        <section aria-labelledby="docs-resources" className="border-t border-blue-100 pt-6">
          <h2 id="docs-resources" className="text-base font-bold text-slate-900">
            {s.resourcesTitle}
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href={`${prefix}/koda-api#download`}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
            >
              {s.ctaDownload}
              <LuArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`${prefix}/koda-api/versions`}
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              {s.ctaVersions}
            </Link>
            <a
              href="/pricing.md"
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
            >
              pricing.md
            </a>
            <a
              href="/llms.txt"
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
            >
              llms.txt
            </a>
            <a
              href="/llms-full.txt"
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
            >
              llms-full.txt
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
