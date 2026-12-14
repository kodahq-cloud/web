import type { MetadataRoute } from "next";
import { getLatestRelease } from "@/lib/releases";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kodahq.cloud").replace(/\/+$/, "");
const FALLBACK_LAST_MODIFIED = new Date("2026-12-14T00:00:00Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let lastModified = FALLBACK_LAST_MODIFIED;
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

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/versions`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];
}
