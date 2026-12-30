import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/blog";
import { getLatestRelease } from "@/lib/releases";

export const revalidate = 3600;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");
const FALLBACK_LAST_MODIFIED = new Date("2026-12-15T00:00:00Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let lastModified = FALLBACK_LAST_MODIFIED;
  let blogEntries: MetadataRoute.Sitemap = [];

  try {
    const latest = await getLatestRelease();
    if (latest?.released_at) {
      const parsed = new Date(latest.released_at);
      if (!Number.isNaN(parsed.getTime())) {
        lastModified = parsed;
      }
    }
  } catch {
    // Fallback to static date when API is unreachable during build
  }

  try {
    const blogList = await getBlogPosts({ limit: 100 });
    blogEntries = (blogList.posts || []).flatMap((post) => {
      const updatedRaw = post.updated_at || post.published_at || post.created_at;
      const parsed = updatedRaw ? new Date(updatedRaw) : lastModified;
      const postLastModified = Number.isNaN(parsed.getTime()) ? lastModified : parsed;
      return [
        {
          url: `${SITE_URL}/blog/${post.slug}`,
          lastModified: postLastModified,
          changeFrequency: "weekly" as const,
          priority: 0.75,
        },
        {
          url: `${SITE_URL}/id/blog/${post.slug}`,
          lastModified: postLastModified,
          changeFrequency: "weekly" as const,
          priority: 0.7,
        },
      ];
    });
  } catch {
    // Keep sitemap valid even if blog API is temporarily unreachable
  }

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/id`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/koda-api`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/id/koda-api`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/koda-db`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/id/koda-db`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/koda-term`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/id/koda-term`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/id/blog`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/id/pricing`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/support`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/id/support`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/id/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.45,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/id/terms`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.45,
    },
    {
      url: `${SITE_URL}/koda-api/compare`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/id/koda-api/compare`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/koda-db/compare`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/id/koda-db/compare`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/koda-term/compare`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/id/koda-term/compare`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/koda-api/docs`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/id/koda-api/docs`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/koda-api/versions`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/id/koda-api/versions`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/koda-db/versions`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/id/koda-db/versions`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/koda-term/versions`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/id/koda-term/versions`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.7,
    },
    ...blogEntries,
  ];
}
