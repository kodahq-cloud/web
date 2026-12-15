import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import { VisitorTracker } from "@/components/VisitorTracker";
import "./globals.css";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Koda API — Unified API Development, Mocking & Testing Suite",
    template: "%s | Koda API",
  },
  description:
    "Build, mock, test, and collaborate on REST, GraphQL, gRPC, and WebSocket APIs faster with Koda API. Native desktop app for macOS, Windows, and Linux.",
  keywords: [
    "Koda API",
    "API client",
    "API testing",
    "API mocking",
    "Postman alternative",
    "REST client",
    "GraphQL client",
    "gRPC client",
    "WebSocket testing",
    "desktop API client",
  ],
  authors: [{ name: "Koda HQ", url: SITE_URL }],
  creator: "Koda HQ",
  publisher: "Koda HQ",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      id: "/id",
    },
    types: {
      "text/plain": "/llms.txt",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Koda API",
    title: "Koda API — Unified API Development, Mocking & Testing Suite",
    description:
      "Build, mock, test, and collaborate on APIs faster with Koda API. Native desktop app for macOS, Windows, and Linux.",
    locale: "en_US",
    images: [
      {
        url: "/screenshots/request-builder.png",
        width: 1600,
        height: 900,
        alt: "Koda API Desktop Suite — Request Builder & Test Runner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda API — Unified API Development, Mocking & Testing Suite",
    description:
      "Build, mock, test, and collaborate on APIs faster with Koda API. Native desktop app for macOS, Windows, and Linux.",
    images: ["/screenshots/request-builder.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Koda HQ",
      url: SITE_URL,
      sameAs: ["https://github.com/kodahq-cloud"],
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Koda API",
      description:
        "Unified API development, mocking, and testing desktop suite for REST, GraphQL, gRPC, and WebSocket.",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Koda API",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Windows, Linux",
      url: SITE_URL,
      downloadUrl: `${SITE_URL}/#download`,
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
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
      </head>
      <body className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <LanguageProvider>
          <VisitorTracker />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
