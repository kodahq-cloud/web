import type { Metadata } from "next";
import { RootDocument, SHARED_METADATA_BASE, SITE_URL } from "@/components/RootDocument";
import "../globals.css";

export const metadata: Metadata = {
  ...SHARED_METADATA_BASE,
  title: {
    default: "KodaHQ — Tool Developer Desktop Ringan & Offline-First (API, DB, SSH)",
    template: "%s | Koda",
  },
  description:
    "Koda membangun tool developer desktop native yang ringan dan local-first untuk tim engineering: Koda API, Koda DB, dan Koda Term.",
  keywords: [
    "Koda",
    "Koda API",
    "Koda DB",
    "Koda Term",
    "API client",
    "Database IDE",
    "SQL client",
    "alternatif Postman",
    "tool developer local-first",
  ],
  alternates: {
    canonical: "/id",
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
    url: `${SITE_URL}/id`,
    siteName: "Koda",
    title: "KodaHQ — Tool Developer Desktop Ringan & Offline-First (API, DB, SSH)",
    description:
      "Tool developer desktop native yang ringan dan local-first untuk tim engineering: Koda API, Koda DB, dan Koda Term.",
    locale: "id_ID",
    images: [
      {
        url: "/og-koda.png",
        width: 1200,
        height: 630,
        alt: "KodaHQ — Tool Developer Desktop Ringan & Offline-First (API, DB, SSH)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KodaHQ — Tool Developer Desktop Ringan & Offline-First (API, DB, SSH)",
    description:
      "Tool developer desktop native yang ringan dan local-first untuk tim engineering: Koda API, Koda DB, dan Koda Term.",
    images: ["/og-koda.png"],
  },
};

export default function IndonesianRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootDocument lang="id">{children}</RootDocument>;
}
