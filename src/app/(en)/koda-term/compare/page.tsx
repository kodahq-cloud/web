import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  KodaTermCompareContent,
  KODA_TERM_COMPARE_FAQS,
} from "@/components/KodaTermCompareContent";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Termius vs Tabby vs Warp vs Koda Term (2026 Comparison)",
  },
  description:
    "Compare Termius, Tabby, Warp, and Koda Term across architecture, SSH host profiles, SFTP, port forwarding, and offline-first privacy.",
  alternates: {
    canonical: "/koda-term/compare",
    languages: {
      en: "/koda-term/compare",
      id: "/id/koda-term/compare",
    },
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    title: "Termius vs Tabby vs Warp vs Koda Term (2026 Comparison)",
    description:
      "Side-by-side comparison of Termius, Tabby, Warp, and Koda Term (local-first native terminal & SSH workspace).",
    url: "/koda-term/compare",
    siteName: "Koda",
    images: [{ url: "/og-koda-term.jpg", width: 1344, height: 756, alt: "Koda Term Comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Termius vs Tabby vs Warp vs Koda Term (2026 Comparison)",
    description:
      "Side-by-side comparison of Termius, Tabby, Warp, and Koda Term (local-first native terminal & SSH workspace).",
    images: ["/og-koda-term.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Koda", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Koda Term", item: `${SITE_URL}/koda-term` },
        {
          "@type": "ListItem",
          position: 3,
          name: "SSH Client Comparison",
          item: `${SITE_URL}/koda-term/compare`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: KODA_TERM_COMPARE_FAQS.en.map((item) => ({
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

export default function KodaTermComparePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <KodaTermCompareContent locale="en" />
      <Footer />
    </div>
  );
}
