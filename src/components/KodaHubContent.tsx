"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Database,
  Download,
  Layers,
  Lock,
  Monitor,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { KodaLogoMark } from "@/components/KodaLogo";
import { useLanguage } from "@/components/LanguageProvider";

const TEAM_ICONS = [Lock, ShieldCheck, Monitor];

function ProductAccentBadge({ id }: { id: string }) {
  if (id === "koda-api") {
    return (
      <Image
        src="/logo.webp"
        alt="Koda API"
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 rounded-xl border border-blue-200 shadow-2xs"
      />
    );
  }
  if (id === "koda-db") {
    return (
      <Image
        src="/koda-db-logo.webp"
        alt="Koda DB"
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 rounded-xl border border-emerald-200 shadow-2xs"
      />
    );
  }
  return (
    <Image
      src="/koda-term-logo.webp"
      alt="Koda Term"
      width={44}
      height={44}
      className="h-11 w-11 shrink-0 rounded-xl border border-sky-200 shadow-2xs"
    />
  );
}

function MiniCardPreview({ id }: { id: string }) {
  if (id === "koda-api") {
    return (
      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-[11px]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 truncate">
            <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
              POST
            </span>
            <span className="truncate text-slate-800">/v1/auth/session</span>
          </div>
          <span className="text-[10px] font-semibold text-emerald-600">200 OK</span>
        </div>
        <div className="mt-2 truncate text-[10px] text-slate-500">
          {`{ "workspace": "prod", "latency": "14ms" }`}
        </div>
      </div>
    );
  }

  if (id === "koda-db") {
    return (
      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-[11px]">
        <div className="flex items-center justify-between text-[10px] text-slate-600">
          <span>
            <span className="font-semibold text-emerald-700">SELECT</span> id, username, plan{" "}
            <span className="font-semibold text-emerald-700">FROM</span> accounts
          </span>
          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-700">
            PG 16
          </span>
        </div>
        <div className="mt-2 grid grid-cols-3 border-t border-slate-200 pt-1.5 text-[10px] text-slate-500">
          <span className="font-semibold text-slate-800">1042</span>
          <span className="truncate">@dev_owner</span>
          <span className="text-right font-semibold text-emerald-600">pro</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-lg border border-sky-200/80 bg-sky-50/40 p-3 font-mono text-[11px]">
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold text-sky-700">&gt;_ ssh bastion-prod</span>
        <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-700">
          CONNECTED
        </span>
      </div>
      <div className="mt-2 truncate text-[10px] text-slate-500">
        $ docker ps --filter status=running
      </div>
    </div>
  );
}

const API_SCREENSHOTS = [
  {
    id: "request-builder",
    src: "/screenshots/request-builder.webp",
    labelEn: "Request Builder",
    labelId: "Request Builder",
  },
  {
    id: "collection-runner",
    src: "/screenshots/collection-runner.webp",
    labelEn: "Collection Runner",
    labelId: "Collection Runner",
  },
  {
    id: "environments",
    src: "/screenshots/environments.webp",
    labelEn: "Environments",
    labelId: "Environments",
  },
] as const;

function InteractiveWorkspaceWindow({
  activeTab,
  onSelectTab,
  prefix,
  locale,
  ctaDownloadLabel,
  latestApiVersion,
}: {
  activeTab: string;
  onSelectTab: (id: string) => void;
  prefix: string;
  locale: string;
  ctaDownloadLabel: string;
  latestApiVersion?: string | null;
}) {
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const currentShot = API_SCREENSHOTS[activeShotIdx] ?? API_SCREENSHOTS[0];
  const isId = locale === "id";

  const tabs = [
    { id: "koda-api", label: "Koda API", color: "#3B82F6" },
    { id: "koda-db", label: "Koda DB", color: "#10B981" },
    { id: "koda-term", label: "Koda Term", color: "#1B91FF" },
  ];

  return (
    <div className="relative mx-auto mt-12 max-w-5xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-500/15 via-teal-400/15 to-emerald-500/10 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
        {/* Window Chrome + Module Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 hidden font-mono text-xs text-slate-500 sm:inline">
              {activeTab === "koda-api"
                ? `Koda API${latestApiVersion ? ` v${latestApiVersion}` : ""} — ${isId ? currentShot.labelId : currentShot.labelEn}`
                : "kodahq.cloud"}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-xs transition ${
                    active
                      ? "border border-slate-200 bg-white font-semibold text-slate-900 shadow-2xs"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: tab.color }}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Window Body */}
        {activeTab === "koda-api" ? (
          <div className="bg-slate-950 text-left">
            <div className="relative overflow-hidden">
              <Image
                src={currentShot.src}
                alt={`Koda API — ${isId ? currentShot.labelId : currentShot.labelEn}`}
                width={1919}
                height={1022}
                priority
                fetchPriority="high"
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900 px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {API_SCREENSHOTS.map((shot, idx) => {
                  const selected = idx === activeShotIdx;
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={() => setActiveShotIdx(idx)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        selected
                          ? "bg-blue-600 text-white"
                          : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                      }`}
                    >
                      {isId ? shot.labelId : shot.labelEn}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={`${prefix}/koda-api#showcase`}
                  className="hidden text-xs font-medium text-slate-300 transition hover:text-white sm:inline-flex sm:items-center sm:gap-1"
                >
                  {isId ? "Lihat semua screenshot" : "See all screenshots"}
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <Link
                  href={`${prefix}/koda-api#download`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  {ctaDownloadLabel}
                </Link>
              </div>
            </div>
          </div>
        ) : (
        <div className="p-5 text-left font-mono text-xs sm:p-6">
          {activeTab === "koda-db" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="rounded border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                    PROD
                  </span>
                  <span className="text-slate-800">pg-primary • PostgreSQL 16 (SSH Tunnel)</span>
                </div>
                <Link
                  href={`${prefix}/koda-db`}
                  className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-3 py-1 font-sans text-[11px] font-semibold text-white transition hover:bg-emerald-700"
                >
                  {isId ? "Buka Koda DB" : "Open Koda DB"}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-[11px] leading-relaxed">
                <div>
                  <span className="font-semibold text-emerald-700">SELECT</span>{" "}
                  <span className="text-slate-800">id, username, role, created_at</span>{" "}
                  <span className="font-semibold text-emerald-700">FROM</span>{" "}
                  <span className="text-teal-700">public.users</span>{" "}
                  <span className="font-semibold text-emerald-700">LIMIT</span>{" "}
                  <span className="text-amber-600">25</span>;
                </div>
                <div className="mt-3 grid grid-cols-3 border-t border-slate-200 pt-2 text-slate-500">
                  <span className="font-semibold text-slate-900">1042</span>
                  <span className="truncate">@dev_owner</span>
                  <span className="text-right font-semibold text-emerald-600">owner</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50/50 px-3.5 py-2.5">
                <span className="font-semibold text-sky-800">&gt;_ bastion-ap-southeast-1</span>
                <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                  ACTIVE
                </span>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-[11px] leading-relaxed text-slate-600">
                <div>
                  <span className="font-semibold text-sky-700">tss@koda-node</span>:
                  <span className="text-blue-600">~</span>$ systemctl status koda-server
                </div>
                <div className="mt-1.5 font-semibold text-emerald-600">
                  ● active (running) — 18.4 MB RAM
                </div>
                <div className="mt-2 font-medium text-sky-700">
                  ▌ {isId ? "Siap digunakan di macOS, Windows, dan Linux." : "Available now on macOS, Windows, and Linux."}
                </div>
              </div>
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );
}

export function KodaHubContent({
  latestApiVersion,
  latestDbVersion,
  latestTermVersion,
}: {
  latestApiVersion?: string | null;
  latestDbVersion?: string | null;
  latestTermVersion?: string | null;
}) {
  const { locale, t } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";
  const k = t.kodaHub;
  const [activeTab, setActiveTab] = useState<string>("koda-api");

  return (
    <main className="flex-1 bg-white text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-b from-blue-50/70 via-white to-white bg-grid-pattern">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pb-24 sm:pt-20">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-200 bg-white px-4 py-1.5 font-mono text-xs text-slate-600 shadow-xs">
            <KodaLogoMark className="h-5 w-5" />
            <span>kodahq.cloud — {k.badge}</span>
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-[-0.03em] text-slate-900 sm:text-[52px] sm:leading-[1.1]">
            {k.heroTitlePrefix}{" "}
            <span className="bg-gradient-to-r from-blue-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              {k.heroTitleHighlight}
            </span>{" "}
            {k.heroTitleSuffix}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.6] text-slate-600 sm:text-lg">
            {k.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={`${prefix}/koda-api#download`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              {k.ctaKodaApi}
            </Link>
            <a
              href="#products"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-blue-300 hover:bg-blue-50/50 sm:w-auto"
            >
              {k.ctaExploreProducts}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-blue-600" />
              {k.trustNative}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-blue-600" />
              {k.trustLocal}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-blue-600" />
              {k.trustOs}
            </span>
          </div>

          {/* Real Desktop App Screenshot Preview */}
          <InteractiveWorkspaceWindow
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            prefix={prefix}
            locale={locale}
            ctaDownloadLabel={k.ctaKodaApi}
            latestApiVersion={latestApiVersion}
          />
        </div>
      </section>

      {/* Ecosystem Bento Grid */}
      <section id="products" className="border-b border-slate-100 bg-slate-50/50 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-blue-700">
              <Layers className="h-3.5 w-3.5" />
              {k.productsBadge}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-slate-900 sm:text-[32px]">
              {k.productsTitle}
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-slate-600">
              {k.productsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {k.products.map((product) => {
              const isOngoing = (product.status as string) === "ongoing";
              const isDb = product.id === "koda-db";
              const isTerm = product.id === "koda-term";
              const versionBadge =
                product.id === "koda-api" && latestApiVersion
                  ? `v${latestApiVersion}`
                  : product.id === "koda-db" && latestDbVersion
                    ? `v${latestDbVersion}`
                    : product.id === "koda-term" && latestTermVersion
                      ? `v${latestTermVersion}`
                      : null;

              const hoverBorderClass = isTerm
                ? "hover:border-sky-300"
                : isDb
                  ? "hover:border-emerald-300"
                  : "hover:border-blue-300";

              return (
                <div
                  key={product.id}
                  id={product.id === "koda-term" ? "koda-term" : undefined}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:shadow-md ${hoverBorderClass}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <ProductAccentBadge id={product.id} />
                      <div className="flex items-center gap-2">
                        {versionBadge ? (
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                            {versionBadge}
                          </span>
                        ) : null}
                        {isOngoing ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-700">
                            <Clock className="h-3 w-3" />
                            {k.statusOngoing}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" />
                            {k.statusAvailable}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
                      {product.href ? (
                        <span className="font-mono text-xs text-slate-400">{product.href}</span>
                      ) : null}
                    </div>
                    <p
                      className={`mt-1 text-xs font-semibold ${
                        isTerm
                          ? "text-sky-700"
                          : isDb
                            ? "text-emerald-700"
                            : "text-blue-700"
                      }`}
                    >
                      {product.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {product.description}
                    </p>

                    <MiniCardPreview id={product.id} />

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isTerm
                                ? "text-sky-600"
                                : isDb
                                  ? "text-emerald-600"
                                  : "text-blue-600"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    {product.href ? (
                      <Link
                        href={`${prefix}${product.href}`}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition ${
                          isTerm
                            ? "bg-sky-600 hover:bg-sky-700"
                            : isDb
                              ? "bg-emerald-600 hover:bg-emerald-700"
                              : "bg-blue-600 hover:bg-blue-700"
                        }`}
                      >
                        {k.exploreProduct}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-semibold text-sky-800">
                        <Clock className="h-3.5 w-3.5" />
                        {k.ongoingNote}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture & Security Highlights (3 Columns) */}
      <section id="for-teams" className="border-b border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700">
              <Building2 className="h-3.5 w-3.5" />
              {k.forTeamsBadge}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-slate-900 sm:text-[32px]">
              {k.forTeamsTitle}
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-slate-600">
              {k.forTeamsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {k.forTeamsCards.map((card, idx) => {
              const Icon = TEAM_ICONS[idx % TEAM_ICONS.length];
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition hover:border-blue-200 hover:bg-white hover:shadow-sm"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-slate-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {k.ctaBannerTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            {k.ctaBannerSubtitle}
          </p>
          <div className="mt-8 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
            <Link
              href={`${prefix}/koda-api#download`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              {k.ctaBannerApi}
            </Link>
            <Link
              href={`${prefix}/koda-db#download`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:w-auto"
            >
              <Database className="h-4 w-4" />
              {k.ctaBannerDb}
            </Link>
            <Link
              href={`${prefix}/koda-term#download`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 sm:w-auto"
            >
              <Terminal className="h-4 w-4" />
              {k.ctaBannerTerm}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
