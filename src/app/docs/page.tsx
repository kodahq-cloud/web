import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DocsContent } from "@/components/DocsContent";

export const metadata: Metadata = {
  title: "Documentation & Quickstart",
  description:
    "Install Koda API on macOS, Windows, or Linux, import Postman collections and cURL commands, start a local mock server, and configure encrypted sync.",
  alternates: {
    canonical: "/docs",
    languages: {
      en: "/docs",
      id: "/id/docs",
    },
    types: {
      "text/markdown": "/docs.md",
    },
  },
  openGraph: {
    title: "Documentation & Quickstart | Koda API",
    description:
      "Install Koda API on macOS, Windows, or Linux, import Postman collections and cURL commands, and run a local mock server.",
    url: "/docs",
  },
};

export default function DocsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40">
      <Navbar />
      <DocsContent />
      <Footer />
    </div>
  );
}
