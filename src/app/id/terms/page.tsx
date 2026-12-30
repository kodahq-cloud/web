import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TermsContent } from "@/components/TermsContent";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan — Koda API, Koda DB & Koda Term",
  description:
    "Syarat & Ketentuan serta lisensi penggunaan untuk Koda API, Koda DB, Koda Term, dan layanan di kodahq.cloud.",
  alternates: {
    canonical: "/id/terms",
    languages: {
      en: "/terms",
      id: "/id/terms",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Koda",
    url: "/id/terms",
    title: "Syarat & Ketentuan — Koda API, Koda DB & Koda Term | Koda",
    description:
      "Syarat & Ketentuan serta lisensi penggunaan untuk Koda API, Koda DB, dan Koda Term.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Syarat & Ketentuan Koda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syarat & Ketentuan — Koda API, Koda DB & Koda Term | Koda",
    description:
      "Syarat & Ketentuan serta lisensi penggunaan untuk Koda API, Koda DB, dan Koda Term.",
    images: ["/og-koda.png"],
  },
};

export default function IndonesianTermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <TermsContent />
      <Footer />
    </div>
  );
}
