"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuBuilding2, LuCheck, LuSparkles, LuTerminal } from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";
import { fetchPlansViaProxy, formatPlanPrice, type Plan, type PlanPricing } from "@/lib/plans";
import {
  fetchProductsViaProxy,
  formatProductFallbackName,
  getProductPresentation,
  resolveProductCode,
  type Product,
  type ProductAccent,
} from "@/lib/products";

type BillingCycle = "monthly" | "yearly";

const ACCENT_STYLES: Record<
  ProductAccent,
  {
    tabActive: string;
    tabHover: string;
    borderHighlight: string;
    badge: string;
    btnPrimary: string;
    iconBg: string;
    check: string;
    logoBorder: string;
    link: string;
  }
> = {
  blue: {
    tabActive: "bg-primary text-white shadow-xs",
    tabHover: "hover:bg-blue-50",
    borderHighlight: "border-primary ring-2 ring-blue-600/15 shadow-md",
    badge: "bg-primary text-white",
    btnPrimary: "bg-primary text-white hover:bg-blue-700 shadow-xs",
    iconBg: "bg-blue-50 text-primary",
    check: "text-primary",
    logoBorder: "border-blue-200",
    link: "text-primary hover:text-blue-700",
  },
  emerald: {
    tabActive: "bg-emerald-600 text-white shadow-xs",
    tabHover: "hover:bg-emerald-50",
    borderHighlight: "border-emerald-500 ring-2 ring-emerald-500/15 shadow-md",
    badge: "bg-emerald-600 text-white",
    btnPrimary: "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs",
    iconBg: "bg-emerald-50 text-emerald-600",
    check: "text-emerald-600",
    logoBorder: "border-emerald-200",
    link: "text-emerald-600 hover:text-emerald-700",
  },
  sky: {
    tabActive: "bg-sky-600 text-white shadow-xs",
    tabHover: "hover:bg-sky-50",
    borderHighlight: "border-sky-500 ring-2 ring-sky-500/15 shadow-md",
    badge: "bg-sky-600 text-white",
    btnPrimary: "bg-sky-600 text-white hover:bg-sky-700 shadow-xs",
    iconBg: "bg-sky-50 text-sky-600",
    check: "text-sky-600",
    logoBorder: "border-sky-200",
    link: "text-sky-600 hover:text-sky-700",
  },
};

function getPlanIcon(type: string) {
  switch (type) {
    case "pro":
      return LuSparkles;
    case "enterprise":
      return LuBuilding2;
    default:
      return LuTerminal;
  }
}

function resolvePlanPricing(plan: Plan, billing: BillingCycle): PlanPricing | null {
  const pricings = plan.pricings ?? [];
  if (pricings.length === 0) return null;
  if (billing === "yearly") {
    return pricings.find((p) => p.billing_period === "yearly") ?? pricings[0];
  }
  return pricings.find((p) => p.billing_period !== "yearly") ?? pricings[0];
}

function ProductPlanGrid({
  plans,
  billing,
  accent,
  ctaHref,
  isLoading,
  locale,
}: {
  plans: Plan[];
  billing: BillingCycle;
  accent: ProductAccent;
  ctaHref: string;
  isLoading: boolean;
  locale: "en" | "id";
}) {
  const { t } = useLanguage();
  const p = t.home.pricing;
  const isId = locale === "id";
  const styles = ACCENT_STYLES[accent];

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-3">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-slate-50 p-6"
          />
        ))}
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
        {isId ? "Paket harga belum tersedia saat ini." : "No pricing plans available right now."}
      </div>
    );
  }

  const gridCols = plans.length === 2 ? "md:grid-cols-2 max-w-4xl" : "md:grid-cols-3";

  return (
    <div className={`grid gap-6 ${gridCols}`}>
      {plans.map((plan) => {
        const Icon = getPlanIcon(plan.type);
        const pricing = resolvePlanPricing(plan, billing);
        const isPro = plan.type === "pro";
        const isFree = plan.type === "free";
        const isEnterprise = plan.type === "enterprise";
        const alternatePricing =
          isPro && (plan.pricings?.length ?? 0) > 1
            ? (plan.pricings ?? []).find((pr) =>
                billing === "yearly" ? pr.billing_period !== "yearly" : pr.billing_period === "yearly"
              ) ?? null
            : null;

        const amount = pricing?.discounted_price_per_seat ?? 0;
        const original = pricing?.original_price_per_seat ?? 0;
        const currency = pricing?.currency || "IDR";
        const hasDiscount = original > amount && amount > 0;

        const borderHighlight = isPro
          ? styles.borderHighlight
          : "border-slate-200 hover:border-slate-300";

        const btnClass = isPro
          ? styles.btnPrimary
          : "border border-slate-200 bg-white text-slate-800 hover:bg-slate-50";

        return (
          <div
            key={plan.id}
            className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 transition ${borderHighlight}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${styles.iconBg}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                </div>
                {isPro ? (
                  <span className={`rounded-full px-2.5 py-0.5 text-micro font-semibold ${styles.badge}`}>
                    {p.popularBadge}
                  </span>
                ) : null}
              </div>

              <div className="mt-5">
                {hasDiscount ? (
                  <div className="text-xs text-slate-400 line-through">
                    {formatPlanPrice(original, currency)}
                  </div>
                ) : null}
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                    {isFree ? "Rp 0" : formatPlanPrice(amount, currency)}
                  </span>
                  {!isFree ? (
                    <span className="text-xs font-medium text-slate-500">
                      {isEnterprise
                        ? `/ ${isId ? "kursi" : "seat"} / ${billing === "yearly" ? (isId ? "tahun" : "year") : (isId ? "bulan" : "month")}`
                        : `/ ${billing === "yearly" ? (isId ? "tahun" : "year") : (isId ? "bulan" : "month")}`}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {isFree
                    ? (isId ? "Gratis selamanya untuk lokal offline" : "Free forever for local offline use")
                    : isEnterprise
                      ? `${isId ? "Minimal" : "Minimum"} ${plan.min_seats} ${isId ? "kursi" : "seats"}`
                      : billing === "yearly"
                        ? (isId ? "Ditagih tahunan" : "Billed yearly")
                        : (isId ? "Ditagih bulanan" : "Billed monthly")}
                </p>
                {alternatePricing && alternatePricing.discounted_price_per_seat > 0 ? (
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {isId ? "Atau " : "Or "}
                    {formatPlanPrice(alternatePricing.discounted_price_per_seat, alternatePricing.currency)}{" "}
                    {alternatePricing.billing_period === "yearly"
                      ? (isId ? `/ tahun (${p.saveBadge})` : `/ year (${p.saveBadge})`)
                      : (isId ? "/ bulan" : "/ month")}
                  </p>
                ) : null}
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                {(plan.features ?? []).map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <LuCheck className={`mt-0.5 h-4 w-4 shrink-0 ${styles.check}`} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <Link
                href={ctaHref}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${btnClass}`}
              >
                {isFree
                  ? p.plans.free.cta
                  : isEnterprise
                    ? p.plans.enterprise.cta
                    : (isId ? "Mulai Pro" : "Get Pro")}
                <LuArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const EMPTY_PLANS: Plan[] = [];
const EMPTY_PRODUCTS: Product[] = [];

export function PricingPageContent({
  plans: initialPlans = EMPTY_PLANS,
  products: initialProducts = EMPTY_PRODUCTS,
}: {
  plans?: Plan[];
  products?: Product[];
}) {
  const [plans, setPlans] = useState<Plan[]>(initialPlans);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isLoadingPlans, setIsLoadingPlans] = useState<boolean>(initialPlans.length === 0);
  const [isLoadingProducts, setIsLoadingProducts] = useState<boolean>(initialProducts.length === 0);
  const [billing, setBilling] = useState<BillingCycle>("yearly");
  const [productFilter, setProductFilter] = useState<string>("all");
  const { locale } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";
  const isId = locale === "id";

  useEffect(() => {
    if (initialPlans.length > 0) {
      setPlans(initialPlans);
      setIsLoadingPlans(false);
      return;
    }

    let cancelled = false;
    setIsLoadingPlans(true);
    void fetchPlansViaProxy()
      .then((fetched) => {
        if (!cancelled) {
          setPlans(fetched);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoadingPlans(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [initialPlans]);

  useEffect(() => {
    if (initialProducts.length > 0) {
      setProducts(initialProducts);
      setIsLoadingProducts(false);
      return;
    }

    let cancelled = false;
    setIsLoadingProducts(true);
    void fetchProductsViaProxy()
      .then((fetched) => {
        if (!cancelled) {
          setProducts(fetched);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoadingProducts(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [initialProducts]);

  const catalogProducts = useMemo<Product[]>(() => {
    if (products.length > 0) {
      return [...products].sort((a, b) => a.sort_order - b.sort_order);
    }

    // Fallback: derive product entries from plans if catalog endpoint is empty/unavailable.
    const seen = new Set<string>();
    const derived: Product[] = [];
    for (const plan of plans) {
      const code = (plan.product_id || "api").trim().toLowerCase();
      if (seen.has(code)) continue;
      seen.add(code);
      derived.push({
        code,
        slug: code.startsWith("koda-") ? code : `koda-${code}`,
        name: formatProductFallbackName(code.startsWith("koda-") ? code : `koda-${code}`),
        description: "",
        path: code.startsWith("koda-") ? `/${code}` : `/koda-${code}`,
        status: "active",
        is_hidden: false,
        aliases: [code],
        sort_order: derived.length + 1,
      });
    }
    return derived;
  }, [products, plans]);

  const plansByProduct = useMemo(() => {
    const grouped = new Map<string, Plan[]>();
    for (const product of catalogProducts) {
      grouped.set(product.code, []);
    }
    for (const plan of plans) {
      const code = resolveProductCode(plan.product_id ?? undefined, catalogProducts);
      if (!grouped.has(code)) {
        // Only show plans belonging to visible products when catalog is loaded.
        if (products.length > 0) continue;
        grouped.set(code, []);
      }
      grouped.get(code)!.push(plan);
    }
    return grouped;
  }, [catalogProducts, plans, products.length]);

  const activeFilter =
    productFilter === "all" || catalogProducts.some((p) => p.code === productFilter)
      ? productFilter
      : "all";

  const visibleProducts = useMemo(
    () =>
      activeFilter === "all"
        ? catalogProducts
        : catalogProducts.filter((product) => product.code === activeFilter),
    [catalogProducts, activeFilter]
  );

  const isLoading = isLoadingPlans || (isLoadingProducts && catalogProducts.length === 0);

  return (
    <main className="flex-1 bg-white">
      {/* Header + JetBrains Store-Style Controls */}
      <section className="border-b border-slate-200 bg-linear-to-b from-slate-50 via-white to-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {isId ? "Koda Store • Harga & Lisensi" : "Koda Store • Plans & Pricing"}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {isId ? "Paket Simpel untuk Setiap Produk Koda" : "Simple Plans Across Every Koda Tool"}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              {isId
                ? "Gratis untuk penggunaan lokal offline di seluruh produk Koda. Upgrade ke Pro kapan saja untuk sinkronisasi terenkripsi dan fitur penuh."
                : "Free for local-first offline workflows across Koda tools. Upgrade to Pro anytime for encrypted sync and full-stack capabilities."}
            </p>
          </div>

          {/* Store Controls: Dynamic Product Tabs + Billing Switcher */}
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
            <div className="inline-flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setProductFilter("all")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  activeFilter === "all"
                    ? "bg-slate-900 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {isId ? "Semua Produk" : "All Products"}
              </button>
              {catalogProducts.map((product) => {
                const presentation = getProductPresentation(product.code);
                const styles = ACCENT_STYLES[presentation.accent];
                const isActive = activeFilter === product.code;
                return (
                  <button
                    key={product.code}
                    type="button"
                    onClick={() => setProductFilter(product.code)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      isActive
                        ? styles.tabActive
                        : `border border-slate-200 bg-white text-slate-700 ${styles.tabHover}`
                    }`}
                  >
                    <Image
                      src={presentation.logo}
                      alt={product.name}
                      width={16}
                      height={16}
                      className="h-4 w-4 rounded-sm"
                    />
                    {product.name}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center self-start rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-semibold sm:self-auto">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded-lg px-3.5 py-1.5 transition ${
                  billing === "monthly"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {isId ? "Bulanan" : "Monthly"}
              </button>
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 transition ${
                  billing === "yearly"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>{isId ? "Tahunan" : "Yearly"}</span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-2xs font-bold text-emerald-700">
                  {isId ? "Hemat 17%" : "Save 17%"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Pricing Sections */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
          {visibleProducts.length === 0 ? (
            isLoading ? (
              <div className="grid gap-6 md:grid-cols-3">
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-slate-50 p-6"
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
                {isId ? "Produk belum tersedia saat ini." : "No products available right now."}
              </div>
            )
          ) : (
            visibleProducts.map((product, index) => {
              const presentation = getProductPresentation(product.code);
              const styles = ACCENT_STYLES[presentation.accent];
              const productPlans = plansByProduct.get(product.code) ?? [];
              const normalizedPath = product.path
                ? product.path.startsWith("/")
                  ? product.path
                  : `/${product.path}`
                : `/${product.slug}`;
              const exploreHref = `${prefix}${normalizedPath}`;
              const ctaHref = `${exploreHref}#download`;

              return (
                <div
                  key={product.code}
                  className={
                    activeFilter === "all" && index > 0 ? "border-t border-slate-200 pt-14" : ""
                  }
                >
                  <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div className="flex items-center gap-3">
                      <Image
                        src={presentation.logo}
                        alt={product.name}
                        width={40}
                        height={40}
                        className={`h-10 w-10 rounded-xl border ${styles.logoBorder}`}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                            {product.name}
                          </h2>
                          {product.status === "beta" ? (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-2xs font-bold uppercase tracking-wide text-amber-700">
                              Beta
                            </span>
                          ) : product.status === "coming_soon" ? (
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-2xs font-bold uppercase tracking-wide text-slate-600">
                              {isId ? "Segera Hadir" : "Coming Soon"}
                            </span>
                          ) : null}
                        </div>
                        {product.description ? (
                          <p className="text-sm text-slate-600">{product.description}</p>
                        ) : null}
                      </div>
                    </div>
                    <Link
                      href={exploreHref}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold transition ${styles.link}`}
                    >
                      {isId ? `Lihat detail ${product.name}` : `Explore ${product.name}`}
                      <LuArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <ProductPlanGrid
                    plans={productPlans}
                    billing={billing}
                    accent={presentation.accent}
                    ctaHref={ctaHref}
                    isLoading={isLoading}
                    locale={locale}
                  />
                </div>
              );
            })
          )}
        </div>
      </section>
    </main>
  );
}
