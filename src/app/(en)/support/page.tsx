import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SupportContent } from "@/components/SupportContent";

export const metadata: Metadata = {
  title: "Support — Koda API, Koda DB & Koda Term",
  description:
    "Get technical help, report bugs, ask about billing or Enterprise plans, and find documentation for Koda API, Koda DB, and Koda Term.",
  alternates: {
    canonical: "/support",
    languages: {
      en: "/support",
      id: "/id/support",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Koda",
    url: "/support",
    title: "Support — Koda API, Koda DB & Koda Term | Koda",
    description:
      "Get technical help, report bugs, ask about billing or Enterprise plans, and find documentation for Koda.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Koda Support — Koda API, Koda DB & Koda Term",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Support — Koda API, Koda DB & Koda Term | Koda",
    description:
      "Get technical help, report bugs, ask about billing or Enterprise plans, and find documentation for Koda.",
    images: ["/og-koda.png"],
  },
};

export default function SupportPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <SupportContent />
      <Footer />
    </div>
  );
}
