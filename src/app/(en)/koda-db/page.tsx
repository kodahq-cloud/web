import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaDbContent } from "@/components/KodaDbContent";
import { TRANSLATIONS } from "@/lib/i18n";
import { getLatestRelease } from "@/lib/releases";

export const revalidate = 3600;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Koda DB — Lightweight SQL & Database GUI Client for Developers",
  },
  description:
    "Lightweight, keyboard-first multi-database desktop client and SQL/NoSQL IDE supporting 11 engines: PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, ClickHouse, MongoDB, Redis, Qdrant, and Elasticsearch.",
  keywords: [
    "Koda DB",
    "multi-database studio",
    "SQL client",
    "PostgreSQL GUI",
    "MySQL client",
    "ClickHouse client",
    "MongoDB GUI",
    "Redis client",
    "Qdrant client",
    "Elasticsearch client",
    "DBeaver alternative",
    "TablePlus alternative",
    "Koda",
  ],
  alternates: {
    canonical: "/koda-db",
    languages: {
      en: "/koda-db",
      id: "/id/koda-db",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Koda",
    url: "/koda-db",
    title: "Koda DB — Unified Multi-Database Studio for Cloud & Local Clusters",
    description:
      "Query, inspect, and edit 11 SQL, OLAP, NoSQL, Vector, and Search engines in one lightweight native desktop app.",
    images: [
      {
        url: "/og-koda-db.png",
        width: 1200,
        height: 630,
        alt: "Koda DB — Unified Multi-Database Studio for Cloud & Local Clusters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda DB — Unified Multi-Database Studio for Cloud & Local Clusters",
    description:
      "Query, inspect, and edit 11 SQL, OLAP, NoSQL, Vector, and Search engines in one lightweight native desktop app.",
    images: ["/og-koda-db.png"],
  },
};

function buildKodaDbJsonLd(version?: string | null) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/koda-db#software`,
        name: "Koda DB",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "macOS, Windows, Linux",
        url: `${SITE_URL}/koda-db`,
        downloadUrl: `${SITE_URL}/koda-db#download`,
        image: `${SITE_URL}/og-koda-db.png`,
        ...(version ? { softwareVersion: version } : {}),
        description:
          "Lightweight, keyboard-first multi-database desktop studio supporting 11 SQL, OLAP, NoSQL, Vector, and Search engines.",
        featureList: [
          "11 database engines: PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, ClickHouse, MongoDB, Redis, Qdrant, Elasticsearch",
          "Keyboard-first SQL/NoSQL editor and inline data grid",
          "Schema diff and visual ER inspection",
          "100% local-first encrypted connection profiles",
          "Native desktop performance for macOS, Windows, and Linux",
        ],
        offers: [
          {
            "@type": "Offer",
            name: "Free (Local-First)",
            price: "0",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Pro (Monthly)",
            price: "30000",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Pro (Yearly)",
            price: "300000",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Enterprise (per seat / month, min 10 seats)",
            price: "300000",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
        ],
        brand: {
          "@id": `${SITE_URL}/#organization`,
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Koda", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Koda DB", item: `${SITE_URL}/koda-db` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: TRANSLATIONS.en.kodaDb.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export default async function KodaDbPage() {
  const latest = await getLatestRelease("db").catch(() => null);
  const jsonLd = buildKodaDbJsonLd(latest?.version);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <KodaDbContent latest={latest} />
      <Footer />
    </div>
  );
}
