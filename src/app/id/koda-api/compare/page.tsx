import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CompareContent } from "@/components/CompareContent";

export const metadata: Metadata = {
  title: "Perbandingan Global API Client",
  description:
    "Bandingkan Koda API (RAM idle < 20 MB, 100% local-first offline, mock server bawaan) dengan API client berbasis browser dan cloud-first.",
  alternates: {
    canonical: "/id/koda-api/compare",
    languages: {
      en: "/koda-api/compare",
      id: "/id/koda-api/compare",
    },
  },
  openGraph: {
    locale: "id_ID",
    siteName: "Koda",
    title: "Perbandingan Global API Client | Koda API",
    description:
      "Bandingkan Koda API (RAM idle < 20 MB, 100% local-first offline, mock server bawaan) dengan API client berbasis browser dan cloud-first.",
    url: "/id/koda-api/compare",
    images: [{ url: "/og-koda-api.png", width: 1200, height: 630, alt: "Koda API — Perbandingan Global" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perbandingan Global API Client | Koda API",
    description:
      "Bandingkan Koda API (RAM idle < 20 MB, 100% local-first offline, mock server bawaan) dengan API client berbasis browser dan cloud-first.",
    images: ["/og-koda-api.png"],
  },
};

export default function IndonesianKodaApiComparePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />
      <CompareContent />
      <Footer />
    </div>
  );
}
