import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeContent } from "@/components/HomeContent";
import { TRANSLATIONS } from "@/lib/i18n";
import { getPlans } from "@/lib/plans";
import { getLatestRelease } from "@/lib/releases";

export const dynamic = "force-dynamic";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: TRANSLATIONS.en.home.faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default async function HomePage() {
  const [latest, plans] = await Promise.all([getLatestRelease(), getPlans()]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <HomeContent latest={latest} plans={plans} />
      <Footer />
    </div>
  );
}
