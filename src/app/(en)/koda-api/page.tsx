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
    absolute: "Koda API — Fast Offline-First REST & gRPC Client Alternative to Postman",
  },
  description:
    "Build, mock, test, and collaborate on REST, GraphQL, gRPC, WebSocket, and SSE APIs faster with Koda API. Lightweight native desktop app (< 20 MB idle RAM) for macOS, Windows, and Linux.",
  keywords: [
    "Koda API",
    "API client",
    "Postman alternative",
    "REST API client",
    "GraphQL client",
    "gRPC client",
    "WebSocket testing",
    "local mock server",
    "offline API client",
    "API testing tool",
    "Koda",
  ],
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
    siteName: "Koda",
    url: "/koda-api",
    title: "Koda API — Unified API Development, Mocking & Testing Suite",
    description:
      "Build, mock, and test REST, GraphQL, gRPC, WebSocket, and SSE APIs faster with Koda API. Native desktop app (< 20 MB idle RAM) for macOS, Windows, and Linux.",
    images: [
      {
        url: "/og-koda-api.png",
        width: 1200,
        height: 630,
        alt: "Koda API — Unified API Development, Mocking & Testing Suite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda API — Unified API Development, Mocking & Testing Suite",
    description:
      "Build, mock, and test REST, GraphQL, gRPC, WebSocket, and SSE APIs faster with Koda API (< 20 MB idle RAM).",
    images: ["/og-koda-api.png"],
  },
};

function buildKodaApiJsonLd(version?: string | null) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/koda-api#software`,
        name: "Koda API",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "macOS, Windows, Linux",
        url: `${SITE_URL}/koda-api`,
        downloadUrl: `${SITE_URL}/koda-api#download`,
        image: `${SITE_URL}/og-koda-api.png`,
        screenshot: `${SITE_URL}/screenshots/request-builder.png`,
        ...(version ? { softwareVersion: version } : {}),
        description:
          "Unified API development, mocking, and testing desktop suite for REST, GraphQL, gRPC, WebSocket, and SSE.",
        featureList: [
          "Lightweight native desktop performance (< 20 MB idle RAM)",
          "100% local-first offline storage",
          "REST, GraphQL, gRPC, WebSocket, and Server-Sent Events (SSE)",
          "Built-in local mock server",
          "Automated test suites and pre-request scripting",
          "Direct Postman collection and cURL import/export",
          "Optional encrypted Koda Cloud workspace sync (RSA-4096 & AES-256)",
        ],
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
          { "@type": "ListItem", position: 1, name: "Koda", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Koda API", item: `${SITE_URL}/koda-api` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: TRANSLATIONS.en.home.faqs.map((item) => ({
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

export default async function KodaApiPage() {
  const [latest, plans] = await Promise.all([getLatestRelease(), getPlans()]);
  const jsonLd = buildKodaApiJsonLd(latest?.version);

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
