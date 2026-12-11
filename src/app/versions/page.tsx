import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Package } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DownloadButton } from "@/components/DownloadButton";
import {
  PLATFORM_LABELS,
  ReleasePlatform,
  formatBytes,
  formatReleaseDate,
  getPaginatedReleases,
} from "@/lib/releases";

export const dynamic = "force-dynamic";

const PLATFORMS: ReleasePlatform[] = ["macos", "windows", "linux"];
const PAGE_SIZE = 10;

function parsePlatform(raw?: string): ReleasePlatform | undefined {
  if (raw === "macos" || raw === "windows" || raw === "linux") {
    return raw;
  }
  return undefined;
}

function buildVersionsHref(page: number, platform?: ReleasePlatform): string {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (platform) params.set("platform", platform);
  const qs = params.toString();
  return qs ? `/versions?${qs}` : "/versions";
}

export default async function VersionsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; platform?: string }>;
}) {
  const resolvedParams = await searchParams;
  const parsedPage = Number.parseInt(resolvedParams.page ?? "1", 10);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const platform = parsePlatform(resolvedParams.platform);

  const data = await getPaginatedReleases(currentPage, PAGE_SIZE, platform);
  const totalPages = Math.max(data.total_pages, 1);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 transition hover:text-blue-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              All Koda API Releases
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Browse all published versions, changelogs, and installers ({data.total} total{" "}
              {data.total === 1 ? "release" : "releases"}).
            </p>
          </div>

          {/* SSR Platform Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={buildVersionsHref(1, undefined)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                !platform
                  ? "bg-blue-600 text-white"
                  : "border border-slate-700 bg-[#111827] text-slate-300 hover:border-slate-500"
              }`}
            >
              All Platforms
            </Link>
            {PLATFORMS.map((p) => (
              <Link
                key={p}
                href={buildVersionsHref(1, p)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  platform === p
                    ? "bg-blue-600 text-white"
                    : "border border-slate-700 bg-[#111827] text-slate-300 hover:border-slate-500"
                }`}
              >
                {PLATFORM_LABELS[p]}
              </Link>
            ))}
          </div>
        </div>

        {/* Releases List */}
        {data.items.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-10 text-center">
            <Package className="mx-auto h-8 w-8 text-slate-500" />
            <h2 className="mt-3 text-base font-semibold text-white">No releases found</h2>
            <p className="mt-1 text-sm text-slate-400">
              There are no approved releases matching your filter yet.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {data.items.map((release) => {
              const platformsToShow = platform ? [platform] : PLATFORMS;
              return (
                <article
                  key={release.id}
                  className="rounded-2xl border border-slate-800 bg-[#111827] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-md bg-blue-500/15 px-2.5 py-1 font-mono text-sm font-semibold text-blue-300">
                        v{release.version}
                      </span>
                      <h2 className="text-lg font-semibold text-white">{release.title}</h2>
                      {release.is_latest ? (
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                          Latest
                        </span>
                      ) : null}
                    </div>
                    <time className="text-xs text-slate-400">
                      {formatReleaseDate(release.released_at)}
                    </time>
                  </div>

                  {release.changelog ? (
                    <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-[#0A0F1D]/70 p-4 font-sans text-sm leading-relaxed text-slate-300">
                      {release.changelog}
                    </pre>
                  ) : null}

                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    {platformsToShow.map((p) => {
                      const items = release.platforms?.[p] ?? [];
                      if (items.length === 0) return null;
                      return (
                        <div key={p} className="space-y-2">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            {PLATFORM_LABELS[p]}
                          </h3>
                          <div className="flex flex-col gap-2">
                            {items.map((dl) => (
                              <DownloadButton
                                key={dl.id}
                                downloadId={dl.id}
                                href={dl.download_url}
                                label={`${dl.package_type.toUpperCase()} (${dl.arch})`}
                                sublabel={`${formatBytes(dl.file_size_bytes)}`}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* SSR Pagination */}
        {data.total_pages > 1 ? (
          <nav
            aria-label="Pagination"
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6"
          >
            <p className="text-xs text-slate-400">
              Page <span className="font-semibold text-slate-200">{data.page}</span> of{" "}
              <span className="font-semibold text-slate-200">{totalPages}</span>
            </p>

            <div className="flex items-center gap-2">
              {data.page > 1 ? (
                <Link
                  href={buildVersionsHref(data.page - 1, platform)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#111827] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/50"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </Link>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-1 rounded-lg border border-slate-800 bg-[#0D1322] px-3 py-1.5 text-xs font-medium text-slate-600">
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </span>
              )}

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                <Link
                  key={pNum}
                  href={buildVersionsHref(pNum, platform)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    pNum === data.page
                      ? "bg-blue-600 text-white"
                      : "border border-slate-700 bg-[#111827] text-slate-300 hover:border-blue-500/50"
                  }`}
                >
                  {pNum}
                </Link>
              ))}

              {data.page < totalPages ? (
                <Link
                  href={buildVersionsHref(data.page + 1, platform)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#111827] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/50"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-1 rounded-lg border border-slate-800 bg-[#0D1322] px-3 py-1.5 text-xs font-medium text-slate-600">
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              )}
            </div>
          </nav>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}
