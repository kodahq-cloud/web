"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowRight,
  LuCheck,
  LuCircleCheck,
  LuDatabase,
  LuFileCode2,
  LuFlaskConical,
  LuHistory,
  LuLayers,
  LuLock,
  LuMonitor,
  LuServer,
  LuTerminal,
  LuZap,
} from "react-icons/lu";
import { DownloadButton } from "@/components/DownloadButton";
import { LinuxVerifyHelp } from "@/components/LinuxVerifyHelp";
import { MacOsInstallHelp } from "@/components/MacOsInstallHelp";
import { PlatformOsLogo, formatCompactDownloadLabel } from "@/components/PlatformDownloadIcon";
import { useLanguage } from "@/components/LanguageProvider";
import { PricingSection } from "@/components/PricingSection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { formatReleaseDateTimeLocalized } from "@/lib/i18n";
import type { Plan } from "@/lib/plans";
import {
  AppReleaseDownload,
  PLATFORM_LABELS,
  ReleaseDetail,
  ReleasePlatform,
  fetchLatestReleaseViaProxy,
  formatBytes,
} from "@/lib/releases";

const PLATFORM_ORDER: ReleasePlatform[] = ["macos", "windows", "linux"];
const ADVANTAGE_ICONS = [LuZap, LuDatabase, LuServer, LuFlaskConical, LuFileCode2, LuLock];

function detectClientPlatform(): ReleasePlatform | null {
  if (typeof navigator === "undefined") return null;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const raw = `${nav.userAgentData?.platform ?? ""} ${navigator.platform ?? ""} ${navigator.userAgent ?? ""}`.toLowerCase();

  if (raw.includes("mac") || raw.includes("darwin")) return "macos";
  if (raw.includes("win")) return "windows";
  if (raw.includes("linux") && !raw.includes("android")) return "linux";
  return null;
}

function PlatformIcon({ platform }: { platform: ReleasePlatform }) {
  switch (platform) {
    case "macos":
      return <LuMonitor className="h-5 w-5 text-primary" />;
    case "windows":
      return <LuLayers className="h-5 w-5 text-primary" />;
    case "linux":
      return <LuTerminal className="h-5 w-5 text-primary" />;
  }
}

export function HomeContent({
  latest: initialLatest,
  plans: initialPlans = [],
}: {
  latest: ReleaseDetail | null;
  plans?: Plan[];
}) {
  const [latest, setLatest] = useState<ReleaseDetail | null>(initialLatest);
  const [detectedOs, setDetectedOs] = useState<ReleasePlatform | null>(null);
  const { locale, t } = useLanguage();
  const h = t.home;

  useEffect(() => {
    setDetectedOs(detectClientPlatform());
  }, []);

  useEffect(() => {
    setLatest(initialLatest);
    if (initialLatest) return;

    let cancelled = false;
    void fetchLatestReleaseViaProxy().then((res) => {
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
      {/* Postman-Style Hero Section */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-linear-to-b from-blue-50/80 via-white to-white bg-grid-pattern">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-20">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Copy & CTAs */}
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-medium text-blue-700 shadow-xs">
                <Image
                  src="/logo.webp"
                  alt="Koda API"
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded-sm"
                  priority
                />
                <span>
                  {latest ? (
                    <>
                      Koda API <strong className="font-semibold text-blue-900">v{latest.version}</strong>{" "}
                      • {h.badgeDesktopSuite}
                    </>
                  ) : (
                    h.badgeFallback
                  )}
                </span>
              </div>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-hero lg:leading-[1.12]">
                {h.heroTitlePrefix}{" "}
                <span className="bg-linear-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                  {h.heroTitleHighlight}
                </span>{" "}
                {h.heroTitleSuffix}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                {h.heroSubtitlePrefix}{" "}
                {h.heroSubtitleMiddle}
                {h.heroSubtitleHighlight}
                {h.heroSubtitleSuffix}
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#download"
                  className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 sm:w-auto"
                >
                  {h.ctaDownload}
                  <LuArrowRight className="h-4 w-4 shrink-0" />
                </a>
                <Link
                  href={`${locale === "id" ? "/id" : ""}/koda-api/versions`}
                  className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-xs transition hover:border-blue-400 hover:bg-blue-50 sm:w-auto"
                >
                  <LuHistory className="h-4 w-4 shrink-0 text-primary" />
                  {h.ctaOtherVersions}
                </Link>
                <Link
                  href={`${locale === "id" ? "/id" : ""}/pricing`}
                  className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
                >
                  {locale === "id" ? "Lihat Harga" : "View Pricing"}
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <LuCheck className="h-4 w-4 text-primary" />
                  {h.trustPlatforms}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <LuCheck className="h-4 w-4 text-primary" />
                  {h.trustSqlite}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <LuCheck className="h-4 w-4 text-primary" />
                  {h.trustImport}
                </span>
              </div>
            </div>

            {/* Right: Real Desktop App Screenshot */}
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950 shadow-2xl shadow-blue-950/20">
                {/* Window Title Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-3 py-2.5 sm:px-4 sm:py-3">
                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700 sm:h-3 sm:w-3" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700 sm:h-3 sm:w-3" />
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-500 sm:h-3 sm:w-3" />
                  </div>
                  <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-slate-200">
                    <Image
                      src="/logo.webp"
                      alt="Koda API"
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0 rounded-sm"
                    />
                    <span className="truncate">{h.mockupTitle}</span>
                  </div>
                  <span className="shrink-0 rounded-sm bg-blue-500/15 px-2 py-0.5 font-mono text-2xs font-semibold text-blue-300">
                    {latest ? `v${latest.version}` : "NATIVE"}
                  </span>
                </div>

                {/* Screenshot */}
                <a
                  href="#showcase"
                  className="group relative block bg-slate-950 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Image
                    src="/screenshots/request-builder.webp"
                    alt={h.heroPreviewCaption}
                    width={1600}
                    height={900}
                    priority
                    fetchPriority="high"
                    className="w-full object-cover transition duration-300 group-hover:scale-[1.01]"
                  />
                  <div className="flex items-center justify-between border-t border-slate-800/80 bg-slate-900/90 px-3.5 py-2 text-micro text-slate-300">
                    <span className="truncate">{h.heroPreviewCaption}</span>
                    <span className="ml-2 inline-flex shrink-0 items-center gap-1 font-semibold text-blue-400 group-hover:text-blue-300">
                      {h.heroPreviewZoom}
                      <LuArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Download Matrix (SSR) */}
          <section
            id="download"
            aria-labelledby="download-heading"
            className="mt-12 scroll-mt-20 sm:mt-20 sm:scroll-mt-24"
          >
            <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-xl shadow-blue-900/5 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:pb-6">
                <div className="flex items-center gap-4">
                  <Image
                    src="/logo.webp"
                    alt="Koda API"
                    width={44}
                    height={44}
                    className="hidden h-11 w-11 rounded-xl border border-blue-100 shadow-xs sm:block"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <h2
                        id="download-heading"
                        className="text-xl font-bold text-slate-900 sm:text-2xl"
                      >
                        {latest
                          ? latest.title || `Koda API v${latest.version}`
                          : h.downloadTitleFallback}
                      </h2>
                      {latest ? (
                        <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-700">
                          v{latest.version}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-slate-500">
                      {latest?.released_at
                        ? `${h.releasedOnPrefix} ${formatReleaseDateTimeLocalized(
                            latest.released_at,
                            locale
                          )} • ${h.releasedOnSuffix}`
                        : h.downloadSubtitleFallback}
                    </p>
                  </div>
                </div>

                <Link
                  href={`${locale === "id" ? "/id" : ""}/koda-api/versions`}
                  className="inline-flex items-center gap-1.5 self-start rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 sm:self-auto"
                >
                  {h.otherVersionsChecksums}
                  <LuArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <MacOsInstallHelp
                appName="Koda API"
                bundleName="koda-api"
                accent="blue"
                defaultOpen={detectedOs === "macos"}
              />
              <LinuxVerifyHelp accent="blue" defaultOpen={detectedOs === "linux"} />

              {latest ? (
                <div className="mt-6 grid gap-5 md:grid-cols-3">
                  {PLATFORM_ORDER.map((platform) => {
                    const downloads: AppReleaseDownload[] = latest.platforms?.[platform] ?? [];
                    const isDetected = detectedOs === platform;
                    return (
                      <div
                        key={platform}
                        className={`flex flex-col justify-between rounded-xl p-5 transition ${
                          isDetected
                            ? "order-first border-2 border-blue-500 bg-blue-50/40 shadow-md shadow-blue-600/10 ring-4 ring-blue-500/10 md:order-none"
                            : "border border-blue-100 bg-slate-50/70"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <PlatformIcon platform={platform} />
                              <h3 className="text-base font-semibold text-slate-900">
                                {PLATFORM_LABELS[platform]}
                              </h3>
                            </div>
                            {isDetected ? (
                              <span className="rounded-full bg-primary px-2.5 py-0.5 text-micro font-semibold text-white shadow-xs">
                                {h.detectedOsBadge}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 text-xs text-slate-500">
                            {h.platformDesc[platform]}
                          </p>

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
                <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/40 p-8 text-center">
                  <p className="text-sm text-slate-600">
                    {h.noReleasesPrefix}{" "}
                    <Link
                      href={`${locale === "id" ? "/id" : ""}/koda-api/versions`}
                      className="font-medium text-primary underline hover:text-blue-700"
                    >
                      {h.noReleasesLink}
                    </Link>{" "}
                    {h.noReleasesSuffix}
                  </p>
                </div>
              )}

              {latest?.changelog ? (
                <div className="mt-6 rounded-xl border border-blue-100 bg-slate-50 p-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
                    <LuCircleCheck className="h-4 w-4 text-primary" />
                    {h.releaseNotes} — v{latest.version}
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
                    {latest.changelog}
                  </pre>
                </div>
              ) : null}
            </div>
          </section>
        </div>
      </section>

      {/* Interactive Product Showcase */}
      <ProductShowcase />

      {/* Why Koda API + Comparison */}
      <section id="why-koda" className="scroll-mt-20 border-b border-blue-100 bg-slate-50/50 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              {h.whyBadge}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {h.whyTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              {h.whySubtitle}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-blue-100 bg-white shadow-xs sm:mt-12">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-blue-100 bg-blue-50/70 text-xs font-bold uppercase tracking-wider text-slate-700">
                  <th scope="col" className="px-4 py-3.5 sm:px-6 sm:py-4">
                    {h.tableAspect}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-blue-700 sm:px-6 sm:py-4">
                    {h.tableKoda}
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-slate-500 sm:px-6 sm:py-4">
                    {h.tableElectron}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {h.comparisonRows.map((row) => (
                  <tr key={row.feature} className="align-top sm:align-middle">
                    <th scope="row" className="px-4 py-4 font-semibold text-slate-900 sm:px-6">
                      {row.feature}
                    </th>
                    <td className="px-4 py-4 font-medium text-blue-700 sm:px-6">
                      <span className="inline-flex items-start gap-2 sm:items-center">
                        <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary sm:mt-0" />
                        <span>{row.koda}</span>
                      </span>
                    </td>
                    <td className="px-4 py-4 text-slate-500 sm:px-6">{row.traditional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Core Capabilities Grid */}
      <section id="features" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {h.featuresTitle}
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            {h.featuresSubtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {h.advantages.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[idx] ?? LuZap;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-blue-100 bg-white p-5 shadow-xs transition hover:border-blue-300 hover:shadow-md hover:shadow-blue-600/5 sm:p-6"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary sm:mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection plans={initialPlans} />

      {/* Frequently Asked Questions (AI-Extractable Q&A) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 border-t border-blue-100 bg-slate-50/50 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              {h.faqBadge}
            </span>
            <h2
              id="faq-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {h.faqTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">{h.faqSubtitle}</p>
          </div>

          <div className="mt-8 space-y-4 sm:mt-12">
            {h.faqs.map((item) => (
              <article
                key={item.question}
                className="rounded-2xl border border-blue-100 bg-white p-5 shadow-xs sm:p-6"
              >
                <h3 className="text-base font-semibold text-slate-900">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-blue-100 bg-primary py-12 text-white sm:py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              {h.bottomCtaTitle}
            </h2>
            <p className="mt-1 text-sm text-blue-100">
              {h.bottomCtaSubtitle}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#download"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 shadow-xs transition hover:bg-blue-50 sm:w-auto"
            >
              {h.bottomCtaDownload}
              <LuArrowRight className="h-4 w-4" />
            </a>
            <Link
              href={`${locale === "id" ? "/id" : ""}/koda-api/versions`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-400 bg-blue-700/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
            >
              {h.bottomCtaVersions}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
