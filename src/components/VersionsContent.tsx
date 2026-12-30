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
  ReleaseProduct,
  fetchPaginatedReleasesViaProxy,
  formatBytes,
} from "@/lib/releases";

const PLATFORMS: ReleasePlatform[] = ["macos", "windows", "linux"];

function PlatformIcon({ platform, className = "h-3.5 w-3.5" }: { platform: ReleasePlatform; className?: string }) {
  if (platform === "macos") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.99 1.02-3.14-.98.04-2.17.65-2.88 1.48-.63.73-1.18 1.9-1.03 3.03 1.1.08 2.21-.55 2.89-1.37" />
      </svg>
    );
  }
  if (platform === "windows") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M3 5.548L10.354 4.5v7.105H3V5.548zm0 12.904l7.354 1.048v-7.012H3v5.964zm8.165 1.16L21 21v-8.512h-9.835v7.124zm0-15.224v7.217H21V3l-9.835 1.388z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

function formatCompactDownloadLabel(platform: ReleasePlatform, packageType: string, arch: string): string {
  const pkg = packageType.toLowerCase();
  const normalizedArch = arch.toLowerCase();
  if (platform === "macos" && pkg === "dmg") {
    return normalizedArch === "universal" ? "Universal" : arch;
  }
  if (platform === "windows" && pkg === "exe") {
    return arch;
  }
  return `${packageType.toUpperCase()} ${arch}`;
}

const PRODUCT_CONFIG: Record<
  ReleaseProduct,
  {
    basePath: string;
    appName: string;
    bundleName: string;
    accent: "blue" | "emerald" | "sky";
  }
> = {
  api: {
    basePath: "/koda-api",
    appName: "Koda API",
    bundleName: "koda-api",
    accent: "blue",
  },
  db: {
    basePath: "/koda-db",
    appName: "Koda DB",
    bundleName: "koda-db",
    accent: "emerald",
  },
  term: {
    basePath: "/koda-term",
    appName: "Koda Term",
    bundleName: "koda-term",
    accent: "sky",
  },
};

const THEME_STYLES = {
  blue: {
    headerBorder: "border-blue-100",
    backLink: "text-blue-600 hover:text-blue-700",
    activePill: "bg-blue-600 text-white shadow-sm shadow-blue-600/20",
    inactivePill: "border border-blue-200 bg-white text-slate-700 hover:bg-blue-50",
    cardBorder: "border-blue-100",
    emptyIcon: "text-blue-400",
    versionBadge: "bg-blue-50 text-blue-700",
    latestBadge: "border-blue-200 bg-blue-600 text-white",
    paginationBorder: "border-blue-100",
    paginationBtn: "border border-blue-200 bg-white text-slate-700 hover:bg-blue-50",
    paginationActive: "bg-blue-600 text-white",
  },
  emerald: {
    headerBorder: "border-emerald-100",
    backLink: "text-emerald-600 hover:text-emerald-700",
    activePill: "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20",
    inactivePill: "border border-emerald-200 bg-white text-slate-700 hover:bg-emerald-50",
    cardBorder: "border-emerald-100",
    emptyIcon: "text-emerald-400",
    versionBadge: "bg-emerald-50 text-emerald-700",
    latestBadge: "border-emerald-200 bg-emerald-600 text-white",
    paginationBorder: "border-emerald-100",
    paginationBtn: "border border-emerald-200 bg-white text-slate-700 hover:bg-emerald-50",
    paginationActive: "bg-emerald-600 text-white",
  },
  sky: {
    headerBorder: "border-sky-100",
    backLink: "text-sky-600 hover:text-sky-700",
    activePill: "bg-sky-600 text-white shadow-sm shadow-sky-600/20",
    inactivePill: "border border-sky-200 bg-white text-slate-700 hover:bg-sky-50",
    cardBorder: "border-sky-100",
    emptyIcon: "text-sky-400",
    versionBadge: "bg-sky-50 text-sky-700",
    latestBadge: "border-sky-200 bg-sky-600 text-white",
    paginationBorder: "border-sky-100",
    paginationBtn: "border border-sky-200 bg-white text-slate-700 hover:bg-sky-50",
    paginationActive: "bg-sky-600 text-white",
  },
} as const;

function buildVersionsHref(
  prefix: string,
  basePath: string,
  page: number,
  platform?: ReleasePlatform
): string {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (platform) params.set("platform", platform);
  const qs = params.toString();
  return qs ? `${prefix}${basePath}/versions?${qs}` : `${prefix}${basePath}/versions`;
}

export function VersionsContent({
  data: initialData,
  platform,
  product = "api",
}: {
  data: PaginatedReleases;
  platform?: ReleasePlatform;
  product?: ReleaseProduct;
}) {
  const [data, setData] = useState<PaginatedReleases>(initialData);
  const { locale, t } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";
  const v = t.versions;
  const config = PRODUCT_CONFIG[product];
  const theme = THEME_STYLES[config.accent];
  const pageTitle =
    product === "api"
      ? v.title
      : locale === "id"
        ? `Semua Rilis ${config.appName}`
        : `All ${config.appName} Releases`;

  useEffect(() => {
    setData(initialData);
    if (initialData.items.length > 0 || initialData.total > 0) return;

    let cancelled = false;
    void fetchPaginatedReleasesViaProxy(
      initialData.page,
      initialData.limit,
      platform,
      product
    ).then((res) => {
      if (!cancelled && (res.items.length > 0 || res.total > 0)) {
        setData(res);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [initialData, platform, product]);

  const totalPages = Math.max(data.total_pages, 1);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div
        className={`mb-6 flex flex-col justify-between gap-4 border-b pb-5 sm:mb-8 sm:flex-row sm:items-end sm:pb-6 ${theme.headerBorder}`}
      >
        <div>
          <Link
            href={`${prefix}${config.basePath}`}
            className={`mb-3 inline-flex items-center gap-1.5 text-xs font-semibold transition ${theme.backLink}`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {v.backToHome}
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {pageTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {v.subtitlePrefix}
            {data.total} {data.total === 1 ? v.totalSingular : v.totalPlural}).
          </p>
        </div>

        {/* SSR Platform Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={buildVersionsHref(prefix, config.basePath, 1, undefined)}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:py-1.5 ${
              !platform ? theme.activePill : theme.inactivePill
            }`}
          >
            {v.allPlatforms}
          </Link>
          {PLATFORMS.map((p) => (
            <Link
              key={p}
              href={buildVersionsHref(prefix, config.basePath, 1, p)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:py-1.5 ${
                platform === p ? theme.activePill : theme.inactivePill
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
            appName={config.appName}
            bundleName={config.bundleName}
            accent={config.accent}
            defaultOpen={platform === "macos"}
          />
        </div>
      ) : null}

      {data.items.length === 0 ? (
        <div className={`rounded-2xl border bg-white p-10 text-center shadow-sm ${theme.cardBorder}`}>
          <Package className={`mx-auto h-8 w-8 ${theme.emptyIcon}`} />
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
                className={`rounded-2xl border bg-white p-4 shadow-sm sm:p-6 ${theme.cardBorder}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 sm:gap-3">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span
                      className={`rounded-md px-2.5 py-1 font-mono text-sm font-semibold ${theme.versionBadge}`}
                    >
                      v{release.version}
                    </span>
                    <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
                      {release.title}
                    </h2>
                    {release.is_latest ? (
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${theme.latestBadge}`}
                      >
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

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {platformsToShow.flatMap((p) => {
                    const items = release.platforms?.[p] ?? [];
                    return items.map((dl) => {
                      const fullLabel = `${PLATFORM_LABELS[p]} · ${dl.package_type.toUpperCase()} (${dl.arch}) · ${formatBytes(dl.file_size_bytes)}`;
                      return (
                        <DownloadButton
                          key={dl.id}
                          downloadId={dl.id}
                          href={dl.download_url}
                          compact
                          icon={
                            <PlatformIcon
                              platform={p}
                              className={
                                p === "macos"
                                  ? "h-3.5 w-3.5 text-slate-800"
                                  : p === "windows"
                                    ? "h-3.5 w-3.5 text-sky-600"
                                    : "h-3.5 w-3.5 text-slate-700"
                              }
                            />
                          }
                          label={formatCompactDownloadLabel(p, dl.package_type, dl.arch)}
                          title={fullLabel}
                        />
                      );
                    });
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
          className={`mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:mt-10 sm:flex-row ${theme.paginationBorder}`}
        >
          <p className="text-xs text-slate-500">
            {v.page} <span className="font-semibold text-slate-800">{data.page}</span> {v.of}{" "}
            <span className="font-semibold text-slate-800">{totalPages}</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {data.page > 1 ? (
              <Link
                href={buildVersionsHref(prefix, config.basePath, data.page - 1, platform)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition ${theme.paginationBtn}`}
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
                href={buildVersionsHref(prefix, config.basePath, pNum, platform)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  pNum === data.page ? theme.paginationActive : theme.paginationBtn
                }`}
              >
                {pNum}
              </Link>
            ))}

            {data.page < totalPages ? (
              <Link
                href={buildVersionsHref(prefix, config.basePath, data.page + 1, platform)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition ${theme.paginationBtn}`}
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
