"use client";

import { useEffect, useState } from "react";
import { LuCheck, LuChevronDown, LuCopy, LuShieldAlert, LuTerminal } from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";

type Accent = "blue" | "emerald" | "sky";

interface MacOsInstallHelpProps {
  appName: string;
  bundleName: string;
  accent?: Accent;
  defaultOpen?: boolean;
}

function CopyCommandRow({
  label,
  command,
  accent,
  copyLabel,
  copiedLabel,
}: {
  label: string;
  command: string;
  accent: Accent;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in insecure contexts.
    }
  };

  const buttonClass =
    accent === "emerald"
      ? "border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50"
      : accent === "sky"
        ? "border-sky-200 bg-white text-sky-700 hover:bg-sky-50"
        : "border-blue-200 bg-white text-blue-700 hover:bg-blue-50";

  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-slate-600">{label}</p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <code className="flex-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-100">
          {command}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${buttonClass}`}
        >
          {copied ? (
            <>
              <LuCheck className="h-3.5 w-3.5" />
              {copiedLabel}
            </>
          ) : (
            <>
              <LuCopy className="h-3.5 w-3.5" />
              {copyLabel}
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function MacOsInstallHelp({
  appName,
  bundleName,
  accent = "blue",
  defaultOpen = false,
}: MacOsInstallHelpProps) {
  const { locale } = useLanguage();
  const isId = locale === "id";
  const [isOpen, setIsOpen] = useState(defaultOpen);

  useEffect(() => {
    if (defaultOpen) {
      setIsOpen(true);
    }
  }, [defaultOpen]);

  const brewInstallCommand = `brew install --cask kodahq-cloud/tap/${bundleName}`;
  const brewUpgradeCommand = `brew upgrade --cask ${bundleName}`;
  const xattrCommand = `xattr -cr "/Applications/${bundleName}.app"`;
  const settingsCommand =
    'open "x-apple.systempreferences:com.apple.settings.PrivacySecurity.extension"';

  const containerClass =
    accent === "emerald"
      ? "border-emerald-400 bg-linear-to-r from-emerald-50 via-white to-emerald-50/60 ring-4 ring-emerald-500/10"
      : accent === "sky"
        ? "border-sky-400 bg-linear-to-r from-sky-50 via-white to-sky-50/60 ring-4 ring-sky-500/10"
        : "border-blue-400 bg-linear-to-r from-blue-50 via-white to-blue-50/60 ring-4 ring-blue-500/10";
  const badgeClass =
    accent === "emerald"
      ? "bg-emerald-600 text-white"
      : accent === "sky"
        ? "bg-sky-600 text-white"
        : "bg-primary text-white";
  const dividerClass =
    accent === "emerald"
      ? "border-emerald-200/80"
      : accent === "sky"
        ? "border-sky-200/80"
        : "border-blue-200/80";
  const iconClass =
    accent === "emerald"
      ? "text-emerald-600"
      : accent === "sky"
        ? "text-sky-600"
        : "text-primary";

  return (
    <details
      open={isOpen}
      onToggle={(e) => setIsOpen(e.currentTarget.open)}
      className={`group mt-6 rounded-xl border-2 ${containerClass} text-left shadow-xs transition`}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-xs font-semibold text-slate-900 sm:text-sm [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-2xs font-bold uppercase tracking-wide shadow-xs ${badgeClass}`}
          >
            {isId ? "Khusus macOS" : "macOS"}
          </span>
          <LuShieldAlert className={`h-4 w-4 shrink-0 ${iconClass}`} />
          <span>
            {isId
              ? `Install via Homebrew (tanpa verifikasi manual) atau perbaiki peringatan ${appName}`
              : `Install via Homebrew (no verification warning) or fix ${appName} prompt`}
          </span>
        </span>
        <LuChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
      </summary>

      <div className={`space-y-4 border-t ${dividerClass} px-4 py-4`}>
        <div className="space-y-3 rounded-lg border border-slate-200/80 bg-white p-3.5">
          <p className="text-xs leading-relaxed text-slate-600">
            {isId ? (
              <>
                <strong>Cara paling praktis (direkomendasikan):</strong> install {appName} lewat{" "}
                <strong>Homebrew</strong> agar atribut quarantine otomatis dihapus dan aplikasi
                langsung bisa dibuka tanpa popup Gatekeeper.
              </>
            ) : (
              <>
                <strong>Easiest way (recommended):</strong> install {appName} via{" "}
                <strong>Homebrew</strong> so the quarantine attribute is cleared automatically and
                the app opens without a Gatekeeper warning.
              </>
            )}
          </p>

          <CopyCommandRow
            label={isId ? "Install dengan Homebrew:" : "Install with Homebrew:"}
            command={brewInstallCommand}
            accent={accent}
            copyLabel={isId ? "Salin" : "Copy"}
            copiedLabel={isId ? "Tersalin" : "Copied"}
          />

          <CopyCommandRow
            label={isId ? "Update ke versi terbaru:" : "Upgrade to the latest version:"}
            command={brewUpgradeCommand}
            accent={accent}
            copyLabel={isId ? "Salin" : "Copy"}
            copiedLabel={isId ? "Tersalin" : "Copied"}
          />
        </div>

        <p className="text-xs leading-relaxed text-slate-600">
          {isId ? (
            <>
              <strong>Sudah mengunduh file .dmg secara manual?</strong> Karena build macOS{" "}
              {appName} belum di-notarize oleh Apple, pindahkan{" "}
              <code className="rounded-sm bg-slate-200/70 px-1 py-0.5 font-mono text-micro text-slate-800">
                {bundleName}.app
              </code>{" "}
              ke folder <strong>Applications</strong>, lalu jalankan salah satu perintah berikut di{" "}
              <span className="inline-flex items-center gap-1 font-medium text-slate-800">
                <LuTerminal className="inline h-3 w-3" /> Terminal
              </span>
              :
            </>
          ) : (
            <>
              <strong>Already downloaded the .dmg manually?</strong> Because macOS builds of{" "}
              {appName} are not yet Apple-notarized, move{" "}
              <code className="rounded-sm bg-slate-200/70 px-1 py-0.5 font-mono text-micro text-slate-800">
                {bundleName}.app
              </code>{" "}
              to your <strong>Applications</strong> folder, then run one of the commands below in{" "}
              <span className="inline-flex items-center gap-1 font-medium text-slate-800">
                <LuTerminal className="inline h-3 w-3" /> Terminal
              </span>
              :
            </>
          )}
        </p>

        <CopyCommandRow
          label={
            isId
              ? "1. Hapus quarantine (direkomendasikan — tidak perlu buka Settings):"
              : "1. Remove quarantine attribute (recommended — no Settings needed):"
          }
          command={xattrCommand}
          accent={accent}
          copyLabel={isId ? "Salin" : "Copy"}
          copiedLabel={isId ? "Tersalin" : "Copied"}
        />

        <CopyCommandRow
          label={
            isId
              ? "2. Atau buka System Settings → Privacy & Security langsung, lalu klik Open Anyway:"
              : "2. Or open System Settings → Privacy & Security directly, then click Open Anyway:"
          }
          command={settingsCommand}
          accent={accent}
          copyLabel={isId ? "Salin" : "Copy"}
          copiedLabel={isId ? "Tersalin" : "Copied"}
        />
      </div>
    </details>
  );
}
