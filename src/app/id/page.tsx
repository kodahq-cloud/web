import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaHubContent } from "@/components/KodaHubContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Koda API — Alternatif Postman Ringan & Local-First",
  },
  description:
    "Alternatif Postman yang ringan, data tetap di lokal, import koleksimu langsung. Dibangun native dengan Go + Wails, lengkap dengan Koda DB dan Koda Term.",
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
    siteName: "Koda",
    url: "/id",
    title: "Koda API — Alternatif Postman Ringan & Local-First",
    description:
      "Alternatif Postman yang ringan, data tetap di lokal, import koleksimu langsung.",
    images: [
      {
        url: "/og-koda-api.png",
        width: 1200,
        height: 630,
        alt: "Koda API — Alternatif Postman Ringan & Local-First",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda API — Alternatif Postman Ringan & Local-First",
    description:
      "Alternatif Postman yang ringan, data tetap di lokal, import koleksimu langsung.",
    images: ["/og-koda-api.png"],
  },
};

const hubJsonLdId = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Suite Tool Developer Koda",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Koda API",
      url: `${SITE_URL}/id/koda-api`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Koda DB",
      url: `${SITE_URL}/id/koda-db`,
    },
  ],
};

export default async function IndonesianHomePage() {
  const [latestApi, latestDb, latestTerm] = await Promise.all([
    getLatestRelease("api").catch(() => null),
    getLatestRelease("db").catch(() => null),
    getLatestRelease("term").catch(() => null),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLdId).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <KodaHubContent
        latestApiVersion={latestApi?.version ?? null}
        latestDbVersion={latestDb?.version ?? null}
        latestTermVersion={latestTerm?.version ?? null}
      />
      <Footer />
    </div>
  );
}
