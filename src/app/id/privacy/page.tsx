import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrivacyContent } from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "Kebijakan Privasi — Koda",
  description:
    "Pelajari bagaimana Koda menjaga privasi Anda. Aplikasi desktop kami (Koda API, Koda DB, Koda Term) bersifat local-first secara default, dengan analitik web minimal dan tanpa penjualan data.",
  alternates: {
    canonical: "/id/privacy",
    languages: {
      en: "/privacy",
      id: "/id/privacy",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Koda",
    url: "/id/privacy",
    title: "Kebijakan Privasi — Koda",
    description:
      "Pelajari bagaimana Koda menjaga privasi Anda di Koda API, Koda DB, Koda Term, dan kodahq.cloud.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Kebijakan Privasi Koda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kebijakan Privasi — Koda",
    description:
      "Pelajari bagaimana Koda menjaga privasi Anda di Koda API, Koda DB, Koda Term, dan kodahq.cloud.",
    images: ["/og-koda.png"],
  },
};

export default function IndonesianPrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <PrivacyContent />
      <Footer />
    </div>
  );
}
