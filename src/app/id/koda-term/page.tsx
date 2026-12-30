import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaTermContent } from "@/components/KodaTermContent";
import { getLatestRelease } from "@/lib/releases";

export const revalidate = 3600;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "Koda Term — Terminal Native & Workspace SSH Offline-First",
  },
  description:
    "Terminal cepat dan pengelola sesi SSH local-first lengkap dengan profil host tersimpan, split pane, SFTP, port forwarding, keychain terenkripsi, dan 10 theme Koda.",
  keywords: [
    "Koda Term",
    "SSH client Indonesia",
    "terminal native",
    "SFTP client",
    "alternatif Termius",
    "Koda",
  ],
  alternates: {
    canonical: "/id/koda-term",
    languages: {
      en: "/koda-term",
      id: "/id/koda-term",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Koda",
    url: "/id/koda-term",
    title: "Koda Term — Terminal Native & Workspace SSH Offline-First",
    description:
      "Kelola sesi SSH, SFTP, port forwarding, dan snippet perintah dalam satu aplikasi desktop native yang ringan.",
    images: [
      {
        url: "/og-koda-term.jpg",
        width: 1344,
        height: 756,
        alt: "Koda Term — Terminal Native & Workspace SSH Offline-First",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda Term — Terminal Native & Workspace SSH Offline-First",
    description:
      "Kelola sesi SSH, SFTP, port forwarding, dan snippet perintah dalam satu aplikasi desktop native yang ringan.",
    images: ["/og-koda-term.jpg"],
  },
};

export default async function IndonesianKodaTermPage() {
  const latest = await getLatestRelease("term").catch(() => null);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/id/koda-term#software`,
        name: "Koda Term",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "macOS, Windows, Linux",
        url: `${SITE_URL}/id/koda-term`,
        downloadUrl: `${SITE_URL}/id/koda-term#download`,
        image: `${SITE_URL}/og-koda-term.jpg`,
        ...(latest?.version ? { softwareVersion: latest.version } : {}),
        description:
          "Terminal cepat dan pengelola sesi SSH local-first lengkap dengan SFTP, port forwarding, dan keychain terenkripsi.",
        featureList: [
          "Profil host SSH tersimpan dengan keychain terenkripsi",
          "Browser SFTP dan transfer file bawaan",
          "Local, remote, dan dynamic port forwarding",
          "Split pane, tab, dan snippet perintah",
          "Penyimpanan 100% local-first offline dengan opsi sync Koda Cloud",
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
          { "@type": "ListItem", position: 1, name: "Koda", item: `${SITE_URL}/id` },
          { "@type": "ListItem", position: 2, name: "Koda Term", item: `${SITE_URL}/id/koda-term` },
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
