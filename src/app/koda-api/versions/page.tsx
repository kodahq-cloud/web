import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VersionsContent } from "@/components/VersionsContent";
import { ReleasePlatform, getPaginatedReleases } from "@/lib/releases";

export const metadata: Metadata = {
  title: "All Releases & Download Versions",
  description:
    "Download Koda API desktop installers and release archives for macOS, Windows, and Linux.",
  alternates: {
    canonical: "/koda-api/versions",
    languages: {
      en: "/koda-api/versions",
      id: "/id/koda-api/versions",
    },
  },
  openGraph: {
    title: "All Releases & Download Versions | Koda API",
    description:
      "Download Koda API desktop installers and release archives for macOS, Windows, and Linux.",
    url: "/koda-api/versions",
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

export default async function KodaApiVersionsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; platform?: string }>;
}) {
  const resolvedParams = await searchParams;
  const parsedPage = Number.parseInt(resolvedParams.page ?? "1", 10);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const platform = parsePlatform(resolvedParams.platform);

  const data = await getPaginatedReleases(currentPage, PAGE_SIZE, platform);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />
      <VersionsContent data={data} platform={platform} />
      <Footer />
    </div>
  );
}
