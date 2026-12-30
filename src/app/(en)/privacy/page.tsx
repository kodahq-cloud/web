import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrivacyContent } from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy — Koda",
  description:
    "Learn how Koda protects your privacy. Our desktop apps (Koda API, Koda DB, Koda Term) are local-first by default, with minimal web analytics and no data selling.",
  alternates: {
    canonical: "/privacy",
    languages: {
      en: "/privacy",
      id: "/id/privacy",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Koda",
    url: "/privacy",
    title: "Privacy Policy — Koda",
    description:
      "Learn how Koda protects your privacy across Koda API, Koda DB, Koda Term, and kodahq.cloud.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Koda Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — Koda",
    description:
      "Learn how Koda protects your privacy across Koda API, Koda DB, Koda Term, and kodahq.cloud.",
    images: ["/og-koda.png"],
  },
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <PrivacyContent />
      <Footer />
    </div>
  );
}
