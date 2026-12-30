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
    absolute: "Perbandingan Termius vs Tabby vs Warp vs Koda Term (2026)",
  },
  description:
    "Bandingkan Termius, Tabby, Warp, dan Koda Term dari sisi arsitektur, profil host SSH, SFTP, port forwarding, dan privasi offline-first.",
  alternates: {
    canonical: "/id/koda-term/compare",
    languages: {
      en: "/koda-term/compare",
      id: "/id/koda-term/compare",
    },
  },
  openGraph: {
    type: "article",
    locale: "id_ID",
    siteName: "Koda",
    title: "Perbandingan Termius vs Tabby vs Warp vs Koda Term (2026)",
    description:
      "Bandingkan Termius, Tabby, Warp, dan Koda Term (terminal native & workspace SSH local-first).",
    url: "/id/koda-term/compare",
    images: [{ url: "/og-koda-term.jpg", width: 1344, height: 756, alt: "Perbandingan Koda Term" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perbandingan Termius vs Tabby vs Warp vs Koda Term (2026)",
    description:
      "Bandingkan Termius, Tabby, Warp, dan Koda Term (terminal native & workspace SSH local-first).",
    images: ["/og-koda-term.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Koda", item: `${SITE_URL}/id` },
        { "@type": "ListItem", position: 2, name: "Koda Term", item: `${SITE_URL}/id/koda-term` },
        {
          "@type": "ListItem",
          position: 3,
          name: "Perbandingan SSH Client",
          item: `${SITE_URL}/id/koda-term/compare`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: KODA_TERM_COMPARE_FAQS.id.map((item) => ({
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

export default function IndonesianKodaTermComparePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <KodaTermCompareContent locale="id" />
      <Footer />
    </div>
  );
}
