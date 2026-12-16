import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaHubContent } from "@/components/KodaHubContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Koda — Lightweight, Local-First Developer Tools Suite",
  description:
    "Koda builds fast, local-first native desktop tools for modern engineering teams: Koda API, Koda DB, and Koda Term (on going).",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      id: "/id",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Koda — Lightweight, Local-First Developer Tools Suite",
    description:
      "Fast, local-first native desktop tools: Koda API, Koda DB, and Koda Term (on going).",
  },
};

export default async function HomePage() {
  const [latestApi, latestDb] = await Promise.all([
    getLatestRelease("api").catch(() => null),
    getLatestRelease("db").catch(() => null),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <KodaHubContent
        latestApiVersion={latestApi?.version ?? null}
        latestDbVersion={latestDb?.version ?? null}
      />
      <Footer />
    </div>
  );
}
