import { getApiBaseUrl } from "@/lib/api-url";

export interface PlanPricing {
  id: string;
  name: string;
  type: "free" | "pro" | "enterprise" | string;
  original_price_per_seat: number;
  discounted_price_per_seat: number;
  discount_percentage: number;
  min_seats: number;
  max_seats: number;
  included_seats: number;
  currency: string;
  billing_period: "monthly" | "yearly" | string;
  features: string[];
}

interface ApiEnvelope<T> {
  request_id: string;
  msg: string;
  data: T;
}

export async function getPlans(): Promise<PlanPricing[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/v1/platform/plans`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiEnvelope<PlanPricing[]>;
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
}

export async function fetchPlansViaProxy(): Promise<PlanPricing[]> {
  try {
    const res = await fetch("/api/v1/platform/plans", {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiEnvelope<PlanPricing[]>;
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
}

export function formatPlanPrice(amount: number, currency = "IDR"): string {
  const safeCurrency = (currency || "IDR").toUpperCase();
  if (safeCurrency === "IDR") {
    const formatted = new Intl.NumberFormat("id-ID", {
      maximumFractionDigits: 0,
    }).format(amount);
    return `Rp ${formatted}`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: safeCurrency,
    maximumFractionDigits: 0,
  }).format(amount);
}
