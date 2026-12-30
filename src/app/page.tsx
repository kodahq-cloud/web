import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaHubContent } from "@/components/KodaHubContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Koda API — Lightweight, Local-First Postman Alternative",
  },
  description:
    "Koda API is a lightweight, native Postman alternative. Keep your data local and import your Postman collections & cURL directly. Also explore Koda DB and Koda Term.",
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
    siteName: "Koda",
    url: "/",
    title: "Koda API — Lightweight, Local-First Postman Alternative",
    description:
      "Lightweight Postman alternative, data stays local, import your collections directly. Built natively with Go + Wails.",
    images: [
      {
        url: "/og-koda-api.png",
        width: 1200,
        height: 630,
        alt: "Koda API — Lightweight, Local-First Postman Alternative",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda API — Lightweight, Local-First Postman Alternative",
    description:
      "Lightweight Postman alternative, data stays local, import your collections directly. Built natively with Go + Wails.",
    images: ["/og-koda-api.png"],
  },
};

const hubJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Koda Developer Tools Suite",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Koda API",
      url: `${SITE_URL}/koda-api`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Koda DB",
      url: `${SITE_URL}/koda-db`,
    },
  ],
};

export default async function HomePage() {
  const [latestApi, latestDb, latestTerm] = await Promise.all([
    getLatestRelease("api").catch(() => null),
    getLatestRelease("db").catch(() => null),
    getLatestRelease("term").catch(() => null),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLd).replace(/</g, "\\u003c") }}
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
