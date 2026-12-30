import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogListContent } from "@/components/BlogListContent";
import { getBlogPosts, getBlogTags, SITE_URL } from "@/lib/blog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Daily engineering articles, API & database guides, and product updates from the Koda team.",
  alternates: {
    canonical: "/blog",
    languages: {
      en: "/blog",
      id: "/id/blog",
      "x-default": "/blog",
    },
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/blog`,
    siteName: "Koda",
    title: "Koda Blog — Engineering Guides & Product Updates",
    description:
      "Daily engineering articles, API & database guides, and product updates from the Koda team.",
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/og-koda.png`,
        width: 1200,
        height: 630,
        alt: "Koda Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koda Blog — Engineering Guides & Product Updates",
    description:
      "Daily engineering articles, API & database guides, and product updates from the Koda team.",
    images: [`${SITE_URL}/og-koda.png`],
  },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const sp = await searchParams;
  const [listData, tags] = await Promise.all([
    getBlogPosts({ limit: 50 }).catch(() => ({
      posts: [],
      total: 0,
      page: 1,
      limit: 50,
      total_pages: 1,
    })),
    getBlogTags().catch(() => []),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <BlogListContent
        posts={listData.posts}
        tags={tags}
        initialTag={sp?.tag || ""}
      />
      <Footer />
    </div>
  );
}
