import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogListContent } from "@/components/BlogListContent";
import { getBlogPosts, getBlogTags } from "@/lib/blog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog — Koda",
  description:
    "Artikel harian, panduan API & database, dan update produk dari tim Koda.",
  alternates: {
    canonical: "/id/blog",
    languages: {
      en: "/blog",
      id: "/id/blog",
    },
  },
};

export default async function IndonesianBlogPage({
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
