import { getApiBaseUrl } from "@/lib/api-url";

export interface PlanPricing {
  id: string;
  plan_id: string;
  billing_period: "monthly" | "yearly" | string;
  duration_days: number;
  original_price_per_seat: number;
  discounted_price_per_seat: number;
  discount_percentage: number;
  currency: string;
}

export interface Plan {
  id: string;
  product?: "api" | "db" | string;
  products?: string[];
  name: string;
  type: "free" | "pro" | "all" | "enterprise" | string;
  min_seats: number;
  max_seats: number;
  included_seats: number;
  features: string[];
  pricings: PlanPricing[];
}

interface ApiEnvelope<T> {
  request_id: string;
  msg: string;
  data: T;
}

export async function getPlans(): Promise<Plan[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/v1/platform/plans`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiEnvelope<Plan[]>;
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
}

export async function fetchPlansViaProxy(): Promise<Plan[]> {
  try {
    const res = await fetch("/api/v1/platform/plans", {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiEnvelope<Plan[]>;
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
}

const CURRENCY_ALIASES: Record<string, string> = {
  ID: "IDR",
  RP: "IDR",
};

export function formatPlanPrice(amount: number, currency = "IDR"): string {
  const rawCurrency = (currency || "IDR").trim().toUpperCase();
  const safeCurrency = CURRENCY_ALIASES[rawCurrency] ?? rawCurrency;
  if (safeCurrency === "IDR") {
    const formatted = new Intl.NumberFormat("id-ID", {
      maximumFractionDigits: 0,
    }).format(amount);
    return `Rp ${formatted}`;
  }
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: safeCurrency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    const formatted = new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 0,
    }).format(amount);
    return `${safeCurrency} ${formatted}`;
  }
}
