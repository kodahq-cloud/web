import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CompareContent, COMPARE_FAQS } from "@/components/CompareContent";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Perbandingan Postman vs Insomnia vs Bruno vs Hoppscotch vs Koda API (2026)",
  },
  description:
    "Bandingkan Postman, Insomnia, Bruno, Hoppscotch, dan Koda API dari sisi konsumsi RAM, mode offline-first, mock server lokal, protokol, dan sync tim.",
  alternates: {
    canonical: "/id/koda-api/compare",
    languages: {
      en: "/koda-api/compare",
      id: "/id/koda-api/compare",
    },
  },
  openGraph: {
    type: "article",
    locale: "id_ID",
    siteName: "Koda",
    title: "Perbandingan Postman vs Insomnia vs Bruno vs Hoppscotch vs Koda API (2026)",
    description:
      "Bandingkan Postman, Insomnia, Bruno, Hoppscotch, dan Koda API (RAM idle < 20 MB, offline-first, mock server lokal bawaan).",
    url: "/id/koda-api/compare",
    images: [{ url: "/og-koda-api.png", width: 1200, height: 630, alt: "Perbandingan Koda API" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perbandingan Postman vs Insomnia vs Bruno vs Hoppscotch vs Koda API (2026)",
    description:
      "Bandingkan Postman, Insomnia, Bruno, Hoppscotch, dan Koda API (RAM idle < 20 MB, offline-first, mock server lokal bawaan).",
    images: ["/og-koda-api.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Koda", item: `${SITE_URL}/id` },
        { "@type": "ListItem", position: 2, name: "Koda API", item: `${SITE_URL}/id/koda-api` },
        {
          "@type": "ListItem",
          position: 3,
          name: "Perbandingan API Client",
          item: `${SITE_URL}/id/koda-api/compare`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: COMPARE_FAQS.id.map((item) => ({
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

export default function IndonesianKodaApiComparePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <CompareContent locale="id" />
      <Footer />
    </div>
  );
}
