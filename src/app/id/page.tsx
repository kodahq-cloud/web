import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaHubContent } from "@/components/KodaHubContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Koda — Suite Tool Developer Ringan & Local-First",
  },
  description:
    "Koda menghadirkan tool desktop native yang cepat dan local-first untuk tim engineering modern: Koda API, Koda DB, dan Koda Term.",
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
    title: "Koda — Suite Tool Developer Ringan & Local-First",
    description:
      "Tool desktop native yang cepat dan local-first: Koda API, Koda DB, dan Koda Term.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Koda — Suite Tool Developer Ringan & Local-First",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda — Suite Tool Developer Ringan & Local-First",
    description:
      "Tool desktop native yang cepat dan local-first: Koda API, Koda DB, dan Koda Term.",
    images: ["/og-koda.png"],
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
  const [latestApi, latestDb] = await Promise.all([
    getLatestRelease("api").catch(() => null),
    getLatestRelease("db").catch(() => null),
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
      />
      <Footer />
    </div>
  );
}
