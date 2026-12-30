import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaDbCompareContent, KODA_DB_COMPARE_FAQS } from "@/components/KodaDbCompareContent";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "DBeaver vs TablePlus vs DataGrip vs Koda DB (2026 Comparison)",
  },
  description:
    "Compare DBeaver, TablePlus, DataGrip, and Koda DB across startup speed, SQL/NoSQL/Vector engine support, offline-first privacy, and pricing.",
  alternates: {
    canonical: "/koda-db/compare",
    languages: {
      en: "/koda-db/compare",
      id: "/id/koda-db/compare",
    },
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    title: "DBeaver vs TablePlus vs DataGrip vs Koda DB (2026 Comparison)",
    description:
      "Side-by-side comparison of DBeaver, TablePlus, DataGrip, and Koda DB (11 SQL, OLAP, NoSQL, Vector & Search engines).",
    url: "/koda-db/compare",
    siteName: "Koda",
    images: [{ url: "/og-koda-db.png", width: 1200, height: 630, alt: "Koda DB Comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DBeaver vs TablePlus vs DataGrip vs Koda DB (2026 Comparison)",
    description:
      "Side-by-side comparison of DBeaver, TablePlus, DataGrip, and Koda DB (11 SQL, OLAP, NoSQL, Vector & Search engines).",
    images: ["/og-koda-db.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Koda", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Koda DB", item: `${SITE_URL}/koda-db` },
        {
          "@type": "ListItem",
          position: 3,
          name: "Database GUI Comparison",
          item: `${SITE_URL}/koda-db/compare`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: KODA_DB_COMPARE_FAQS.en.map((item) => ({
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

export default function KodaDbComparePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <KodaDbCompareContent locale="en" />
      <Footer />
    </div>
  );
}
