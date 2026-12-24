import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PricingPageContent } from "@/components/PricingPageContent";
import { getPlans } from "@/lib/plans";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pricing — Koda API & Koda DB",
  description:
    "Compare Free, Pro, and Enterprise plans for Koda API and Koda DB. Start free offline, or upgrade for encrypted sync and all 11 database engines.",
  alternates: {
    canonical: "/pricing",
    languages: {
      en: "/pricing",
      id: "/id/pricing",
    },
    types: {
      "text/markdown": "/pricing.md",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Koda",
    url: "/pricing",
    title: "Pricing — Koda API & Koda DB | Koda",
    description:
      "Compare Free, Pro, and Enterprise plans for Koda API and Koda DB.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Koda Pricing — Koda API & Koda DB",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing — Koda API & Koda DB | Koda",
    description:
      "Compare Free, Pro, and Enterprise plans for Koda API and Koda DB.",
    images: ["/og-koda.png"],
  },
};

export default async function PricingPage() {
  const [plans, products] = await Promise.all([
    getPlans().catch(() => []),
    getProducts().catch(() => []),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <PricingPageContent plans={plans} products={products} />
      <Footer />
    </div>
  );
}
