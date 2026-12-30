import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaDbCompareContent, KODA_DB_COMPARE_FAQS } from "@/components/KodaDbCompareContent";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Perbandingan DBeaver vs TablePlus vs DataGrip vs Koda DB (2026)",
  },
  description:
    "Bandingkan DBeaver, TablePlus, DataGrip, dan Koda DB dari sisi kecepatan, dukungan 11 engine SQL/NoSQL/Vector, privasi offline-first, dan harga.",
  alternates: {
    canonical: "/id/koda-db/compare",
    languages: {
      en: "/koda-db/compare",
      id: "/id/koda-db/compare",
    },
  },
  openGraph: {
    type: "article",
    locale: "id_ID",
    siteName: "Koda",
    title: "Perbandingan DBeaver vs TablePlus vs DataGrip vs Koda DB (2026)",
    description:
      "Bandingkan DBeaver, TablePlus, DataGrip, dan Koda DB (11 engine SQL, OLAP, NoSQL, Vector & Search).",
    url: "/id/koda-db/compare",
    images: [{ url: "/og-koda-db.png", width: 1200, height: 630, alt: "Perbandingan Koda DB" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perbandingan DBeaver vs TablePlus vs DataGrip vs Koda DB (2026)",
    description:
      "Bandingkan DBeaver, TablePlus, DataGrip, dan Koda DB (11 engine SQL, OLAP, NoSQL, Vector & Search).",
    images: ["/og-koda-db.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Koda", item: `${SITE_URL}/id` },
        { "@type": "ListItem", position: 2, name: "Koda DB", item: `${SITE_URL}/id/koda-db` },
        {
          "@type": "ListItem",
          position: 3,
          name: "Perbandingan Database GUI",
          item: `${SITE_URL}/id/koda-db/compare`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: KODA_DB_COMPARE_FAQS.id.map((item) => ({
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

export default function IndonesianKodaDbComparePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <KodaDbCompareContent locale="id" />
      <Footer />
    </div>
  );
}
