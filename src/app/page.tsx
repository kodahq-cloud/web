import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaHubContent } from "@/components/KodaHubContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Koda — Lightweight, Local-First Developer Tools Suite",
  },
  description:
    "Koda builds fast, local-first native desktop tools for modern engineering teams: Koda API, Koda DB, and Koda Term.",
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
    title: "Koda — Lightweight, Local-First Developer Tools Suite",
    description:
      "Fast, local-first native desktop tools: Koda API, Koda DB, and Koda Term.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Koda — Lightweight, Local-First Developer Tools Suite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda — Lightweight, Local-First Developer Tools Suite",
    description:
      "Fast, local-first native desktop tools: Koda API, Koda DB, and Koda Term.",
    images: ["/og-koda.png"],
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
  const [latestApi, latestDb] = await Promise.all([
    getLatestRelease("api").catch(() => null),
    getLatestRelease("db").catch(() => null),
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
      />
      <Footer />
    </div>
  );
}
