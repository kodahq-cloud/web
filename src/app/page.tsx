import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Globe,
  History,
  Layers,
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

const FEATURES = [
  {
    icon: Globe,
    title: "Multi-Protocol API Client",
    description:
      "Send HTTP, REST, GraphQL, and WebSocket requests with environment variables, auth helpers, and instant response inspection.",
  },
  {
    icon: Server,
    title: "Built-in Mock Servers",
    description:
      "Spin up local mock endpoints in seconds so frontend and backend teams can develop in parallel without waiting.",
  },
  {
    icon: FlaskConical,
    title: "Automated Test Suites",
    description:
      "Write assertions, chain requests, and validate API contracts with deterministic test runners and CI-friendly exports.",
  },
  {
    icon: Zap,
    title: "Native Desktop Performance",
    description:
      "Built on a lightweight Go + Wails core with local SQLite storage — zero Electron bloat, instant startup.",
  },
  {
    icon: ShieldCheck,
    title: "Local-First & Secure",
    description:
      "Your collections, secrets, and environments live locally on your machine with optional encrypted workspace sync.",
  },
  {
    icon: Cpu,
    title: "Team Workspaces",
    description:
      "Share collections, environments, and release specs across your engineering team with role-based access control.",
  },
];

export default async function HomePage() {
  const latest = await getLatestRelease();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-b from-blue-50/70 via-white to-white bg-grid-pattern">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden blur-3xl"
          >
            <div className="h-[340px] w-[720px] rounded-full bg-gradient-to-tr from-blue-200/60 via-sky-100/50 to-blue-100/40" />
          </div>

          <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 flex justify-center">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-2.5 shadow-md shadow-blue-600/10">
                  <Image
                    src="/logo.png"
                    alt="Koda API Logo"
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-xl"
                    priority
                  />
                </div>
              </div>

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-medium text-blue-700">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                {latest ? (
                  <span>
                    Latest Release:{" "}
                    <strong className="font-semibold text-blue-900">v{latest.version}</strong>
                  </span>
                ) : (
                  <span>Koda API Desktop Suite</span>
                )}
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
                Unified API Development,{" "}
                <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                  Mocking &amp; Testing
                </span>
              </h1>

              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
                Koda API is a fast, local-first desktop suite for designing, mocking, and testing
                APIs. Built with a native Go core for macOS, Windows, and Linux.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#download"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700"
                >
                  Download Latest
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/versions"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <History className="h-4 w-4 text-blue-600" />
                  Other Versions
                </Link>
              </div>
            </div>

            {/* Download Matrix (SSR) */}
            <div id="download" className="mt-16 scroll-mt-24">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/5 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                        {latest ? latest.title || `Koda API v${latest.version}` : "Download Koda API"}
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

                  <Link
                    href="/versions"
                    className="inline-flex items-center gap-1.5 self-start rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 sm:self-auto"
                  >
                    View all versions &amp; checksums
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
                                  No packages published for {PLATFORM_LABELS[platform]} in this release.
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
                      <Link href="/versions" className="font-medium text-blue-600 underline hover:text-blue-700">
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

        {/* Features Section */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Everything you need for the modern API lifecycle
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Designed for speed, clarity, and collaboration without cloud lock-in.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md hover:shadow-blue-600/5"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
