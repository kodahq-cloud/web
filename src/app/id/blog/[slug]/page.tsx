import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogPostContent } from "@/components/BlogPostContent";
import { getBlogPostBySlug } from "@/lib/blog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Artikel Tidak Ditemukan — Blog Koda" };
  }
  return {
    title: `${post.title} — Blog Koda`,
    description: post.excerpt || post.title,
    alternates: {
      canonical: `/id/blog/${post.slug}`,
      languages: {
        en: `/blog/${post.slug}`,
        id: `/id/blog/${post.slug}`,
      },
    },
  };
}

export default async function IndonesianBlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <BlogPostContent post={post} />
      <Footer />
    </div>
  );
}
