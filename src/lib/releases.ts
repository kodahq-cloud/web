export type ReleasePlatform = "windows" | "macos" | "linux";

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

function isInternalDockerUrl(url: string): boolean {
  return /^https?:\/\/(api|localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(url);
}

function getApiBaseUrl(): string {
  const internal = process.env.KODA_API_INTERNAL_URL?.trim();
  const publicUrl = process.env.KODA_API_URL?.trim();
  const onVercel = Boolean(process.env.VERCEL);

  const raw =
    (internal && !(onVercel && isInternalDockerUrl(internal)) ? internal : undefined) ||
    publicUrl ||
    "https://api.kodahq.cloud";
  return raw.replace(/\/+$/, "");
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

export async function fetchLatestReleaseViaProxy(): Promise<ReleaseDetail | null> {
  try {
    const res = await fetch("/api/v1/platform/releases/latest", {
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
  platform?: ReleasePlatform
): Promise<PaginatedReleases> {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safeLimit =
    Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 50) : 10;

  const params = new URLSearchParams({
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

export async function getLatestRelease(): Promise<ReleaseDetail | null> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/v1/platform/releases/latest`, {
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

export async function getPaginatedReleases(
  page = 1,
  limit = 10,
  platform?: ReleasePlatform
): Promise<PaginatedReleases> {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safeLimit =
    Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 50) : 10;

  const params = new URLSearchParams({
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
