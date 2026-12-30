import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaTermContent } from "@/components/KodaTermContent";
import { getLatestRelease } from "@/lib/releases";

export const revalidate = 3600;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Koda Term — Native Offline-First Terminal & SSH Workspace",
  },
  description:
    "Fast, local-first native terminal and SSH session manager with saved host profiles, split panes, SFTP, port forwarding, encrypted keychain, and 10 shared Koda themes.",
  keywords: [
    "Koda Term",
    "SSH client",
    "native terminal",
    "SFTP client",
    "port forwarding",
    "Termius alternative",
    "Koda",
  ],
  alternates: {
    canonical: "/koda-term",
    languages: {
      en: "/koda-term",
      id: "/id/koda-term",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Koda",
    url: "/koda-term",
    title: "Koda Term — Native Offline-First Terminal & SSH Workspace",
    description:
      "Manage SSH sessions, SFTP, port forwarding, and command snippets in one lightweight native desktop app.",
    images: [
      {
        url: "/og-koda-term.jpg",
        width: 1344,
        height: 756,
        alt: "Koda Term — Native Offline-First Terminal & SSH Workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda Term — Native Offline-First Terminal & SSH Workspace",
    description:
      "Manage SSH sessions, SFTP, port forwarding, and command snippets in one lightweight native desktop app.",
    images: ["/og-koda-term.jpg"],
  },
};

export default async function KodaTermPage() {
  const latest = await getLatestRelease("term").catch(() => null);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/koda-term#software`,
        name: "Koda Term",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "macOS, Windows, Linux",
        url: `${SITE_URL}/koda-term`,
        downloadUrl: `${SITE_URL}/koda-term#download`,
        image: `${SITE_URL}/og-koda-term.jpg`,
        ...(latest?.version ? { softwareVersion: latest.version } : {}),
        description:
          "Fast, local-first native terminal and SSH session manager with SFTP, port forwarding, and encrypted keychain.",
        featureList: [
          "Saved SSH host profiles with encrypted keychain",
          "Built-in SFTP browser and file transfer",
          "Local, remote, and dynamic port forwarding",
          "Split panes, tabs, and reusable command snippets",
          "100% local-first offline storage with optional Koda Cloud sync",
        ],
        offers: [
          {
            "@type": "Offer",
            name: "Free (Local-First)",
            price: "0",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
        ],
        brand: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Koda", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Koda Term", item: `${SITE_URL}/koda-term` },
        ],
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <KodaTermContent latest={latest} />
      <Footer />
    </div>
  );
}
