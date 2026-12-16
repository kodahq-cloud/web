import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaHubContent } from "@/components/KodaHubContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Koda — Suite Tool Developer Ringan & Local-First",
  description:
    "Koda menghadirkan tool desktop native yang cepat dan local-first untuk tim engineering modern: Koda API, Koda DB, dan Koda Term (on going).",
  alternates: {
    canonical: "/id",
    languages: {
      en: "/",
      id: "/id",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/id",
    title: "Koda — Suite Tool Developer Ringan & Local-First",
    description:
      "Tool desktop native yang cepat dan local-first: Koda API, Koda DB, dan Koda Term (on going).",
  },
};

export default async function IndonesianHomePage() {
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
