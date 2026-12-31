import { FaApple, FaWindows } from "react-icons/fa6";
import { LuTerminal } from "react-icons/lu";
import type { ReleasePlatform } from "@/lib/releases";

export function PlatformOsLogo({
  platform,
  className = "h-3.5 w-3.5",
}: {
  platform: ReleasePlatform;
  className?: string;
}) {
  if (platform === "macos") {
    return <FaApple aria-hidden="true" className={className} />;
  }
  if (platform === "windows") {
    return <FaWindows aria-hidden="true" className={className} />;
  }
  return <LuTerminal aria-hidden="true" className={className} />;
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
