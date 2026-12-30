import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VersionsContent } from "@/components/VersionsContent";
import { ReleasePlatform, getPaginatedReleases } from "@/lib/releases";

export const metadata: Metadata = {
  title: "All Releases & Download Versions | Koda DB",
  description:
    "Download Koda DB desktop installers and release archives for macOS, Windows, and Linux.",
  alternates: {
    canonical: "/koda-db/versions",
    languages: {
      en: "/koda-db/versions",
      id: "/id/koda-db/versions",
    },
  },
  openGraph: {
    title: "All Releases & Download Versions | Koda DB",
    description:
      "Download Koda DB desktop installers and release archives for macOS, Windows, and Linux.",
    url: "/koda-db/versions",
    siteName: "Koda",
    images: [{ url: "/og-koda-db.png", width: 1200, height: 630, alt: "Koda DB — All Releases & Download Versions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "All Releases & Download Versions | Koda DB",
    description:
      "Download Koda DB desktop installers and release archives for macOS, Windows, and Linux.",
    images: ["/og-koda-db.png"],
  },
};

export const dynamic = "force-dynamic";

const PAGE_SIZE = 10;

function parsePlatform(raw?: string): ReleasePlatform | undefined {
  if (raw === "macos" || raw === "windows" || raw === "linux") {
    return raw;
  }
  return undefined;
}

export default async function KodaDbVersionsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; platform?: string }>;
}) {
  const resolvedParams = await searchParams;
  const parsedPage = Number.parseInt(resolvedParams.page ?? "1", 10);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const platform = parsePlatform(resolvedParams.platform);

  const data = await getPaginatedReleases(currentPage, PAGE_SIZE, platform, "db");

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />
      <VersionsContent data={data} platform={platform} product="db" />
      <Footer />
    </div>
  );
}
