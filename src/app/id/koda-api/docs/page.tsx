import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DocsContent } from "@/components/DocsContent";

export const metadata: Metadata = {
  title: "Dokumentasi & Panduan Cepat",
  description:
    "Instal Koda API di macOS, Windows, atau Linux, impor koleksi Postman dan perintah cURL, jalankan local mock server, dan atur sinkronisasi terenkripsi.",
  alternates: {
    canonical: "/id/koda-api/docs",
    languages: {
      en: "/koda-api/docs",
      id: "/id/koda-api/docs",
    },
    types: {
      "text/markdown": "/docs.md",
    },
  },
  openGraph: {
    locale: "id_ID",
    siteName: "Koda",
    title: "Dokumentasi & Panduan Cepat | Koda API",
    description:
      "Instal Koda API di macOS, Windows, atau Linux, impor koleksi Postman dan cURL, serta jalankan local mock server.",
    url: "/id/koda-api/docs",
    images: [{ url: "/og-koda-api.png", width: 1200, height: 630, alt: "Koda API — Dokumentasi & Panduan Cepat" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dokumentasi & Panduan Cepat | Koda API",
    description:
      "Instal Koda API di macOS, Windows, atau Linux, impor koleksi Postman dan cURL, serta jalankan local mock server.",
    images: ["/og-koda-api.png"],
  },
};

export default function IndonesianKodaApiDocsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />
      <DocsContent />
      <Footer />
    </div>
  );
}
