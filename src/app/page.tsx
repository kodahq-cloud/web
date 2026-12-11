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
      return <Monitor className="h-5 w-5 text-blue-400" />;
    case "windows":
      return <Layers className="h-5 w-5 text-blue-400" />;
    case "linux":
      return <Terminal className="h-5 w-5 text-blue-400" />;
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
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden blur-3xl"
          >
            <div className="h-[340px] w-[720px] rounded-full bg-gradient-to-tr from-blue-600/25 via-cyan-500/15 to-indigo-600/20" />
          </div>

          <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-300">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                {latest ? (
                  <span>
                    Latest Release: <strong className="font-semibold text-white">v{latest.version}</strong>
                  </span>
                ) : (
                  <span>Koda API Desktop Suite</span>
                )}
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                Unified API Development,{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Mocking &amp; Testing
                </span>
              </h1>

              <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
                Koda API is a fast, local-first desktop suite for designing, mocking, and testing APIs.
                Built with a native Go core for macOS, Windows, and Linux.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#download"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
                >
                  Download Latest
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/versions"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#111827]/90 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-500/50 hover:text-white"
                >
                  <History className="h-4 w-4 text-blue-400" />
                  Other Versions
                </Link>
              </div>
            </div>

            {/* Download Matrix (SSR) */}
            <div id="download" className="mt-16 scroll-mt-24">
              <div className="rounded-2xl border border-slate-800 bg-[#111827]/90 p-6 shadow-2xl sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-xl font-bold text-white sm:text-2xl">
                        {latest ? latest.title || `Koda API v${latest.version}` : "Download Koda API"}
                      </h2>
                      {latest ? (
                        <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-300">
                          v{latest.version}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-slate-400">
                      {latest?.released_at
                        ? `Released on ${formatReleaseDate(latest.released_at)} • Choose your operating system and architecture`
                        : "Choose your operating system to download the latest installer."}
                    </p>
                  </div>

                  <Link
                    href="/versions"
                    className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-700/80 bg-[#1A2234] px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-500/50 hover:text-white sm:self-auto"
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
                          className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#1A2234]/70 p-5"
                        >
                          <div>
                            <div className="flex items-center gap-2.5">
                              <PlatformIcon platform={platform} />
                              <h3 className="text-base font-semibold text-white">
                                {PLATFORM_LABELS[platform]}
                              </h3>
                            </div>
                            <p className="mt-1 text-xs text-slate-400">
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
                                <div className="rounded-lg border border-dashed border-slate-700/80 px-3 py-4 text-center text-xs text-slate-500">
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
                  <div className="mt-6 rounded-xl border border-slate-800 bg-[#1A2234]/60 p-8 text-center">
                    <p className="text-sm text-slate-300">
                      Release metadata is temporarily unavailable. Check the{" "}
                      <Link href="/versions" className="text-blue-400 underline hover:text-blue-300">
                        versions archive
                      </Link>{" "}
                      or try refreshing the page.
                    </p>
                  </div>
                )}

                {latest?.changelog ? (
                  <div className="mt-6 rounded-xl border border-slate-800/90 bg-[#0A0F1D]/70 p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      <CheckCircle2 className="h-4 w-4 text-blue-400" />
                      Release Notes — v{latest.version}
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-300">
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
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Everything you need for the modern API lifecycle
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Designed for speed, clarity, and collaboration without cloud lock-in.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-800/90 bg-[#111827] p-6 transition hover:border-blue-500/40"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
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
