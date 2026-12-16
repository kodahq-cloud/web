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
    title: "Perbandingan Global API Client | Koda API",
    description:
      "Bandingkan Koda API (RAM idle < 20 MB, 100% local-first offline, mock server bawaan) dengan API client berbasis browser dan cloud-first.",
    url: "/id/koda-api/compare",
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
