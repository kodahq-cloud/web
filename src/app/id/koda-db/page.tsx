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
    absolute: "Koda DB — Client GUI SQL & Multi-Database Ringan untuk Developer",
  },
  description:
    "Client desktop multi-database dan IDE SQL/NoSQL yang ringan dan keyboard-first untuk 11 engine: PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, ClickHouse, MongoDB, Redis, Qdrant, dan Elasticsearch.",
  keywords: [
    "Koda DB",
    "database client Indonesia",
    "SQL IDE",
    "PostgreSQL GUI",
    "MySQL client",
    "ClickHouse client",
    "MongoDB GUI",
    "Redis client",
    "alternatif DBeaver",
    "alternatif TablePlus",
    "Koda",
  ],
  alternates: {
    canonical: "/id/koda-db",
    languages: {
      en: "/koda-db",
      id: "/id/koda-db",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Koda",
    url: "/id/koda-db",
    title: "Koda DB — Database Studio Terpadu untuk Cluster Cloud & Lokal",
    description:
      "Query, inspeksi, dan edit 11 engine SQL, OLAP, NoSQL, Vector, dan Search dalam satu aplikasi desktop native yang ringan.",
    images: [
      {
        url: "/og-koda-db.png",
        width: 1200,
        height: 630,
        alt: "Koda DB — Database Studio Terpadu untuk Cluster Cloud & Lokal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda DB — Database Studio Terpadu untuk Cluster Cloud & Lokal",
    description:
      "Query, inspeksi, dan edit 11 engine SQL, OLAP, NoSQL, Vector, dan Search dalam satu aplikasi desktop native.",
    images: ["/og-koda-db.png"],
  },
};

function buildKodaDbJsonLdId(version?: string | null) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/id/koda-db#software`,
        name: "Koda DB",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "macOS, Windows, Linux",
        url: `${SITE_URL}/id/koda-db`,
        downloadUrl: `${SITE_URL}/id/koda-db#download`,
        image: `${SITE_URL}/og-koda-db.png`,
        ...(version ? { softwareVersion: version } : {}),
        description:
          "Studio desktop multi-database yang ringan dan keyboard-first untuk 11 engine SQL, OLAP, NoSQL, Vector, dan Search.",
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
          { "@type": "ListItem", position: 1, name: "Koda", item: `${SITE_URL}/id` },
          { "@type": "ListItem", position: 2, name: "Koda DB", item: `${SITE_URL}/id/koda-db` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: TRANSLATIONS.id.kodaDb.faqs.map((item) => ({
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

export default async function IndonesianKodaDbPage() {
  const latest = await getLatestRelease("db").catch(() => null);
  const jsonLd = buildKodaDbJsonLdId(latest?.version);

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
