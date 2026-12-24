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
