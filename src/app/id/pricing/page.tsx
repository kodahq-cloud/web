import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PricingPageContent } from "@/components/PricingPageContent";
import { getPlans } from "@/lib/plans";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Harga — Koda API & Koda DB",
  description:
    "Bandingkan paket Free, Pro, dan Enterprise untuk Koda API dan Koda DB. Gratis untuk offline lokal, atau upgrade ke Pro untuk sync terenkripsi dan semua 11 engine database.",
  alternates: {
    canonical: "/id/pricing",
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
    locale: "id_ID",
    siteName: "Koda",
    url: "/id/pricing",
    title: "Harga — Koda API & Koda DB | Koda",
    description:
      "Bandingkan paket Free, Pro, dan Enterprise untuk Koda API dan Koda DB.",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Harga Koda — Koda API & Koda DB",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harga — Koda API & Koda DB | Koda",
    description:
      "Bandingkan paket Free, Pro, dan Enterprise untuk Koda API dan Koda DB.",
    images: ["/og-koda.png"],
  },
};

export default async function IndonesianPricingPage() {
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
