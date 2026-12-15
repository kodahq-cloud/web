"use client";

import { Download } from "lucide-react";

interface DownloadButtonProps {
  downloadId: string;
  href: string;
  label: string;
  sublabel?: string;
  primary?: boolean;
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

  return (
    <a
      href={safeHref}
      rel="noopener noreferrer"
      onClick={handleTrack}
      className={
        primary
          ? "group inline-flex w-full items-center justify-between gap-3 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition hover:bg-blue-700"
          : "group inline-flex w-full items-center justify-between gap-3 rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-blue-500 hover:bg-blue-50/70"
      }
    >
      <span className="flex min-w-0 flex-col text-left">
        <span className="truncate">{label}</span>
        {sublabel ? (
          <span
            className={`truncate ${primary ? "text-xs text-blue-100" : "text-xs text-slate-500"}`}
          >
            {sublabel}
          </span>
        ) : null}
      </span>
      <Download
        className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-y-0.5 ${
          primary ? "text-white" : "text-blue-600"
        }`}
      />
    </a>
  );
}
