import { getApiBaseUrl } from "@/lib/api-url";

export type ReleasePlatform = "windows" | "macos" | "linux";
export type ReleaseProduct = "api" | "db" | "term";

export interface AppReleaseDownload {
  id: string;
  release_id: string;
  platform: ReleasePlatform;
  arch: string;
  package_type: string;
  file_name: string;
  download_url: string;
  file_size_bytes: number;
  checksum_sha256: string;
  download_count: number;
  created_at: string;
}

export interface ReleaseDetail {
  id: string;
  product?: ReleaseProduct;
  version: string;
  title: string;
  changelog: string;
  is_latest: boolean;
  status: string;
  released_at: string;
  platforms: Record<ReleasePlatform, AppReleaseDownload[]>;
}

export interface PaginatedReleases {
  items: ReleaseDetail[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

interface ApiEnvelope<T> {
  request_id: string;
  msg: string;
  data: T;
}

function normalizePaginatedPayload(
  payload: PaginatedReleases | ReleaseDetail[] | undefined,
  safePage: number,
  safeLimit: number,
  platform?: ReleasePlatform
): PaginatedReleases {
  if (!payload) {
    return { items: [], total: 0, page: safePage, limit: safeLimit, total_pages: 0 };
  }

  if (Array.isArray(payload)) {
    const filtered = platform
      ? payload.filter((rel) => (rel.platforms?.[platform]?.length ?? 0) > 0)
      : payload;
    const total = filtered.length;
    const totalPages = total > 0 ? Math.ceil(total / safeLimit) : 0;
    const start = (safePage - 1) * safeLimit;
    return {
      items: filtered.slice(start, start + safeLimit),
      total,
      page: safePage,
      limit: safeLimit,
      total_pages: totalPages,
    };
  }

  return {
    items: payload.items ?? [],
    total: payload.total ?? 0,
    page: payload.page ?? safePage,
    limit: payload.limit ?? safeLimit,
    total_pages: payload.total_pages ?? 0,
  };
}

export async function fetchLatestReleaseViaProxy(
  product: ReleaseProduct = "api"
): Promise<ReleaseDetail | null> {
  try {
    const res = await fetch(`/api/v1/platform/releases/latest?product=${product}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiEnvelope<ReleaseDetail>;
    return json?.data ?? null;
  } catch {
    return null;
  }
}

export async function fetchPaginatedReleasesViaProxy(
  page = 1,
  limit = 10,
  platform?: ReleasePlatform,
  product: ReleaseProduct = "api"
): Promise<PaginatedReleases> {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safeLimit =
    Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 50) : 10;

  const params = new URLSearchParams({
    product,
    page: String(safePage),
    limit: String(safeLimit),
  });
  if (platform) {
    params.set("platform", platform);
  }

  try {
    const res = await fetch(`/api/v1/platform/releases?${params.toString()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return { items: [], total: 0, page: safePage, limit: safeLimit, total_pages: 0 };
    }
    const json = (await res.json()) as ApiEnvelope<PaginatedReleases | ReleaseDetail[]>;
    return normalizePaginatedPayload(json?.data, safePage, safeLimit, platform);
  } catch {
    return { items: [], total: 0, page: safePage, limit: safeLimit, total_pages: 0 };
  }
}

export async function getLatestRelease(
  product: ReleaseProduct = "api"
): Promise<ReleaseDetail | null> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/v1/platform/releases/latest?product=${product}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiEnvelope<ReleaseDetail>;
    return json?.data ?? null;
  } catch {
    return null;
  }
}

export async function getPaginatedReleases(
  page = 1,
  limit = 10,
  platform?: ReleasePlatform,
  product: ReleaseProduct = "api"
): Promise<PaginatedReleases> {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safeLimit =
    Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 50) : 10;

  const params = new URLSearchParams({
    product,
    page: String(safePage),
    limit: String(safeLimit),
  });
  if (platform) {
    params.set("platform", platform);
  }

  try {
    const res = await fetch(`${getApiBaseUrl()}/v1/platform/releases?${params.toString()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      return { items: [], total: 0, page: safePage, limit: safeLimit, total_pages: 0 };
    }

    const json = (await res.json()) as ApiEnvelope<PaginatedReleases | ReleaseDetail[]>;
    return normalizePaginatedPayload(json?.data, safePage, safeLimit, platform);
  } catch {
    return { items: [], total: 0, page: safePage, limit: safeLimit, total_pages: 0 };
  }
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let idx = 0;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  return `${value.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}

export function formatReleaseDate(iso: string): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export const PLATFORM_LABELS: Record<ReleasePlatform, string> = {
  macos: "macOS",
  windows: "Windows",
  linux: "Linux",
};
