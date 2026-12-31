"use client";

import { useEffect, useMemo, useState } from "react";
import { LuArrowRight, LuBuilding2, LuCheck, LuSparkles, LuTerminal } from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";
import { Badge, Button, Card } from "@/components/ui";
import { fetchPlansViaProxy, formatPlanPrice, type Plan, type PlanPricing } from "@/lib/plans";
import { fetchProductsViaProxy, resolveProductCode, type Product } from "@/lib/products";

type BillingCycle = "monthly" | "yearly";

const EMPTY_PLANS: Plan[] = [];
const EMPTY_PRODUCTS: Product[] = [];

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

export function PricingSection({
  plans: initialPlans = EMPTY_PLANS,
  products: initialProducts = EMPTY_PRODUCTS,
}: {
  plans?: Plan[];
  products?: Product[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const filterApi = (list: Plan[], catalog: Product[]) =>
    list.filter((item) => {
      if (!item.product_id) return true;
      const code = resolveProductCode(item.product_id, catalog).trim().toLowerCase();
      return code === "api" || code === "koda-api" || code === "koda_api";
    });

  const [allPlans, setAllPlans] = useState<Plan[]>(initialPlans);
  const plans = useMemo(() => filterApi(allPlans, products), [allPlans, products]);
  const [isLoading, setIsLoading] = useState<boolean>(initialPlans.length === 0);
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const { locale, t } = useLanguage();
  const p = t.home.pricing;

  useEffect(() => {
    if (initialProducts.length > 0) {
      setProducts(initialProducts);
      return;
    }
    let cancelled = false;
    void fetchProductsViaProxy().then((fetched) => {
      if (!cancelled && fetched.length > 0) {
        setProducts(fetched);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [initialProducts]);

  useEffect(() => {
    if (initialPlans.length > 0) {
      setAllPlans(initialPlans);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    void fetchPlansViaProxy()
      .then((fetched) => {
        if (!cancelled) {
          setAllPlans(fetched);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [initialPlans]);

  const hasProBillingToggle = useMemo(() => {
    const proPlan = plans.find((item) => item.type === "pro");
    const pricings = proPlan?.pricings ?? [];
    const hasMonthly = pricings.some((pr) => pr.billing_period !== "yearly");
    const hasYearly = pricings.some((pr) => pr.billing_period === "yearly");
    return hasMonthly && hasYearly;
  }, [plans]);

  const alternateProPricing = useMemo<PlanPricing | null>(() => {
    if (!hasProBillingToggle) return null;
    const proPlan = plans.find((item) => item.type === "pro");
    const pricings = proPlan?.pricings ?? [];
    return (
      pricings.find((pr) =>
        billing === "yearly" ? pr.billing_period !== "yearly" : pr.billing_period === "yearly"
      ) ?? null
    );
  }, [plans, billing, hasProBillingToggle]);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-20 border-t border-blue-100 bg-linear-to-b from-white to-blue-50/40 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="blue" className="bg-blue-100 px-3 py-1 text-xs ring-0">
            {p.badge}
          </Badge>
          <h2
            id="pricing-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            {p.title}
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">{p.subtitle}</p>

          {hasProBillingToggle ? (
            <div className="mt-7 inline-flex items-center rounded-xl border border-blue-200 bg-white p-1 shadow-xs">
              <Button
                variant={billing === "monthly" ? "primary" : "ghost"}
                size="md"
                onClick={() => setBilling("monthly")}
                aria-pressed={billing === "monthly"}
                className={`rounded-lg py-2 text-xs font-semibold sm:text-sm ${
                  billing === "monthly"
                    ? "shadow-xs"
                    : "hover:bg-transparent hover:text-primary"
                }`}
              >
                {p.monthly}
              </Button>
              <Button
                variant={billing === "yearly" ? "primary" : "ghost"}
                size="md"
                onClick={() => setBilling("yearly")}
                aria-pressed={billing === "yearly"}
                className={`rounded-lg py-2 text-xs font-semibold sm:text-sm ${
                  billing === "yearly"
                    ? "shadow-xs"
                    : "hover:bg-transparent hover:text-primary"
                }`}
              >
                <span>{p.yearly}</span>
                <Badge
                  variant={billing === "yearly" ? "blue" : "emerald"}
                  className={`px-2 py-0.5 text-2xs font-bold ring-0 ${
                    billing === "yearly"
                      ? "bg-white/20 text-white"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {p.saveBadge}
                </Badge>
              </Button>
            </div>
          ) : null}
        </div>

        {isLoading ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <Card
                key={idx}
                className="h-96 animate-pulse border-blue-100 shadow-none"
              >
                <div className="h-6 w-32 rounded-sm bg-slate-100" />
                <div className="mt-6 h-10 w-40 rounded-sm bg-slate-100" />
                <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                  <div className="h-4 w-full rounded-sm bg-slate-100" />
                  <div className="h-4 w-5/6 rounded-sm bg-slate-100" />
                  <div className="h-4 w-4/6 rounded-sm bg-slate-100" />
                </div>
              </Card>
            ))}
          </div>
        ) : plans.length === 0 ? (
          <Card className="mt-10 border-blue-100 p-8 text-center text-sm text-slate-500 shadow-none">
            {locale === "id"
              ? "Daftar harga belum tersedia saat ini. Silakan coba beberapa saat lagi."
              : "Pricing plans are currently unavailable. Please try again shortly."}
          </Card>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
            {plans.map((plan) => {
              const Icon = getPlanIcon(plan.type);
              const isPro = plan.type === "pro";
              const pricings = plan.pricings ?? [];
              const activePricing: PlanPricing =
                (isPro && hasProBillingToggle
                  ? pricings.find((pr) =>
                      billing === "yearly"
                        ? pr.billing_period === "yearly"
                        : pr.billing_period !== "yearly"
                    )
                  : pricings[0]) ?? {
                  id: `${plan.id}_default`,
                  plan_id: plan.id,
                  billing_period: "monthly",
                  duration_days: 30,
                  original_price_per_seat: 0,
                  discounted_price_per_seat: 0,
                  discount_percentage: 0,
                  currency: "IDR",
                };
              const isFree = plan.type === "free" || activePricing.discounted_price_per_seat <= 0;
              const isEnterprise = plan.type === "enterprise";
              const hasDiscount =
                activePricing.original_price_per_seat > activePricing.discounted_price_per_seat &&
                activePricing.discount_percentage > 0;

              const periodLabel = isFree
                ? `/ ${p.plans.free.period}`
                : isEnterprise
                  ? p.plans.enterprise.period
                  : activePricing.billing_period === "yearly"
                    ? p.plans.pro.yearly.period
                    : p.plans.pro.monthly.period;

              const badgeLabel = isPro
                ? p.plans.pro.badge
                : isEnterprise
                  ? p.plans.enterprise.badge
                  : p.plans.free.badge;

              const description = isPro
                ? p.plans.pro.description
                : isEnterprise
                  ? p.plans.enterprise.description
                  : p.plans.free.description;

              const ctaLabel = isPro
                ? p.plans.pro.cta
                : isEnterprise
                  ? p.plans.enterprise.cta
                  : p.plans.free.cta;

              const seatNote =
                plan.min_seats > 0
                  ? locale === "id"
                    ? `Minimal ${plan.min_seats} seat${plan.max_seats > 0 ? ` (hingga ${plan.max_seats.toLocaleString("id-ID")} seat)` : ""}`
                    : `Minimum ${plan.min_seats} seats${plan.max_seats > 0 ? ` (up to ${plan.max_seats.toLocaleString("en-US")} seats)` : ""}`
                  : null;

              return (
                <Card
                  key={plan.id}
                  padded={false}
                  className={`flex flex-col justify-between p-6 transition sm:p-7 ${
                    isPro
                      ? "border-2 border-blue-500 shadow-xl shadow-blue-600/10 ring-4 ring-blue-500/10"
                      : "border-blue-100 shadow-xs hover:border-blue-200 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2">
                        <div
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                            isPro
                              ? "bg-primary text-white shadow-xs"
                              : isEnterprise
                                ? "bg-blue-50 text-blue-700"
                                : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                      </div>
                      <Badge
                        variant={isPro || isEnterprise ? "blue" : "slate"}
                        className={`ring-0 ${
                          isPro
                            ? "bg-primary text-white shadow-xs"
                            : isEnterprise
                              ? "bg-blue-50 text-blue-700"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {badgeLabel}
                      </Badge>
                    </div>

                    <div className="mt-5">
                      {hasDiscount ? (
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-400 line-through">
                            {formatPlanPrice(activePricing.original_price_per_seat, activePricing.currency)}
                          </span>
                          <Badge variant="emerald" className="bg-emerald-100 px-2 py-0.5 font-bold ring-0">
                            {locale === "id"
                              ? `DISKON ${Math.round(activePricing.discount_percentage)}%`
                              : `${Math.round(activePricing.discount_percentage)}% OFF`}
                          </Badge>
                        </div>
                      ) : null}

                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                          {formatPlanPrice(activePricing.discounted_price_per_seat, activePricing.currency)}
                        </span>
                        <span className="text-sm font-medium text-slate-500">{periodLabel}</span>
                      </div>

                      {seatNote ? (
                        <p className="mt-1 text-xs font-medium text-slate-500">{seatNote}</p>
                      ) : null}

                      {isPro && alternateProPricing ? (
                        <p className="mt-1 text-xs font-medium text-slate-500">
                          {locale === "id" ? "Atau " : "Or "}
                          {formatPlanPrice(
                            alternateProPricing.discounted_price_per_seat,
                            alternateProPricing.currency
                          )}{" "}
                          {alternateProPricing.billing_period === "yearly"
                            ? `${p.plans.pro.yearly.period} (${p.saveBadge})`
                            : p.plans.pro.monthly.period}
                        </p>
                      ) : null}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>

                    <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6 text-sm text-slate-700">
                      {(plan.features ?? []).map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <LuCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#download"
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                      isPro
                        ? "bg-primary text-white shadow-md shadow-blue-600/25 hover:bg-blue-700"
                        : isEnterprise
                          ? "border border-blue-200 bg-slate-50 text-slate-800 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
                          : "border border-blue-200 bg-white text-blue-700 hover:border-blue-400 hover:bg-blue-50"
                    }`}
                  >
                    {ctaLabel}
                    <LuArrowRight className="h-4 w-4" />
                  </a>
                </Card>
              );
            })}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-slate-500">{p.note}</p>
      </div>
    </section>
  );
}
