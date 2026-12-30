import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeContent } from "@/components/HomeContent";
import { TRANSLATIONS } from "@/lib/i18n";
import { getPlans } from "@/lib/plans";
import { getLatestRelease } from "@/lib/releases";

export const revalidate = 3600;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Koda API — Alternatif Postman Cepat, Offline-First (REST, GraphQL, gRPC)",
  },
  description:
    "Design, mock, test, dan debug REST, GraphQL, gRPC, WebSocket, dan SSE lebih cepat dengan Koda API. Aplikasi desktop native (< 20 MB RAM idle) untuk macOS, Windows, dan Linux.",
  keywords: [
    "Koda API",
    "API client Indonesia",
    "alternatif Postman",
    "REST API client",
    "GraphQL client",
    "gRPC client",
    "mock server lokal",
    "API testing desktop",
    "Koda",
  ],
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
    siteName: "Koda",
    url: "/id/koda-api",
    title: "Koda API — Suite Pengembangan, Mocking & Pengujian API Terpadu",
    description:
      "Aplikasi desktop native (< 20 MB RAM idle) untuk membangun, mock, dan menguji API secara offline maupun dengan sync tim terenkripsi.",
    images: [
      {
        url: "/og-koda-api.png",
        width: 1200,
        height: 630,
        alt: "Koda API — Suite Pengembangan, Mocking & Pengujian API Terpadu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda API — Suite Pengembangan, Mocking & Pengujian API Terpadu",
    description:
      "Aplikasi desktop native (< 20 MB RAM idle) untuk membangun, mock, dan menguji REST, GraphQL, gRPC, WebSocket, dan SSE.",
    images: ["/og-koda-api.png"],
  },
};

function buildKodaApiJsonLdId(version?: string | null) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/id/koda-api#software`,
        name: "Koda API",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "macOS, Windows, Linux",
        url: `${SITE_URL}/id/koda-api`,
        downloadUrl: `${SITE_URL}/id/koda-api#download`,
        image: `${SITE_URL}/og-koda-api.png`,
        screenshot: `${SITE_URL}/screenshots/request-builder.png`,
        ...(version ? { softwareVersion: version } : {}),
        description:
          "Suite desktop terpadu untuk pengembangan, mocking, dan pengujian REST, GraphQL, gRPC, WebSocket, dan SSE.",
        offers: [
          {
            "@type": "Offer",
            name: "Free (Local-First)",
            price: "0",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Pro (Monthly)",
            price: "30000",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Pro (Yearly)",
            price: "300000",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Enterprise (per seat / month, min 10 seats)",
            price: "300000",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
        ],
        brand: {
          "@id": `${SITE_URL}/#organization`,
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Koda", item: `${SITE_URL}/id` },
          { "@type": "ListItem", position: 2, name: "Koda API", item: `${SITE_URL}/id/koda-api` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: TRANSLATIONS.id.home.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export default async function IndonesianKodaApiPage() {
  const [latest, plans] = await Promise.all([getLatestRelease(), getPlans()]);
  const jsonLd = buildKodaApiJsonLdId(latest?.version);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <HomeContent latest={latest} plans={plans} />
      <Footer />
    </div>
  );
}
