import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CompareContent } from "@/components/CompareContent";

export const metadata: Metadata = {
  title: "Global API Client Comparison",
  description:
    "Compare Koda API (< 20 MB idle RAM, local-first offline, built-in mock server) against traditional browser-wrapped and cloud-first API clients.",
  alternates: {
    canonical: "/compare",
    languages: {
      en: "/compare",
      id: "/id/compare",
    },
  },
  openGraph: {
    title: "Global API Client Comparison | Koda API",
    description:
      "Compare Koda API (< 20 MB idle RAM, local-first offline, built-in mock server) against traditional browser-wrapped and cloud-first API clients.",
    url: "/compare",
  },
};

export default function ComparePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />
      <CompareContent />
      <Footer />
    </div>
  );
}
