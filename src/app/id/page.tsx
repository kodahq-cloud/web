import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaHubContent } from "@/components/KodaHubContent";
import { getLatestRelease } from "@/lib/releases";

export const revalidate = 3600;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "KodaHQ — Tool Developer Desktop Ringan & Offline-First (API, DB, SSH)",
  },
  description:
    "Koda membangun tool developer desktop native yang ringan dan local-first: Koda API (alternatif Postman), Koda DB (GUI SQL/NoSQL 11 engine), dan Koda Term (SSH & SFTP).",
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
    title: "KodaHQ — Tool Developer Desktop Ringan & Offline-First (API, DB, SSH)",
    description:
      "Tool developer desktop native yang ringan dan local-first untuk tim engineering: Koda API, Koda DB, dan Koda Term.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "KodaHQ — Tool Developer Desktop Ringan & Offline-First (API, DB, SSH)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KodaHQ — Tool Developer Desktop Ringan & Offline-First (API, DB, SSH)",
    description:
      "Tool developer desktop native yang ringan dan local-first untuk tim engineering: Koda API, Koda DB, dan Koda Term.",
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
    {
      "@type": "ListItem",
      position: 3,
      name: "Koda Term",
      url: `${SITE_URL}/id/koda-term`,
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
