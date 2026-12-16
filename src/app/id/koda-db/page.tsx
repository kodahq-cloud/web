import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KodaDbContent } from "@/components/KodaDbContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Koda DB — Database Studio Terpadu untuk Cluster Cloud & Lokal",
  description:
    "Client desktop multi-database dan IDE SQL/NoSQL yang ringan dan keyboard-first untuk 11 engine: PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, ClickHouse, MongoDB, Redis, Qdrant, dan Elasticsearch.",
  alternates: {
    canonical: "/id/koda-db",
    languages: {
      en: "/koda-db",
      id: "/id/koda-db",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/id/koda-db",
    title: "Koda DB — Database Studio Terpadu untuk Cluster Cloud & Lokal",
    description:
      "Query, inspeksi, dan edit 11 engine SQL, OLAP, NoSQL, Vector, dan Search dalam satu aplikasi desktop native yang ringan.",
  },
};

export default async function IndonesianKodaDbPage() {
  const latest = await getLatestRelease("db").catch(() => null);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <KodaDbContent latest={latest} />
      <Footer />
    </div>
  );
}
