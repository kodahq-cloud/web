import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  Globe,
  History,
  Layers,
  Lock,
  Monitor,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DownloadButton } from "@/components/DownloadButton";
import {
  AppReleaseDownload,
  PLATFORM_LABELS,
  ReleasePlatform,
  formatBytes,
  formatReleaseDate,
  getLatestRelease,
} from "@/lib/releases";

export const dynamic = "force-dynamic";

const PLATFORM_ORDER: ReleasePlatform[] = ["macos", "windows", "linux"];

function PlatformIcon({ platform }: { platform: ReleasePlatform }) {
  switch (platform) {
    case "macos":
      return <Monitor className="h-5 w-5 text-blue-600" />;
    case "windows":
      return <Layers className="h-5 w-5 text-blue-600" />;
    case "linux":
      return <Terminal className="h-5 w-5 text-blue-600" />;
  }
}

const ADVANTAGES = [
  {
    icon: Zap,
    title: "Ringan & Cepat (Native Go + Wails)",
    description:
      "Dibangun di atas Go dan native WebView — bukan Electron. Startup instan, konsumsi RAM jauh lebih kecil, dan responsif bahkan untuk payload JSON besar.",
  },
  {
    icon: Database,
    title: "Local-First dengan SQLite",
    description:
      "Semua workspace, collection, dan environment tersimpan lokal di SQLite. Tetap bisa dipakai 100% offline tanpa dipaksa login ke cloud.",
  },
  {
    icon: Server,
    title: "Built-in Mock Server",
    description:
      "Buat mock endpoint lokal dalam hitungan detik agar tim frontend dan backend bisa bekerja paralel tanpa menunggu API selesai.",
  },
  {
    icon: FlaskConical,
    title: "Automated Test Suites & QuickJS",
    description:
      "Jalankan script pre-request, assertion, dan test suite otomatis dengan runtime QuickJS terintegrasi untuk validasi kontrak API.",
  },
  {
    icon: FileCode2,
    title: "Kompatibel dengan Postman & cURL",
    description:
      "Migrasi tanpa ribet: import collection dan perintah cURL langsung ke Koda API, atau export request Anda kapan saja.",
  },
  {
    icon: Lock,
    title: "Privasi Terjaga & Team Sync Opsional",
    description:
      "Secret dan token API aman di perangkat Anda. Jika butuh kolaborasi tim, aktifkan workspace sync terenkripsi melalui Koda Cloud.",
  },
];

const COMPARISON_ROWS = [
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
];

export default async function HomePage() {
  const latest = await getLatestRelease();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Postman-Style Hero Section */}
        <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-b from-blue-50/80 via-white to-white bg-grid-pattern">
          <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left: Copy & CTAs */}
              <div className="lg:col-span-6">
                <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-medium text-blue-700 shadow-sm">
                  <Image
                    src="/logo.png"
                    alt="Koda API"
                    width={20}
                    height={20}
                    className="h-5 w-5 rounded"
                    priority
                  />
                  <span>
                    {latest ? (
                      <>
                        Koda API <strong className="font-semibold text-blue-900">v{latest.version}</strong>{" "}
                        • Desktop Suite
                      </>
                    ) : (
                      "Koda API • Unified API Suite"
                    )}
                  </span>
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                  The Fast, Local-First{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                    API Platform
                  </span>{" "}
                  for Modern Teams
                </h1>

                <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                  Design, mock, test, dan debug API dalam satu aplikasi desktop native berbasis{" "}
                  <strong className="font-semibold text-slate-800">Go + Wails</strong>. Alternatif
                  Postman yang jauh lebih ringan, cepat, dan aman secara lokal.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#download"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700"
                  >
                    Download Koda API
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/versions"
                    className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-400 hover:bg-blue-50"
                  >
                    <History className="h-4 w-4 text-blue-600" />
                    Other Versions
                  </Link>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-blue-600" />
                    macOS, Windows &amp; Linux
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-blue-600" />
                    100% Local-First SQLite
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-blue-600" />
                    Postman &amp; cURL Import
                  </span>
                </div>
              </div>

              {/* Right: Postman-style Workbench UI Mockup */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-blue-200/80 bg-white shadow-2xl shadow-blue-900/10">
                  {/* Window Title Bar */}
                  <div className="flex items-center justify-between border-b border-blue-100 bg-blue-50/70 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-blue-200" />
                      <span className="h-3 w-3 rounded-full bg-blue-300" />
                      <span className="h-3 w-3 rounded-full bg-blue-500" />
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <Image
                        src="/logo.png"
                        alt="Koda API"
                        width={16}
                        height={16}
                        className="h-4 w-4 rounded"
                      />
                      <span>Koda API — Production Workspace</span>
                    </div>
                    <span className="rounded bg-blue-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700">
                      ENV: PROD
                    </span>
                  </div>

                  {/* Workbench Body */}
                  <div className="grid sm:grid-cols-12">
                    {/* Sidebar */}
                    <div className="border-b border-blue-100 bg-slate-50/70 p-3 sm:col-span-4 sm:border-b-0 sm:border-r">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Collections
                      </p>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center gap-2 rounded-lg bg-blue-600 px-2.5 py-2 font-medium text-white shadow-sm">
                          <span className="font-mono text-[10px] font-bold text-blue-100">GET</span>
                          <span className="truncate">Latest Release</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-slate-600">
                          <span className="font-mono text-[10px] font-bold text-blue-600">POST</span>
                          <span className="truncate">Auth Login</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-slate-600">
                          <span className="font-mono text-[10px] font-bold text-sky-600">MOCK</span>
                          <span className="truncate">Users Stub</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-slate-600">
                          <span className="font-mono text-[10px] font-bold text-blue-600">TEST</span>
                          <span className="truncate">Contract Suite</span>
                        </div>
                      </div>
                    </div>

                    {/* Request & Response */}
                    <div className="p-4 sm:col-span-8">
                      <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/40 p-2">
                        <span className="rounded-md bg-blue-600 px-2 py-1 font-mono text-[11px] font-bold text-white">
                          GET
                        </span>
                        <span className="truncate font-mono text-xs text-slate-700">
                          https://api.kodahq.cloud/releases/latest
                        </span>
                        <span className="ml-auto rounded-md bg-blue-100 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                          Send
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-[11px]">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-blue-50 px-2 py-0.5 font-mono font-semibold text-blue-700">
                            200 OK
                          </span>
                          <span className="text-slate-400">18 ms</span>
                          <span className="text-slate-400">1.2 KB</span>
                        </div>
                        <span className="font-medium text-blue-600">Tests (2/2 Passed)</span>
                      </div>

                      <pre className="mt-2.5 overflow-x-auto rounded-xl border border-blue-100 bg-slate-50 p-3 font-mono text-[11px] leading-relaxed text-slate-700">
{`{
  "msg": "Latest release retrieved",
  "data": {
    "version": "${latest?.version ?? "1.2.0"}",
    "is_latest": true,
    "platforms": ["macos", "windows", "linux"]
  }
}`}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Matrix (SSR) */}
            <div id="download" className="mt-20 scroll-mt-24">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/5 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/logo.png"
                      alt="Koda API"
                      width={44}
                      height={44}
                      className="hidden h-11 w-11 rounded-xl border border-blue-100 shadow-sm sm:block"
                    />
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                          {latest
                            ? latest.title || `Koda API v${latest.version}`
                            : "Download Koda API"}
                        </h2>
                        {latest ? (
                          <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-700">
                            v{latest.version}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-sm text-slate-500">
                        {latest?.released_at
                          ? `Released on ${formatReleaseDate(latest.released_at)} • Choose your operating system and architecture`
                          : "Choose your operating system to download the latest installer."}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/versions"
                    className="inline-flex items-center gap-1.5 self-start rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 sm:self-auto"
                  >
                    Other versions &amp; checksums
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {latest ? (
                  <div className="mt-6 grid gap-5 md:grid-cols-3">
                    {PLATFORM_ORDER.map((platform) => {
                      const downloads: AppReleaseDownload[] = latest.platforms?.[platform] ?? [];
                      return (
                        <div
                          key={platform}
                          className="flex flex-col justify-between rounded-xl border border-blue-100 bg-slate-50/70 p-5"
                        >
                          <div>
                            <div className="flex items-center gap-2.5">
                              <PlatformIcon platform={platform} />
                              <h3 className="text-base font-semibold text-slate-900">
                                {PLATFORM_LABELS[platform]}
                              </h3>
                            </div>
                            <p className="mt-1 text-xs text-slate-500">
                              {platform === "macos" && "Apple Silicon & Intel (.dmg / .pkg)"}
                              {platform === "windows" && "Windows 10/11 64-bit (.exe / .msi)"}
                              {platform === "linux" && "Debian/Ubuntu, AppImage & Tarball"}
                            </p>

                            <div className="mt-4 flex flex-col gap-2.5">
                              {downloads.length > 0 ? (
                                downloads.map((dl, idx) => (
                                  <DownloadButton
                                    key={dl.id}
                                    downloadId={dl.id}
                                    href={dl.download_url}
                                    primary={idx === 0}
                                    label={`${dl.package_type.toUpperCase()} (${dl.arch})`}
                                    sublabel={`${dl.file_name} • ${formatBytes(dl.file_size_bytes)}`}
                                  />
                                ))
                              ) : (
                                <div className="rounded-lg border border-dashed border-slate-200 bg-white px-3 py-4 text-center text-xs text-slate-400">
                                  No packages published for {PLATFORM_LABELS[platform]} in this
                                  release.
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/40 p-8 text-center">
                    <p className="text-sm text-slate-600">
                      No published releases available yet. Check the{" "}
                      <Link
                        href="/versions"
                        className="font-medium text-blue-600 underline hover:text-blue-700"
                      >
                        versions archive
                      </Link>{" "}
                      or try refreshing the page.
                    </p>
                  </div>
                )}

                {latest?.changelog ? (
                  <div className="mt-6 rounded-xl border border-blue-100 bg-slate-50 p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
                      <CheckCircle2 className="h-4 w-4 text-blue-600" />
                      Release Notes — v{latest.version}
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
                      {latest.changelog}
                    </pre>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* Kelebihan Koda API (Why Koda API + Comparison) */}
        <section id="why-koda" className="scroll-mt-20 border-b border-blue-100 bg-slate-50/50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                Kenapa Koda API?
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Lebih Ringan, Offline-Ready, dan Lengkap
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Dirancang untuk developer yang menginginkan kecepatan aplikasi native tanpa
                kehilangan fitur penting API client modern.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
              <div className="grid grid-cols-3 border-b border-blue-100 bg-blue-50/70 px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-700">
                <div>Aspek</div>
                <div className="text-blue-700">Koda API</div>
                <div className="text-slate-500">Client Berbasis Electron</div>
              </div>
              <div className="divide-y divide-slate-100">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-1 gap-2 px-6 py-4 text-sm sm:grid-cols-3 sm:items-center sm:gap-4"
                  >
                    <div className="font-semibold text-slate-900">{row.feature}</div>
                    <div className="flex items-center gap-2 font-medium text-blue-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                      <span>{row.koda}</span>
                    </div>
                    <div className="text-slate-500">{row.traditional}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities Grid */}
        <section id="features" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Satu Suite untuk Seluruh Siklus API
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Dari eksplorasi endpoint hingga automated testing dan mock server lokal.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md hover:shadow-blue-600/5"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="border-t border-blue-100 bg-blue-600 py-14 text-white">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Siap beralih ke API workflow yang lebih cepat?
              </h2>
              <p className="mt-1 text-sm text-blue-100">
                Unduh Koda API untuk macOS, Windows, atau Linux sekarang juga.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
              >
                Download Latest
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/versions"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-400 bg-blue-700/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Other Versions
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
