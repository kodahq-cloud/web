"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LuArrowRight,
  LuCircleCheck,
  LuChevronRight,
  LuCommand,
  LuFolderKey,
  LuHistory,
  LuKeyRound,
  LuLayers,
  LuShieldCheck,
  LuTerminal,
  LuZap,
} from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";
import { DownloadButton } from "@/components/DownloadButton";
import { LinuxVerifyHelp } from "@/components/LinuxVerifyHelp";
import { MacOsInstallHelp } from "@/components/MacOsInstallHelp";
import { PlatformOsLogo, formatCompactDownloadLabel } from "@/components/PlatformDownloadIcon";
import { PLATFORM_LABELS, formatBytes, type ReleaseDetail, type ReleasePlatform } from "@/lib/releases";

const FEATURES = {
  en: [
    {
      title: "Native Terminal Speed",
      description:
        "Built with Go + Wails for instant launch, low memory usage, and smooth SSH sessions across macOS, Windows, and Linux.",
      icon: LuZap,
    },
    {
      title: "SSH Profiles & Split Panes",
      description:
        "Save host profiles, jump between servers cleanly, and work across split panes and multiple tabs without clutter.",
      icon: LuTerminal,
    },
    {
      title: "SFTP & Port Forwarding",
      description:
        "Browse remote files and manage SSH port forwards directly alongside your active terminal sessions.",
      icon: LuLayers,
    },
    {
      title: "Keychain & OS Keyring",
      description:
        "Store SSH keys, passphrases, and secrets safely in your OS keyring with optional E2E encrypted workspace sync.",
      icon: LuKeyRound,
    },
    {
      title: "Cross-App Device Approval",
      description:
        "Approve new devices seamlessly across Koda Term, Koda API, and Koda DB with end-to-end encrypted key transfer.",
      icon: LuShieldCheck,
    },
    {
      title: "Snippets & Shared Themes",
      description:
        "Reuse command snippets and switch between 10 shared Koda themes (6 dark, 4 light) consistent across every Koda app.",
      icon: LuCommand,
    },
  ],
  id: [
    {
      title: "Kecepatan Terminal Native",
      description:
        "Dibangun dengan Go + Wails agar ringan, cepat dibuka, dan mulus untuk sesi SSH di macOS, Windows, dan Linux.",
      icon: LuZap,
    },
    {
      title: "Profil SSH & Split Pane",
      description:
        "Simpan profil host, berpindah antar server dengan cepat, dan bekerja di split pane serta multi-tab dengan rapi.",
      icon: LuTerminal,
    },
    {
      title: "SFTP & Port Forwarding",
      description:
        "Kelola file remote dan SSH port forwarding langsung berdampingan dengan sesi terminal aktif.",
      icon: LuLayers,
    },
    {
      title: "Keychain & OS Keyring",
      description:
        "Simpan SSH key, passphrase, dan secret dengan aman di OS keyring lengkap dengan sinkronisasi workspace terenkripsi E2E.",
      icon: LuKeyRound,
    },
    {
      title: "Device Approval Lintas App",
      description:
        "Setujui perangkat baru dengan mudah antara Koda Term, Koda API, dan Koda DB menggunakan transfer kunci terenkripsi.",
      icon: LuShieldCheck,
    },
    {
      title: "Snippet & Theme Bersama",
      description:
        "Gunakan ulang snippet perintah dan pilih dari 10 theme Koda (6 dark, 4 light) yang konsisten di seluruh app Koda.",
      icon: LuCommand,
    },
  ],
};

export function KodaTermContent({ latest }: { latest?: ReleaseDetail | null }) {
  const { locale } = useLanguage();
  const isId = locale === "id";
  const prefix = isId ? "/id" : "";
  const features = isId ? FEATURES.id : FEATURES.en;

  return (
    <main className="flex-1 bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-linear-to-b from-sky-50/70 via-white to-white pt-20 pb-20 sm:pt-24 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
            <Link href={prefix || "/"} className="hover:text-slate-800">
              Koda
            </Link>
            <LuChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-sky-700">Koda Term</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                  <LuTerminal className="h-3.5 w-3.5" />
                  {isId ? "Terminal Native & SSH Workspace" : "Native Terminal & SSH Workspace"}
                </span>
                {latest?.version && (
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 font-mono text-micro font-semibold text-slate-600">
                    v{latest.version.replace(/^v/i, "")}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3.5">
                <Image
                  src="/koda-term-logo.webp"
                  alt="Koda Term"
                  width={48}
                  height={48}
                  priority
                  className="h-12 w-12 rounded-xl shadow-xs"
                />
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  Koda Term
                </h1>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {isId
                  ? "Terminal cepat dan pengelola sesi SSH yang ringan, local-first, dan selaras dengan Koda API serta Koda DB. Lengkap dengan SFTP, port forwarding, keychain terenkripsi, dan 10 theme Koda."
                  : "A fast, local-first native terminal and SSH session manager built to fit seamlessly alongside Koda API and Koda DB—complete with SFTP, port forwarding, encrypted keychain, and 10 shared Koda themes."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                <a
                  href="#download"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-sky-500"
                >
                  {isId ? "Download Koda Term" : "Download Koda Term"}
                  <LuArrowRight className="h-4 w-4 shrink-0" />
                </a>
                <Link
                  href={`${prefix}/koda-term/versions`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-sky-700 shadow-xs transition hover:border-sky-400 hover:bg-sky-50"
                >
                  <LuHistory className="h-4 w-4 shrink-0 text-sky-600" />
                  {isId ? "Versi Lainnya" : "Other Versions"}
                </Link>
                <Link
                  href={`${prefix}/pricing`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {isId ? "Lihat Harga" : "View Pricing"}
                </Link>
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
                  bastion-ap-southeast-1 — ssh
                </span>
                <span className="rounded-sm bg-emerald-500/15 px-1.5 py-0.5 font-mono text-2xs font-semibold text-emerald-400">
                  CONNECTED
                </span>
              </div>
              <div className="space-y-2.5 p-5 font-mono text-xs leading-relaxed text-zinc-300">
                <div>
                  <span className="text-sky-400">tss@koda-node</span>:
                  <span className="text-emerald-400">~</span>$ systemctl status koda-server
                </div>
                <div className="text-emerald-400">● koda-server.service — active (running)</div>
                <div className="text-zinc-500">   Memory: 18.4M   CPU: 140ms</div>
                <div className="pt-2">
                  <span className="text-sky-400">tss@koda-node</span>:
                  <span className="text-emerald-400">~</span>$ docker ps --format &quot;table &#123;&#123;.Names&#125;&#125;\t&#123;&#123;.Status&#125;&#125;&quot;
                </div>
                <div className="text-zinc-400">koda-api-server    Up 14 days (healthy)</div>
                <div className="text-zinc-400">koda-postgres      Up 14 days (healthy)</div>
                <div className="text-zinc-400">koda-redis         Up 14 days (healthy)</div>
                <div className="pt-2 text-sky-400">
                  ▌ {isId ? "Siap untuk macOS, Windows, dan Linux." : "Ready for macOS, Windows, and Linux."}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="scroll-mt-20 border-b border-slate-100 bg-slate-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {latest ? `Download Koda Term v${latest.version.replace(/^v/i, "")}` : "Download Koda Term"}
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            {isId
              ? "Tersedia gratis untuk macOS, Windows, dan Linux."
              : "Available free for macOS, Windows, and Linux."}
          </p>
          <div className="mt-4 flex justify-center">
            <Link
              href={`${prefix}/koda-term/versions`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50/80 px-3.5 py-2 text-xs font-semibold text-sky-700 transition hover:bg-sky-100"
            >
              {isId ? "Versi lainnya & checksum" : "Other versions & checksums"}
              <LuArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-6 text-left">
            <MacOsInstallHelp appName="Koda Term" bundleName="koda-term" accent="sky" />
            <LinuxVerifyHelp accent="sky" />
          </div>
          {latest ? (
            <>
              <div className="mt-8 grid gap-4 sm:grid-cols-3 text-left">
                {(["macos", "windows", "linux"] as ReleasePlatform[]).map((platform) => {
                  const files = latest.platforms?.[platform] ?? [];
                  return (
                    <div
                      key={platform}
                      className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col gap-3"
                    >
                      <div className="text-sm font-semibold text-slate-900">
                        {PLATFORM_LABELS[platform]}
                      </div>
                      {files.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {files.map((file, idx) => (
                            <DownloadButton
                              key={file.id}
                              downloadId={file.id}
                              href={file.download_url}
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
                                file.package_type,
                                file.arch
                              )}
                              title={`${PLATFORM_LABELS[platform]} · ${file.package_type.toUpperCase()} (${file.arch}) · ${file.file_name} · ${formatBytes(file.file_size_bytes)}`}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="text-xs text-slate-500">
                          {isId ? "Belum tersedia untuk platform ini." : "Not available for this platform yet."}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {latest.changelog ? (
                <div className="mt-6 rounded-xl border border-sky-100 bg-white p-5 text-left">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700">
                    <LuCircleCheck className="h-4 w-4 text-sky-600" />
                    {isId ? "Catatan Rilis" : "Release Notes"} — v{latest.version.replace(/^v/i, "")}
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
                    {latest.changelog}
                  </pre>
                </div>
              ) : null}
            </>
          ) : (
            <p className="mt-6 text-xs text-slate-500">
              {isId
                ? "Rilis terbaru sedang dipersiapkan. Cek "
                : "Latest release is being prepared. Check the "}
              <Link
                href={`${prefix}/koda-term/versions`}
                className="font-medium text-sky-600 underline hover:text-sky-700"
              >
                {isId ? "arsip versi" : "versions archive"}
              </Link>
              {isId ? " atau kembali sebentar lagi." : " or check back shortly."}
            </p>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {isId ? "Semua yang Kamu Butuhkan untuk SSH & Terminal" : "Everything You Need for SSH & Terminal"}
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              {isId
                ? "Cepat, terenkripsi, dan dirancang menyatu bersama ekosistem Koda."
                : "Fast, encrypted, and designed to work seamlessly across the Koda ecosystem."}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-sky-300 hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ecosystem link strip */}
      <section className="border-t border-slate-100 py-14">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3 px-4 text-xs">
          <span className="flex items-center gap-1.5 text-slate-500">
            <LuFolderKey className="h-4 w-4 text-sky-600" />
            {isId ? "Jelajahi produk Koda lainnya:" : "Explore other Koda tools:"}
          </span>
          <Link
            href={`${prefix}/koda-api`}
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
          >
            Koda API
          </Link>
          <Link
            href={`${prefix}/koda-db`}
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
          >
            Koda DB
          </Link>
        </div>
      </section>
    </main>
  );
}
