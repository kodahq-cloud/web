import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaDbContent } from "@/components/KodaDbContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Koda DB — Unified Multi-Database Studio for Cloud & Local Clusters",
  description:
    "Lightweight, keyboard-first multi-database desktop client and SQL/NoSQL IDE supporting 11 engines: PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, ClickHouse, MongoDB, Redis, Qdrant, and Elasticsearch.",
  alternates: {
    canonical: "/koda-db",
    languages: {
      en: "/koda-db",
      id: "/id/koda-db",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/koda-db",
    title: "Koda DB — Unified Multi-Database Studio for Cloud & Local Clusters",
    description:
      "Query, inspect, and edit 11 SQL, OLAP, NoSQL, Vector, and Search engines in one lightweight native desktop app.",
  },
};

export default async function KodaDbPage() {
  const latest = await getLatestRelease("db").catch(() => null);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <KodaDbContent latest={latest} />
      <Footer />
    </div>
  );
}
