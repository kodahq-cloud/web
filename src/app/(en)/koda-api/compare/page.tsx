import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CompareContent, COMPARE_FAQS } from "@/components/CompareContent";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Postman vs Insomnia vs Bruno vs Hoppscotch vs Koda API (2026 Comparison)",
  },
  description:
    "Side-by-side comparison of Postman, Insomnia, Bruno, Hoppscotch, and Koda API across RAM usage, offline-first privacy, mock servers, protocols, and team sync.",
  alternates: {
    canonical: "/koda-api/compare",
    languages: {
      en: "/koda-api/compare",
      id: "/id/koda-api/compare",
    },
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    title: "Postman vs Insomnia vs Bruno vs Hoppscotch vs Koda API (2026 Comparison)",
    description:
      "Compare Postman, Insomnia, Bruno, Hoppscotch, and Koda API (< 20 MB idle RAM, offline-first, built-in local mock server).",
    url: "/koda-api/compare",
    siteName: "Koda",
    images: [{ url: "/og-koda-api.png", width: 1200, height: 630, alt: "Koda API Comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Postman vs Insomnia vs Bruno vs Hoppscotch vs Koda API (2026 Comparison)",
    description:
      "Compare Postman, Insomnia, Bruno, Hoppscotch, and Koda API (< 20 MB idle RAM, offline-first, built-in local mock server).",
    images: ["/og-koda-api.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Koda", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Koda API", item: `${SITE_URL}/koda-api` },
        {
          "@type": "ListItem",
          position: 3,
          name: "API Client Comparison",
          item: `${SITE_URL}/koda-api/compare`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: COMPARE_FAQS.en.map((item) => ({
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

export default function KodaApiComparePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <CompareContent locale="en" />
      <Footer />
    </div>
  );
}
