import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeContent } from "@/components/HomeContent";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const latest = await getLatestRelease();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <HomeContent latest={latest} />
      <Footer />
    </div>
  );
}
