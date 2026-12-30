import type { ReleasePlatform } from "@/lib/releases";

export function PlatformOsLogo({
  platform,
  className = "h-3.5 w-3.5",
}: {
  platform: ReleasePlatform;
  className?: string;
}) {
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
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

export function formatCompactDownloadLabel(
  platform: ReleasePlatform,
  packageType: string,
  arch: string
): string {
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
