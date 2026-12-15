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
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Koda API Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda API — Unified API Development, Mocking & Testing Suite",
    description:
      "Build, mock, test, and collaborate on APIs faster with Koda API. Native desktop app for macOS, Windows, and Linux.",
    images: ["/logo.png"],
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
        "Unified API development, mocking, and testing desktop suite for REST, GraphQL, gRPC, and WebSocket.",
      featureList: [
        "Lightweight, fast native desktop performance",
        "100% local-first offline storage",
        "Built-in local mock server",
        "Automated test suites and pre-request scripting",
        "Direct Postman collection and cURL import/export",
        "Optional encrypted Koda Cloud workspace sync",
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
