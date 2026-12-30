import type { Metadata } from "next";
import { RootDocument, SHARED_METADATA_BASE, SITE_URL } from "@/components/RootDocument";
import "../globals.css";

export const metadata: Metadata = {
  ...SHARED_METADATA_BASE,
  title: {
    default: "KodaHQ — Lightweight Offline-First Desktop Dev Tools (API, DB, SSH)",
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
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Koda",
    title: "KodaHQ — Lightweight Offline-First Desktop Dev Tools (API, DB, SSH)",
    description:
      "Fast, local-first native desktop tools for modern engineering teams: Koda API, Koda DB, and Koda Term.",
    locale: "en_US",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "KodaHQ — Lightweight Offline-First Desktop Dev Tools (API, DB, SSH)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KodaHQ — Lightweight Offline-First Desktop Dev Tools (API, DB, SSH)",
    description:
      "Fast, local-first native desktop tools for modern engineering teams: Koda API, Koda DB, and Koda Term.",
    images: ["/og-koda.png"],
  },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
