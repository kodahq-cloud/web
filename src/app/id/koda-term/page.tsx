import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaTermContent } from "@/components/KodaTermContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: "Koda Term — Terminal Native & Workspace SSH",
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
    title: "Koda Term — Terminal Native & Workspace SSH",
    description:
      "Kelola sesi SSH, SFTP, port forwarding, dan snippet perintah dalam satu aplikasi desktop native yang ringan.",
    images: [
      {
        url: "/koda-term-logo.png",
        width: 512,
        height: 512,
        alt: "Koda Term",
      },
    ],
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
        ...(latest?.version ? { softwareVersion: latest.version } : {}),
        description:
          "Terminal cepat dan pengelola sesi SSH local-first lengkap dengan SFTP, port forwarding, dan keychain terenkripsi.",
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
