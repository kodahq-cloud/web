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

export async function getPlans(): Promise<PlanPricing[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/v1/platform/plans`, {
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
