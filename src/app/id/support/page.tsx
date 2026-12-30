import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SupportContent } from "@/components/SupportContent";

export const metadata: Metadata = {
  title: "Bantuan — Koda API, Koda DB & Koda Term",
  description:
    "Dapatkan bantuan teknis, laporkan bug, tanyakan soal billing atau paket Enterprise, dan temukan dokumentasi untuk Koda API, Koda DB, dan Koda Term.",
  alternates: {
    canonical: "/id/support",
    languages: {
      en: "/support",
      id: "/id/support",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Koda",
    url: "/id/support",
    title: "Bantuan — Koda API, Koda DB & Koda Term | Koda",
    description:
      "Dapatkan bantuan teknis, laporkan bug, tanyakan soal billing atau paket Enterprise, dan temukan dokumentasi untuk Koda.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Bantuan Koda — Koda API, Koda DB & Koda Term",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bantuan — Koda API, Koda DB & Koda Term | Koda",
    description:
      "Dapatkan bantuan teknis, laporkan bug, tanyakan soal billing atau paket Enterprise, dan temukan dokumentasi untuk Koda.",
    images: ["/og-koda.png"],
  },
};

export default function IndonesianSupportPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <SupportContent />
      <Footer />
    </div>
  );
}
