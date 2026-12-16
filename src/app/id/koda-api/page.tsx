import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeContent } from "@/components/HomeContent";
import { TRANSLATIONS } from "@/lib/i18n";
import { getPlans } from "@/lib/plans";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Koda API — Suite Pengembangan, Mocking & Pengujian API Terpadu",
  description:
    "Design, mock, test, dan debug REST, GraphQL, gRPC, WebSocket, dan SSE lebih cepat dengan Koda API. Aplikasi desktop native (< 20 MB RAM idle) untuk macOS, Windows, dan Linux.",
  alternates: {
    canonical: "/id/koda-api",
    languages: {
      en: "/koda-api",
      id: "/id/koda-api",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/id/koda-api",
    title: "Koda API — Suite Pengembangan, Mocking & Pengujian API Terpadu",
    description:
      "Aplikasi desktop native (< 20 MB RAM idle) untuk membangun, mock, dan menguji API secara offline maupun dengan sync tim terenkripsi.",
  },
};

const faqJsonLdId = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: TRANSLATIONS.id.home.faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default async function IndonesianKodaApiPage() {
  const [latest, plans] = await Promise.all([getLatestRelease(), getPlans()]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLdId).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <HomeContent latest={latest} plans={plans} />
      <Footer />
    </div>
  );
}
