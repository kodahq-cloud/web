import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DocsContent } from "@/components/DocsContent";

export const metadata: Metadata = {
  title: "Documentation & Quickstart",
  description:
    "Install Koda API on macOS, Windows, or Linux, import Postman collections and cURL commands, start a local mock server, and configure encrypted sync.",
  alternates: {
    canonical: "/koda-api/docs",
    languages: {
      en: "/koda-api/docs",
      id: "/id/koda-api/docs",
    },
    types: {
      "text/markdown": "/docs.md",
    },
  },
  openGraph: {
    title: "Documentation & Quickstart | Koda API",
    description:
      "Install Koda API on macOS, Windows, or Linux, import Postman collections and cURL commands, and run a local mock server.",
    url: "/koda-api/docs",
    siteName: "Koda",
    images: [{ url: "/og-koda-api.png", width: 1200, height: 630, alt: "Koda API — Documentation & Quickstart" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Documentation & Quickstart | Koda API",
    description:
      "Install Koda API on macOS, Windows, or Linux, import Postman collections and cURL commands, and run a local mock server.",
    images: ["/og-koda-api.png"],
  },
};

export default function KodaApiDocsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />
      <DocsContent />
      <Footer />
    </div>
  );
}
