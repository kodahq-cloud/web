import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VersionsContent } from "@/components/VersionsContent";
import { ReleasePlatform, getPaginatedReleases } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Semua Rilis & Unduh Versi | Koda Term",
  description:
    "Unduh installer desktop Koda Term dan arsip rilis untuk macOS, Windows, dan Linux.",
  alternates: {
    canonical: "/id/koda-term/versions",
    languages: {
      en: "/koda-term/versions",
      id: "/id/koda-term/versions",
    },
  },
  openGraph: {
    locale: "id_ID",
    siteName: "Koda",
    title: "Semua Rilis & Unduh Versi | Koda Term",
    description:
      "Unduh installer desktop Koda Term dan arsip rilis untuk macOS, Windows, dan Linux.",
    url: "/id/koda-term/versions",
    images: [{ url: "/koda-term-logo.png", width: 512, height: 512, alt: "Koda Term — Semua Rilis & Unduh Versi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Semua Rilis & Unduh Versi | Koda Term",
    description:
      "Unduh installer desktop Koda Term dan arsip rilis untuk macOS, Windows, dan Linux.",
    images: ["/koda-term-logo.png"],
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

export default async function IndonesianKodaTermVersionsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; platform?: string }>;
}) {
  const resolvedParams = await searchParams;
  const parsedPage = Number.parseInt(resolvedParams.page ?? "1", 10);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const platform = parsePlatform(resolvedParams.platform);

  const data = await getPaginatedReleases(currentPage, PAGE_SIZE, platform, "term");

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />
      <VersionsContent data={data} platform={platform} product="term" />
      <Footer />
    </div>
  );
}
