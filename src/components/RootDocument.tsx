import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { LanguageProvider } from "@/components/LanguageProvider";
import { VisitorTracker } from "@/components/VisitorTracker";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(
  /\/+$/,
  "",
);

export const SHARED_METADATA_BASE: Pick<
  Metadata,
  "metadataBase" | "authors" | "creator" | "publisher" | "robots" | "icons"
> = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "Koda HQ", url: SITE_URL }],
  creator: "Koda HQ",
  publisher: "Koda HQ",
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
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/koda-logo.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/koda-logo.png",
    shortcut: "/koda-logo.png",
  },
};

function buildOrganizationJsonLd(lang: "en" | "id") {
  const description =
    lang === "id"
      ? "Koda membangun tool developer desktop native yang ringan dan local-first: Koda API, Koda DB, dan Koda Term."
      : "Koda builds fast, local-first native desktop tools for modern engineering teams: Koda API, Koda DB, and Koda Term.";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Koda",
        alternateName: "Koda HQ",
        url: SITE_URL,
        email: "kodahq.cloud@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bandung",
          addressRegion: "West Java",
          addressCountry: "ID",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "kodahq.cloud@gmail.com",
        },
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
        inLanguage: lang,
        description,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function RootDocument({
  lang,
  children,
}: Readonly<{
  lang: "en" | "id";
  children: React.ReactNode;
}>) {
  const jsonLd = buildOrganizationJsonLd(lang);

  return (
    <html lang={lang} className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
      </head>
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <LanguageProvider>
          <GoogleAnalytics />
          <VisitorTracker />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
