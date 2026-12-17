import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CompareContent } from "@/components/CompareContent";

export const metadata: Metadata = {
  title: "Global API Client Comparison",
  description:
    "Compare Koda API (< 20 MB idle RAM, local-first offline, built-in mock server) against traditional browser-wrapped and cloud-first API clients.",
  alternates: {
    canonical: "/koda-api/compare",
    languages: {
      en: "/koda-api/compare",
      id: "/id/koda-api/compare",
    },
  },
  openGraph: {
    title: "Global API Client Comparison | Koda API",
    description:
      "Compare Koda API (< 20 MB idle RAM, local-first offline, built-in mock server) against traditional browser-wrapped and cloud-first API clients.",
    url: "/koda-api/compare",
    siteName: "Koda",
    images: [{ url: "/og-koda-api.png", width: 1200, height: 630, alt: "Koda API — Global Comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Global API Client Comparison | Koda API",
    description:
      "Compare Koda API (< 20 MB idle RAM, local-first offline, built-in mock server) against traditional browser-wrapped and cloud-first API clients.",
    images: ["/og-koda-api.png"],
  },
};

export default function KodaApiComparePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />
      <CompareContent />
      <Footer />
    </div>
  );
}
