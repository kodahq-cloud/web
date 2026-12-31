"use client";

import type { ReactNode } from "react";
import { LuDownload } from "react-icons/lu";

interface DownloadButtonProps {
  downloadId: string;
  href: string;
  label: string;
  sublabel?: string;
  primary?: boolean;
  compact?: boolean;
  icon?: ReactNode;
  title?: string;
}

function getSafeDownloadHref(rawHref: string): string {
  try {
    const parsed = new URL(rawHref);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.toString()
      : "#";
  } catch {
    return "#";
  }
}

export function DownloadButton({
  downloadId,
  href,
  label,
  sublabel,
  primary = false,
  compact = false,
  icon,
  title,
}: DownloadButtonProps) {
  const safeHref = getSafeDownloadHref(href);
  const handleTrack = () => {
    try {
      const trackUrl = `/api/v1/platform/releases/download/${encodeURIComponent(downloadId)}/track`;

      if (typeof navigator !== "undefined" && navigator.sendBeacon) {
        navigator.sendBeacon(trackUrl);
      } else {
        void fetch(trackUrl, {
          method: "POST",
          keepalive: true,
        });
      }
    } catch {
      // Ignore analytics tracking errors
    }
  };

  if (compact) {
    return (
      <a
        href={safeHref}
        rel="noopener noreferrer"
        onClick={handleTrack}
        title={title ?? (sublabel ? `${label} — ${sublabel}` : label)}
        aria-label={title ?? (sublabel ? `${label} (${sublabel})` : label)}
        className={
          primary
            ? "group inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white shadow-xs shadow-blue-600/20 transition hover:bg-blue-700"
            : "group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition hover:border-blue-400 hover:bg-blue-50/60"
        }
      >
        {icon ? <span className="shrink-0">{icon}</span> : null}
        <span className="whitespace-nowrap">{label}</span>
        {sublabel ? (
          <span className={primary ? "whitespace-nowrap text-micro text-blue-100" : "whitespace-nowrap text-micro text-slate-400"}>
            {sublabel}
          </span>
        ) : null}
        <LuDownload
          className={`h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-y-0.5 ${
            primary ? "text-white" : "text-slate-400 group-hover:text-primary"
          }`}
        />
      </a>
    );
  }

  return (
    <a
      href={safeHref}
      rel="noopener noreferrer"
      onClick={handleTrack}
      title={title}
      className={
        primary
          ? "group inline-flex w-full items-center justify-between gap-3 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-xs shadow-blue-600/25 transition hover:bg-blue-700"
          : "group inline-flex w-full items-center justify-between gap-3 rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-blue-500 hover:bg-blue-50/70"
      }
    >
      <span className="flex min-w-0 items-center gap-2.5 text-left">
        {icon ? <span className="shrink-0">{icon}</span> : null}
        <span className="flex min-w-0 flex-col">
          <span className="truncate">{label}</span>
          {sublabel ? (
            <span
              className={`truncate ${primary ? "text-xs text-blue-100" : "text-xs text-slate-500"}`}
            >
              {sublabel}
            </span>
          ) : null}
        </span>
      </span>
      <LuDownload
        className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-y-0.5 ${
          primary ? "text-white" : "text-primary"
        }`}
      />
    </a>
  );
}
