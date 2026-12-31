"use client";

import { useEffect, useState } from "react";
import { LuCheck, LuChevronDown, LuCopy, LuShieldCheck } from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";

type Accent = "blue" | "emerald" | "sky";

const GPG_KEY_URL = "https://download.kodahq.cloud/public/koda-release-key.asc";
const GPG_FINGERPRINT = "1DD8847E9A01A974D977F18AB55D880E7AC6BD9D";
const GPG_FINGERPRINT_DISPLAY = "1DD8 847E 9A01 A974 D977 F18A B55D 880E 7AC6 BD9D";

interface LinuxVerifyHelpProps {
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

export function LinuxVerifyHelp({
  accent = "blue",
  defaultOpen = false,
}: LinuxVerifyHelpProps) {
  const { locale } = useLanguage();
  const isId = locale === "id";
  const [isOpen, setIsOpen] = useState(defaultOpen);

  useEffect(() => {
    if (defaultOpen) {
      setIsOpen(true);
    }
  }, [defaultOpen]);

  const importKeyCmd = `curl -fsSL ${GPG_KEY_URL} | gpg --import`;
  const importKeyserverCmd = `gpg --keyserver hkps://keys.openpgp.org --recv-keys ${GPG_FINGERPRINT}`;
  const verifySigCmd = "gpg --verify <file>.deb.asc <file>.deb";
  const verifyChecksumCmd =
    "gpg --verify checksums.txt.asc checksums.txt && sha256sum -c --ignore-missing checksums.txt";

  const containerClass =
    accent === "emerald"
      ? "border-emerald-200 bg-emerald-50/40"
      : accent === "sky"
        ? "border-sky-200 bg-sky-50/40"
        : "border-blue-200 bg-blue-50/40";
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
  const linkClass =
    accent === "emerald"
      ? "text-emerald-700 hover:text-emerald-800"
      : accent === "sky"
        ? "text-sky-700 hover:text-sky-800"
        : "text-blue-700 hover:text-blue-800";

  return (
    <details
      open={isOpen}
      onToggle={(e) => setIsOpen(e.currentTarget.open)}
      className={`group mt-3 rounded-xl border ${containerClass} text-left transition`}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-xs font-semibold text-slate-900 sm:text-sm [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-2xs font-bold uppercase tracking-wide shadow-xs ${badgeClass}`}
          >
            {isId ? "Khusus Linux" : "Linux"}
          </span>
          <LuShieldCheck className={`h-4 w-4 shrink-0 ${iconClass}`} />
          <span>
            {isId
              ? "Verifikasi signature GPG untuk paket .deb / .rpm"
              : "Verify GPG signature for .deb / .rpm packages"}
          </span>
        </span>
        <LuChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
      </summary>

      <div className={`space-y-4 border-t ${dividerClass} px-4 py-4`}>
        <div className="space-y-2 text-xs leading-relaxed text-slate-600">
          <p>
            {isId ? (
              <>
                Setiap paket Linux dan{" "}
                <code className="rounded-sm bg-slate-200/70 px-1 py-0.5 font-mono text-micro">
                  checksums.txt
                </code>{" "}
                ditandatangani dengan GPG. Download public key di{" "}
                <a
                  href={GPG_KEY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-medium underline ${linkClass}`}
                >
                  koda-release-key.asc
                </a>
                .
              </>
            ) : (
              <>
                Every Linux package and{" "}
                <code className="rounded-sm bg-slate-200/70 px-1 py-0.5 font-mono text-micro">
                  checksums.txt
                </code>{" "}
                is GPG-signed. Download the public key from{" "}
                <a
                  href={GPG_KEY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-medium underline ${linkClass}`}
                >
                  koda-release-key.asc
                </a>
                .
              </>
            )}
          </p>
          <p className="text-micro text-slate-500">
            Fingerprint:{" "}
            <code className="rounded-sm bg-slate-200/70 px-1.5 py-0.5 font-mono text-micro text-slate-800">
              {GPG_FINGERPRINT_DISPLAY}
            </code>
          </p>
        </div>

        <CopyCommandRow
          label={isId ? "1. Import public key Koda:" : "1. Import Koda public key:"}
          command={importKeyCmd}
          accent={accent}
          copyLabel={isId ? "Salin" : "Copy"}
          copiedLabel={isId ? "Tersalin" : "Copied"}
        />

        <CopyCommandRow
          label={
            isId
              ? "Atau import via keyserver (keys.openpgp.org):"
              : "Or import from keyserver (keys.openpgp.org):"
          }
          command={importKeyserverCmd}
          accent={accent}
          copyLabel={isId ? "Salin" : "Copy"}
          copiedLabel={isId ? "Tersalin" : "Copied"}
        />

        <CopyCommandRow
          label={
            isId
              ? "2. Verifikasi signature file installer (.deb / .rpm):"
              : "2. Verify installer signature (.deb / .rpm):"
          }
          command={verifySigCmd}
          accent={accent}
          copyLabel={isId ? "Salin" : "Copy"}
          copiedLabel={isId ? "Tersalin" : "Copied"}
        />

        <CopyCommandRow
          label={
            isId
              ? "3. Atau verifikasi seluruh rilis via checksums.txt:"
              : "3. Or verify the entire release via checksums.txt:"
          }
          command={verifyChecksumCmd}
          accent={accent}
          copyLabel={isId ? "Salin" : "Copy"}
          copiedLabel={isId ? "Tersalin" : "Copied"}
        />
      </div>
    </details>
  );
}
