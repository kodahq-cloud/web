"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Package } from "lucide-react";
import { DownloadButton } from "@/components/DownloadButton";
import { MacOsInstallHelp } from "@/components/MacOsInstallHelp";
import { useLanguage } from "@/components/LanguageProvider";
import { formatReleaseDateTimeLocalized } from "@/lib/i18n";
import {
  PLATFORM_LABELS,
  PaginatedReleases,
  ReleasePlatform,
  fetchPaginatedReleasesViaProxy,
  formatBytes,
} from "@/lib/releases";

const PLATFORMS: ReleasePlatform[] = ["macos", "windows", "linux"];

function buildVersionsHref(prefix: string, page: number, platform?: ReleasePlatform): string {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (platform) params.set("platform", platform);
  const qs = params.toString();
  return qs ? `${prefix}/koda-api/versions?${qs}` : `${prefix}/koda-api/versions`;
}

export function VersionsContent({
  data: initialData,
  platform,
}: {
  data: PaginatedReleases;
  platform?: ReleasePlatform;
}) {
  const [data, setData] = useState<PaginatedReleases>(initialData);
  const { locale, t } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";
  const v = t.versions;

  useEffect(() => {
    setData(initialData);
    if (initialData.items.length > 0 || initialData.total > 0) return;

    let cancelled = false;
    void fetchPaginatedReleasesViaProxy(initialData.page, initialData.limit, platform).then(
      (res) => {
        if (!cancelled && (res.items.length > 0 || res.total > 0)) {
          setData(res);
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, [initialData, platform]);

  const totalPages = Math.max(data.total_pages, 1);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-blue-100 pb-5 sm:mb-8 sm:flex-row sm:items-end sm:pb-6">
        <div>
          <Link
            href={`${prefix}/koda-api`}
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition hover:text-blue-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {v.backToHome}
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {v.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {v.subtitlePrefix}
            {data.total} {data.total === 1 ? v.totalSingular : v.totalPlural}).
          </p>
        </div>

        {/* SSR Platform Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={buildVersionsHref(prefix, 1, undefined)}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:py-1.5 ${
              !platform
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                : "border border-blue-200 bg-white text-slate-700 hover:bg-blue-50"
            }`}
          >
            {v.allPlatforms}
          </Link>
          {PLATFORMS.map((p) => (
            <Link
              key={p}
              href={buildVersionsHref(prefix, 1, p)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:py-1.5 ${
                platform === p
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                  : "border border-blue-200 bg-white text-slate-700 hover:bg-blue-50"
              }`}
            >
              {PLATFORM_LABELS[p]}
            </Link>
          ))}
        </div>
      </div>

      {/* Releases List */}
      {!platform || platform === "macos" ? (
        <div className="mb-6">
          <MacOsInstallHelp
            appName="Koda API"
            bundleName="koda-api"
            accent="blue"
            defaultOpen={platform === "macos"}
          />
        </div>
      ) : null}

      {data.items.length === 0 ? (
        <div className="rounded-2xl border border-blue-100 bg-white p-10 text-center shadow-sm">
          <Package className="mx-auto h-8 w-8 text-blue-400" />
          <h2 className="mt-3 text-base font-semibold text-slate-900">{v.noReleasesTitle}</h2>
          <p className="mt-1 text-sm text-slate-500">{v.noReleasesSubtitle}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {data.items.map((release) => {
            const platformsToShow = platform ? [platform] : PLATFORMS;
            return (
              <article
                key={release.id}
                className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 sm:gap-3">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-sm font-semibold text-blue-700">
                      v{release.version}
                    </span>
                    <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
                      {release.title}
                    </h2>
                    {release.is_latest ? (
                      <span className="rounded-full border border-blue-200 bg-blue-600 px-2.5 py-0.5 text-xs font-medium text-white">
                        {v.latestBadge}
                      </span>
                    ) : null}
                  </div>
                  <time dateTime={release.released_at} className="text-xs text-slate-500">
                    {formatReleaseDateTimeLocalized(release.released_at, locale)}
                  </time>
                </div>

                {release.changelog ? (
                  <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-100 bg-slate-50 p-3.5 font-sans text-sm leading-relaxed text-slate-700 sm:p-4">
                    {release.changelog}
                  </pre>
                ) : null}

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {platformsToShow.map((p) => {
                    const items = release.platforms?.[p] ?? [];
                    if (items.length === 0) return null;
                    return (
                      <div key={p} className="space-y-2">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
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
          className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-blue-100 pt-6 sm:mt-10 sm:flex-row"
        >
          <p className="text-xs text-slate-500">
            {v.page} <span className="font-semibold text-slate-800">{data.page}</span> {v.of}{" "}
            <span className="font-semibold text-slate-800">{totalPages}</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {data.page > 1 ? (
              <Link
                href={buildVersionsHref(prefix, data.page - 1, platform)}
                className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-blue-50"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                {v.previous}
              </Link>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-400">
                <ChevronLeft className="h-3.5 w-3.5" />
                {v.previous}
              </span>
            )}

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
              <Link
                key={pNum}
                href={buildVersionsHref(prefix, pNum, platform)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  pNum === data.page
                    ? "bg-blue-600 text-white"
                    : "border border-blue-200 bg-white text-slate-700 hover:bg-blue-50"
                }`}
              >
                {pNum}
              </Link>
            ))}

            {data.page < totalPages ? (
              <Link
                href={buildVersionsHref(prefix, data.page + 1, platform)}
                className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-blue-50"
              >
                {v.next}
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-400">
                {v.next}
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            )}
          </div>
        </nav>
      ) : null}
    </main>
  );
}
