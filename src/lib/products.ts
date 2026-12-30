import { getApiBaseUrl } from "@/lib/api-url";

export interface Product {
  id?: string;
  code: string;
  slug: string;
  name: string;
  description: string;
  path: string;
  status: "active" | "beta" | "coming_soon" | "inactive" | string;
  is_hidden: boolean;
  aliases?: string[];
  sort_order: number;
}

interface ApiEnvelope<T> {
  request_id: string;
  msg: string;
  data: T;
}

export type ProductAccent = "blue" | "emerald" | "sky";

export interface ProductPresentation {
  logo: string;
  accent: ProductAccent;
}

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/v1/platform/products`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiEnvelope<Product[]>;
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
}

export async function fetchProductsViaProxy(): Promise<Product[]> {
  try {
    const res = await fetch("/api/v1/platform/products", {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiEnvelope<Product[]>;
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
}

export function resolveProductCode(rawProduct: string | undefined, products: Product[]): string {
  const key = (rawProduct || "api").trim().toLowerCase();
  for (const product of products) {
    const id = (product.id ?? "").trim().toLowerCase();
    const code = product.code.trim().toLowerCase();
    const slug = product.slug.trim().toLowerCase();
    const aliases = (product.aliases ?? []).map((a) => a.trim().toLowerCase());
    if ((id && key === id) || key === code || key === slug || aliases.includes(key)) {
      return product.code;
    }
  }
  return key;
}

export function formatProductFallbackName(code: string): string {
  const cleaned = code.trim().replace(/[_-]+/g, " ");
  if (!cleaned) return "Koda";
  return cleaned
    .split(/\s+/)
    .map((part) => {
      if (part.toLowerCase() === "api" || part.toLowerCase() === "db") {
        return part.toUpperCase();
      }
      return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
    })
    .join(" ");
}

export function getProductPresentation(code: string): ProductPresentation {
  const normalized = code.trim().toLowerCase();
  if (normalized === "db" || normalized === "koda-db" || normalized === "koda_db") {
    return { logo: "/koda-db-logo.webp", accent: "emerald" };
  }
  if (normalized === "term" || normalized === "koda-term" || normalized === "koda_term") {
    return { logo: "/koda-term-logo.webp", accent: "sky" };
  }
  if (normalized === "api" || normalized === "koda-api" || normalized === "koda_api") {
    return { logo: "/logo.webp", accent: "blue" };
  }
  return { logo: "/koda-logo.webp", accent: "blue" };
}
