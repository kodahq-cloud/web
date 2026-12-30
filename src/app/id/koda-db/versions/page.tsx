import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VersionsContent } from "@/components/VersionsContent";
import { ReleasePlatform, getPaginatedReleases } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Semua Rilis & Unduh Versi | Koda DB",
  description:
    "Unduh installer desktop Koda DB dan arsip rilis untuk macOS, Windows, dan Linux.",
  alternates: {
    canonical: "/id/koda-db/versions",
    languages: {
      en: "/koda-db/versions",
      id: "/id/koda-db/versions",
    },
  },
  openGraph: {
    locale: "id_ID",
    siteName: "Koda",
    title: "Semua Rilis & Unduh Versi | Koda DB",
    description:
      "Unduh installer desktop Koda DB dan arsip rilis untuk macOS, Windows, dan Linux.",
    url: "/id/koda-db/versions",
    images: [{ url: "/og-koda-db.png", width: 1200, height: 630, alt: "Koda DB — Semua Rilis & Unduh Versi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Semua Rilis & Unduh Versi | Koda DB",
    description:
      "Unduh installer desktop Koda DB dan arsip rilis untuk macOS, Windows, dan Linux.",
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

export default async function IndonesianKodaDbVersionsPage({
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
