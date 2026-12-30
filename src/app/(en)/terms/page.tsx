import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TermsContent } from "@/components/TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service — Koda API, Koda DB & Koda Term",
  description:
    "Terms of Service and license terms for Koda API, Koda DB, Koda Term, and services at kodahq.cloud.",
  alternates: {
    canonical: "/terms",
    languages: {
      en: "/terms",
      id: "/id/terms",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Koda",
    url: "/terms",
    title: "Terms of Service — Koda API, Koda DB & Koda Term | Koda",
    description:
      "Terms of Service and license terms for Koda API, Koda DB, and Koda Term.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Koda Terms of Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service — Koda API, Koda DB & Koda Term | Koda",
    description:
      "Terms of Service and license terms for Koda API, Koda DB, and Koda Term.",
    images: ["/og-koda.png"],
  },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <TermsContent />
      <Footer />
    </div>
  );
}
