import { getApiBaseUrl } from "@/lib/api-url";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string;
  tags: string[];
  status: string;
  author_id: string;
  author_name: string;
  published_at?: string;
  created_at: string;
  updated_at: string;
}

export interface BlogPostListResponse {
  posts: BlogPost[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export interface BlogTagCount {
  tag: string;
  count: number;
}

interface ApiEnvelope<T> {
  request_id: string;
  msg: string;
  data: T;
}

export function resolveBlogMediaUrl(url: string): string {
  const trimmed = (url || "").trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("data:")) {
    return trimmed;
  }
  if (trimmed.startsWith("/api/")) {
    return trimmed;
  }
  if (trimmed.startsWith("/")) {
    return `/api${trimmed}`;
  }
  return `/api/${trimmed}`;
}

export async function getBlogPosts(params: {
  page?: number;
  limit?: number;
  tag?: string;
  search?: string;
} = {}): Promise<BlogPostListResponse> {
  const empty: BlogPostListResponse = {
    posts: [],
    total: 0,
    page: params.page || 1,
    limit: params.limit || 12,
    total_pages: 1,
  };
  try {
    const qs = new URLSearchParams();
    if (params.page) qs.set("page", String(params.page));
    if (params.limit) qs.set("limit", String(params.limit));
    if (params.tag) qs.set("tag", params.tag);
    if (params.search) qs.set("search", params.search);
    const query = qs.toString() ? `?${qs.toString()}` : "";

    const res = await fetch(`${getApiBaseUrl()}/v1/platform/blog${query}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return empty;
    const json = (await res.json()) as ApiEnvelope<BlogPostListResponse>;
    return json?.data ?? empty;
  } catch {
    return empty;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/v1/platform/blog/${encodeURIComponent(slug)}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiEnvelope<BlogPost>;
    return json?.data ?? null;
  } catch {
    return null;
  }
}

export async function getBlogTags(): Promise<BlogTagCount[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/v1/platform/blog/tags`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiEnvelope<BlogTagCount[]>;
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");

export function resolveAbsoluteBlogMediaUrl(url: string): string {
  const resolved = resolveBlogMediaUrl(url);
  if (!resolved) return `${SITE_URL}/og-koda.png`;
  if (resolved.startsWith("http://") || resolved.startsWith("https://")) {
    return resolved;
  }
  return `${SITE_URL}${resolved.startsWith("/") ? "" : "/"}${resolved}`;
}

export function getBlogDescription(post: BlogPost, maxLength = 155): string {
  const excerpt = (post.excerpt || "").replace(/\s+/g, " ").trim();
  if (excerpt) return excerpt;

  const plain = (post.content || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`~|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!plain) return post.title;
  if (plain.length <= maxLength) return plain;

  const truncated = plain.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");
  return `${(lastSpace > maxLength * 0.6 ? truncated.slice(0, lastSpace) : truncated).trim()}...`;
}

export function buildBlogPostJsonLd(post: BlogPost, locale: "en" | "id") {
  const isId = locale === "id";
  const prefix = isId ? "/id" : "";
  const postUrl = `${SITE_URL}${prefix}/blog/${post.slug}`;
  const blogListUrl = `${SITE_URL}${prefix}/blog`;
  const description = getBlogDescription(post);
  const imageUrl = resolveAbsoluteBlogMediaUrl(post.cover_image_url);
  const datePublished = post.published_at || post.created_at;
  const dateModified = post.updated_at || datePublished;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": postUrl,
        },
        headline: post.title,
        description,
        image: [imageUrl],
        datePublished,
        dateModified,
        inLanguage: isId ? "id-ID" : "en-US",
        keywords: post.tags && post.tags.length > 0 ? post.tags.join(", ") : undefined,
        author: {
          "@type": "Person",
          name: post.author_name || "Koda HQ",
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
          "@type": "Organization",
          name: "Koda",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/koda-logo.png`,
          },
        },
        isPartOf: {
          "@type": "Blog",
          "@id": `${blogListUrl}#blog`,
          name: isId ? "Blog Koda" : "Koda Blog",
          url: blogListUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Koda",
            item: `${SITE_URL}${prefix || "/"}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogListUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  };
}
