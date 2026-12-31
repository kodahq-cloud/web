"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCircleCheck,
  LuDatabase,
  LuDownload,
  LuFolderKanban,
  LuGitCompare,
  LuHistory,
  LuKeyboard,
  LuLayers,
  LuMonitor,
  LuShieldCheck,
  LuTable2,
  LuTerminal,
} from "react-icons/lu";
import { DownloadButton } from "@/components/DownloadButton";
import { LinuxVerifyHelp } from "@/components/LinuxVerifyHelp";
import { MacOsInstallHelp } from "@/components/MacOsInstallHelp";
import { PlatformOsLogo, formatCompactDownloadLabel } from "@/components/PlatformDownloadIcon";
import { useLanguage } from "@/components/LanguageProvider";
import { formatReleaseDateTimeLocalized } from "@/lib/i18n";
import {
  AppReleaseDownload,
  PLATFORM_LABELS,
  ReleaseDetail,
  ReleasePlatform,
  fetchLatestReleaseViaProxy,
  formatBytes,
} from "@/lib/releases";

const PLATFORM_ORDER: ReleasePlatform[] = ["macos", "windows", "linux"];
const FEATURE_ICONS = [LuShieldCheck, LuGitCompare, LuTerminal, LuTable2, LuFolderKanban, LuKeyboard];

function PlatformIcon({ platform }: { platform: ReleasePlatform }) {
  switch (platform) {
    case "macos":
      return <LuMonitor className="h-5 w-5 text-emerald-600" />;
    case "windows":
      return <LuLayers className="h-5 w-5 text-emerald-600" />;
    case "linux":
      return <LuTerminal className="h-5 w-5 text-emerald-600" />;
  }
}

export function KodaDbContent({ latest: initialLatest = null }: { latest?: ReleaseDetail | null }) {
  const [latest, setLatest] = useState<ReleaseDetail | null>(initialLatest);
  const { locale, t } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";
  const d = t.kodaDb;
  const h = t.home;

  useEffect(() => {
    setLatest(initialLatest);
    if (initialLatest) return;

    let cancelled = false;
    void fetchLatestReleaseViaProxy("db").then((res) => {
      if (!cancelled && res) {
        setLatest(res);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [initialLatest]);

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-emerald-100 bg-linear-to-b from-emerald-50/70 via-white to-white bg-grid-pattern">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-16">
          <Link
            href={prefix || "/"}
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            <LuArrowLeft className="h-3.5 w-3.5" />
            {t.nav.kodaHome}
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="min-w-0">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-medium text-emerald-700 shadow-xs">
                  <Image
                    src="/koda-db-logo.webp"
                    alt="Koda DB"
                    width={20}
                    height={20}
                    className="h-5 w-5 rounded-sm"
                    priority
                  />
                  <span>
                    {d.badge}
                    {latest ? (
                      <>
                        {" "}
                        • <strong className="font-semibold text-emerald-900">v{latest.version}</strong>
                      </>
                    ) : null}
                  </span>
                </div>
                <span className="text-xs text-slate-500">{d.lastUpdated}</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
                {d.heroTitlePrefix}{" "}
                <span className="text-emerald-600">{d.heroTitleHighlight}</span>{" "}
                {d.heroTitleSuffix}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {d.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#download"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700"
                >
                  <LuDownload className="h-4 w-4 shrink-0" />
                  {d.ctaDownload}
                </a>
                <Link
                  href={`${prefix}/koda-db/versions`}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-700 shadow-xs transition hover:border-emerald-400 hover:bg-emerald-50"
                >
                  <LuHistory className="h-4 w-4 shrink-0 text-emerald-600" />
                  {h.ctaOtherVersions}
                </Link>
                <Link
                  href={`${prefix}/pricing`}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {locale === "id" ? "Lihat Harga" : "View Pricing"}
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <LuDatabase className="h-3.5 w-3.5 text-emerald-600" />
                  {d.trustEngines}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <LuShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  {d.trustSafety}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <LuTerminal className="h-3.5 w-3.5 text-emerald-600" />
                  {d.trustSecurity}
                </span>
              </div>
            </div>

            {/* Preview Card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-term-surface shadow-2xl">
              <div className="flex items-center justify-between border-b border-term-border bg-term-header px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-micro text-zinc-400">
                  prod-postgres — public.app_releases
                </span>
                <span className="rounded-sm bg-emerald-500/15 px-1.5 py-0.5 font-mono text-2xs font-semibold text-emerald-400">
                  READ-ONLY
                </span>
              </div>

              <div className="border-b border-term-border p-4 font-mono text-xs leading-relaxed text-zinc-300">
                <div>
                  <span className="text-emerald-400">SELECT</span> version, status, released_at
                </div>
                <div>
                  <span className="text-emerald-400">FROM</span>{" "}
                  <span className="text-sky-300">public.app_releases</span>
                </div>
                <div>
                  <span className="text-emerald-400">WHERE</span> is_latest ={" "}
                  <span className="text-amber-300">true</span>{" "}
                  <span className="text-emerald-400">ORDER BY</span> released_at{" "}
                  <span className="text-emerald-400">DESC</span>;
                </div>
                <div className="mt-2.5 flex items-center justify-between text-2xs text-zinc-500">
                  <span className="text-emerald-400">● 3 rows returned · 4.2 ms</span>
                  <span>PostgreSQL 16.4</span>
                </div>
              </div>

              <div className="overflow-x-auto p-4 font-mono text-micro">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-term-border text-zinc-500">
                      <th className="pb-2 pr-4 font-medium">version</th>
                      <th className="pb-2 pr-4 font-medium">status</th>
                      <th className="pb-2 font-medium">released_at</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-term-border/60 text-zinc-300">
                    <tr>
                      <td className="py-2 pr-4 text-sky-300">v0.1.10</td>
                      <td className="py-2 pr-4 text-emerald-400">published</td>
                      <td className="py-2 text-zinc-400">2026-12-30 09:12</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 text-sky-300">v0.1.9</td>
                      <td className="py-2 pr-4 text-emerald-400">published</td>
                      <td className="py-2 text-zinc-400">2026-12-24 14:40</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 text-sky-300">v0.1.8</td>
                      <td className="py-2 pr-4 text-emerald-400">published</td>
                      <td className="py-2 text-zinc-400">2026-12-18 11:05</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section (from Release Database) */}
      <section id="download" className="scroll-mt-20 border-b border-emerald-100 bg-emerald-50/40 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-emerald-100 pb-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {latest ? `${d.downloadTitle} v${latest.version}` : d.downloadTitle}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {latest
                    ? `${latest.title} • ${formatReleaseDateTimeLocalized(latest.released_at, locale)}`
                    : d.downloadSubtitle}
                </p>
              </div>
              <Link
                href={`${prefix}/koda-db/versions`}
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 sm:self-auto"
              >
                {h.otherVersionsChecksums}
                <LuArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <MacOsInstallHelp appName="Koda DB" bundleName="koda-db" accent="emerald" />
            <LinuxVerifyHelp accent="emerald" />

            {latest ? (
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {PLATFORM_ORDER.map((platform) => {
                  const downloads: AppReleaseDownload[] = latest.platforms?.[platform] ?? [];
                  return (
                    <div
                      key={platform}
                      className="flex flex-col justify-between rounded-xl border border-emerald-100 bg-slate-50/70 p-5"
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <PlatformIcon platform={platform} />
                          <h3 className="text-base font-semibold text-slate-900">
                            {PLATFORM_LABELS[platform]}
                          </h3>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{h.platformDesc[platform]}</p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {downloads.length > 0 ? (
                            downloads.map((dl, idx) => (
                              <DownloadButton
                                key={dl.id}
                                downloadId={dl.id}
                                href={dl.download_url}
                                primary={idx === 0}
                                compact
                                icon={
                                  <PlatformOsLogo
                                    platform={platform}
                                    className={
                                      idx === 0
                                        ? "h-3.5 w-3.5 text-white"
                                        : platform === "windows"
                                          ? "h-3.5 w-3.5 text-sky-600"
                                          : "h-3.5 w-3.5 text-slate-700"
                                    }
                                  />
                                }
                                label={formatCompactDownloadLabel(
                                  platform,
                                  dl.package_type,
                                  dl.arch
                                )}
                                title={`${PLATFORM_LABELS[platform]} · ${dl.package_type.toUpperCase()} (${dl.arch}) · ${dl.file_name} · ${formatBytes(dl.file_size_bytes)}`}
                              />
                            ))
                          ) : (
                            <div className="w-full rounded-lg border border-dashed border-slate-200 bg-white px-3 py-4 text-center text-xs text-slate-400">
                              {h.noPackagesForPlatform} {PLATFORM_LABELS[platform]}{" "}
                              {h.inThisRelease}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50/40 p-8 text-center">
                <p className="text-sm text-slate-600">
                  {h.noReleasesPrefix}{" "}
                  <Link
                    href={`${prefix}/koda-db/versions`}
                    className="font-medium text-emerald-700 underline hover:text-emerald-800"
                  >
                    {h.noReleasesLink}
                  </Link>{" "}
                  {h.noReleasesSuffix}
                </p>
              </div>
            )}

            {latest?.changelog ? (
              <div className="mt-6 rounded-xl border border-emerald-100 bg-slate-50 p-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  <LuCircleCheck className="h-4 w-4 text-emerald-600" />
                  {h.releaseNotes} — v{latest.version.replace(/^v/i, "")}
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
                  {latest.changelog}
                </pre>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Supported Engines Section */}
      <section id="engines" className="border-b border-slate-100 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <LuDatabase className="h-3.5 w-3.5" />
              {d.enginesBadge}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {d.enginesTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {d.enginesSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.engines.map((engine) => (
              <div
                key={engine.name}
                className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 transition hover:border-emerald-200 hover:bg-white hover:shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{engine.name}</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-micro text-slate-600">
                      {engine.port}
                    </span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-micro font-semibold text-emerald-700">
                      {engine.tag}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{engine.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-b border-slate-100 bg-slate-50/60 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-700">
              {d.featuresBadge}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {d.featuresTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {d.featuresSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {d.features.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-200 hover:shadow-xs"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Shortcuts Section */}
      <section id="shortcuts" className="border-b border-slate-100 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              <LuKeyboard className="h-3.5 w-3.5" />
              {d.shortcutsBadge}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
              {d.shortcutsTitle}
            </h2>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {d.shortcuts.map((sc) => (
              <div
                key={sc.keys}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3"
              >
                <span className="text-sm font-medium text-slate-700">{sc.action}</span>
                <kbd className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 shadow-2xs">
                  {sc.keys}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="border-b border-emerald-100 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              {d.compareBadge}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {d.compareTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">{d.compareSubtitle}</p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-emerald-100 bg-white shadow-xs">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-emerald-100 bg-emerald-50/60 text-xs font-bold uppercase tracking-wider text-slate-700">
                  <th scope="col" className="px-5 py-3.5">
                    {d.compareColumns.aspect}
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-emerald-700">
                    {d.compareColumns.kodaDb}
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    {d.compareColumns.others}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {d.compareRows.map((row) => (
                  <tr key={row.aspect} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4 font-semibold text-slate-900">{row.aspect}</td>
                    <td className="px-5 py-4 font-medium text-emerald-800">{row.kodaDb}</td>
                    <td className="px-5 py-4 text-slate-600">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-b border-emerald-100 bg-slate-50/60 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              {d.faqBadge}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {d.faqTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">{d.faqSubtitle}</p>
          </div>

          <div className="mt-10 space-y-4">
            {d.faqs.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-2xs"
              >
                <h3 className="text-base font-bold text-slate-900">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
