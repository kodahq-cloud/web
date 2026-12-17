import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import { VisitorTracker } from "@/components/VisitorTracker";
import "./globals.css";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Koda — Lightweight, Local-First Developer Tools Suite",
    template: "%s | Koda",
  },
  description:
    "Koda builds fast, local-first native desktop tools for modern engineering teams: Koda API, Koda DB, and Koda Term.",
  keywords: [
    "Koda",
    "Koda API",
    "Koda DB",
    "Koda Term",
    "API client",
    "Database IDE",
    "SQL client",
    "Postman alternative",
    "local-first developer tools",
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
    siteName: "Koda",
    title: "Koda — Lightweight, Local-First Developer Tools Suite",
    description:
      "Fast, local-first native desktop tools for modern engineering teams: Koda API, Koda DB, and Koda Term.",
    locale: "en_US",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "Koda — Lightweight, Local-First Developer Tools Suite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda — Lightweight, Local-First Developer Tools Suite",
    description:
      "Fast, local-first native desktop tools for modern engineering teams: Koda API, Koda DB, and Koda Term.",
    images: ["/og-koda.png"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/koda-logo.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/koda-logo.png",
    shortcut: "/koda-logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Koda",
      alternateName: "Koda HQ",
      url: SITE_URL,
      sameAs: ["https://github.com/kodahq-cloud"],
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/koda-logo.png`,
        width: 512,
        height: 512,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Koda",
      description:
        "Koda builds fast, local-first native desktop tools for modern engineering teams: Koda API, Koda DB, and Koda Term.",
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
