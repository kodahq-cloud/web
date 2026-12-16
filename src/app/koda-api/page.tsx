import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeContent } from "@/components/HomeContent";
import { TRANSLATIONS } from "@/lib/i18n";
import { getPlans } from "@/lib/plans";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Koda API — Unified API Development, Mocking & Testing Suite",
  description:
    "Build, mock, test, and collaborate on REST, GraphQL, gRPC, and WebSocket APIs faster with Koda API. Native desktop app for macOS, Windows, and Linux.",
  alternates: {
    canonical: "/koda-api",
    languages: {
      en: "/koda-api",
      id: "/id/koda-api",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/koda-api",
    title: "Koda API — Unified API Development, Mocking & Testing Suite",
    description:
      "Build, mock, test, and collaborate on APIs faster with Koda API. Native desktop app for macOS, Windows, and Linux.",
    images: [
      {
        url: "/screenshots/request-builder.png",
        width: 1600,
        height: 900,
        alt: "Koda API Desktop Suite — Request Builder & Test Runner",
      },
    ],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: TRANSLATIONS.en.home.faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default async function KodaApiPage() {
  const [latest, plans] = await Promise.all([getLatestRelease(), getPlans()]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <HomeContent latest={latest} plans={plans} />
      <Footer />
    </div>
  );
}
