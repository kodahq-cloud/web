"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { KodaLogoMark } from "@/components/KodaLogo";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const prefix = locale === "id" ? "/id" : "";

  return (
    <header className="sticky top-0 z-40 border-b border-blue-100 bg-white/90 text-slate-900 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href={prefix || "/"}
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >
          <KodaLogoMark className="h-9 w-9" />
          <span className="text-lg font-bold tracking-tight text-slate-900">koda</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 py-2 transition hover:text-blue-600"
            >
              {t.nav.products}
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {productsOpen ? (
              <div className="absolute left-0 top-full w-72 pt-2">
                <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  <Link
                    href={`${prefix}/koda-api`}
                    onClick={() => setProductsOpen(false)}
                    className="flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-blue-50/70"
                  >
                    <Image
                      src="/logo.png"
                      alt="Koda API"
                      width={32}
                      height={32}
                      className="mt-0.5 h-8 w-8 shrink-0 rounded-lg"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                        Koda API
                        <span className="font-mono text-[10px] text-blue-600">/koda-api</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        API testing, mocking &amp; specs
                      </p>
                    </div>
                  </Link>
                  <Link
                    href={`${prefix}/koda-db`}
                    onClick={() => setProductsOpen(false)}
                    className="flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-emerald-50/70"
                  >
                    <Image
                      src="/koda-db-logo.png"
                      alt="Koda DB"
                      width={32}
                      height={32}
                      className="mt-0.5 h-8 w-8 shrink-0 rounded-lg"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                        Koda DB
                        <span className="font-mono text-[10px] text-emerald-600">/koda-db</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        11-engine SQL &amp; NoSQL Studio
                      </p>
                    </div>
                  </Link>
                  <Link
                    href={`${prefix}/#koda-term`}
                    onClick={() => setProductsOpen(false)}
                    className="flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-sky-50/70"
                  >
                    <Image
                      src="/koda-term-logo.png"
                      alt="Koda Term"
                      width={32}
                      height={32}
                      className="mt-0.5 h-8 w-8 shrink-0 rounded-lg"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                        Koda Term
                        <span className="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[10px] text-sky-700">
                          On Going
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        Native SSH &amp; terminal workspace
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          <Link href={`${prefix}/blog`} className="transition hover:text-blue-600">
            {t.nav.blog}
          </Link>

          <Link href={`${prefix}/pricing`} className="transition hover:text-blue-600">
            {t.nav.pricing}
          </Link>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-blue-200 bg-slate-50 p-0.5 text-[11px] font-semibold"
          >
            <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-slate-400 sm:block" />
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded-md px-2 py-1 transition ${
                locale === "en"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-blue-600"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              className={`rounded-md px-2 py-1 transition ${
                locale === "id"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-blue-600"
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-white text-slate-700 transition hover:bg-blue-50 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-blue-100 bg-white px-4 pb-4 pt-2 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href={`${prefix}/koda-api`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
            >
              Koda API (/koda-api)
            </Link>
            <Link
              href={`${prefix}/koda-db`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-emerald-600 hover:bg-emerald-50"
            >
              Koda DB (/koda-db)
            </Link>
            <Link
              href={`${prefix}/blog`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
            >
              {t.nav.blog}
            </Link>
            <Link
              href={`${prefix}/pricing`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
            >
              {t.nav.pricing}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
