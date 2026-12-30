import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogPostContent } from "@/components/BlogPostContent";
import {
  buildBlogPostJsonLd,
  getBlogDescription,
  getBlogPostBySlug,
  resolveAbsoluteBlogMediaUrl,
  SITE_URL,
} from "@/lib/blog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return {
      title: "Post Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description = getBlogDescription(post);
  const imageUrl = resolveAbsoluteBlogMediaUrl(post.cover_image_url);
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const publishedTime = post.published_at || post.created_at;
  const modifiedTime = post.updated_at || publishedTime;

  return {
    title: `${post.title} — Blog`,
    description,
    keywords: post.tags && post.tags.length > 0 ? post.tags : undefined,
    authors: [{ name: post.author_name || "Koda HQ" }],
    alternates: {
      canonical: `/blog/${post.slug}`,
      languages: {
        en: `/blog/${post.slug}`,
        id: `/id/blog/${post.slug}`,
        "x-default": `/blog/${post.slug}`,
      },
    },
    openGraph: {
      type: "article",
      url: postUrl,
      siteName: "Koda",
      title: post.title,
      description,
      locale: "en_US",
      publishedTime,
      modifiedTime,
      authors: [post.author_name || "Koda HQ"],
      tags: post.tags && post.tags.length > 0 ? post.tags : undefined,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const jsonLd = buildBlogPostJsonLd(post, "en");

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <BlogPostContent post={post} />
      <Footer />
    </div>
  );
}
