"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuChevronDown, LuGlobe, LuMenu, LuX } from "react-icons/lu";
import { KodaLogoMark } from "@/components/KodaLogo";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const prefix = locale === "id" ? "/id" : "";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/75 text-slate-900 shadow-[0_1px_24px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href={prefix || "/"}
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-blue-50 to-indigo-50 ring-1 ring-blue-100/80 transition group-hover:scale-105">
            <KodaLogoMark className="h-7 w-7" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">koda</span>
        </Link>

        <nav className="hidden items-center gap-1.5 text-sm font-medium text-slate-600 md:flex">
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 transition hover:bg-slate-100/80 hover:text-slate-900"
            >
              {t.nav.products}
              <LuChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {productsOpen ? (
              <div className="absolute left-0 top-full w-72 pt-2.5">
                <div className="rounded-2xl border border-slate-200/70 bg-white/95 p-2 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-900/5 backdrop-blur-xl">
                  <Link
                    href={`${prefix}/koda-api`}
                    onClick={() => setProductsOpen(false)}
                    className="flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-blue-50/80"
                  >
                    <Image
                      src="/logo.webp"
                      alt="Koda API"
                      width={32}
                      height={32}
                      className="mt-0.5 h-8 w-8 shrink-0 rounded-xl shadow-xs ring-1 ring-blue-100"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                        Koda API
                        <span className="font-mono text-2xs text-primary">/koda-api</span>
                      </div>
                      <p className="mt-0.5 text-micro text-slate-500">
                        API testing, mocking &amp; specs
                      </p>
                    </div>
                  </Link>
                  <Link
                    href={`${prefix}/koda-db`}
                    onClick={() => setProductsOpen(false)}
                    className="flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-emerald-50/80"
                  >
                    <Image
                      src="/koda-db-logo.webp"
                      alt="Koda DB"
                      width={32}
                      height={32}
                      className="mt-0.5 h-8 w-8 shrink-0 rounded-xl shadow-xs ring-1 ring-emerald-100"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                        Koda DB
                        <span className="font-mono text-2xs text-emerald-600">/koda-db</span>
                      </div>
                      <p className="mt-0.5 text-micro text-slate-500">
                        11-engine SQL &amp; NoSQL Studio
                      </p>
                    </div>
                  </Link>
                  <Link
                    href={`${prefix}/koda-term`}
                    onClick={() => setProductsOpen(false)}
                    className="flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-sky-50/80"
                  >
                    <Image
                      src="/koda-term-logo.webp"
                      alt="Koda Term"
                      width={32}
                      height={32}
                      className="mt-0.5 h-8 w-8 shrink-0 rounded-xl shadow-xs ring-1 ring-sky-100"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                        Koda Term
                        <span className="font-mono text-2xs text-sky-600">/koda-term</span>
                      </div>
                      <p className="mt-0.5 text-micro text-slate-500">
                        Native SSH &amp; terminal workspace
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          <Link
            href={`${prefix}/blog`}
            className="rounded-full px-3.5 py-1.5 transition hover:bg-slate-100/80 hover:text-slate-900"
          >
            {t.nav.blog}
          </Link>

          <Link
            href={`${prefix}/pricing`}
            className="rounded-full px-3.5 py-1.5 transition hover:bg-slate-100/80 hover:text-slate-900"
          >
            {t.nav.pricing}
          </Link>

          <Link
            href={`${prefix}/support`}
            className="rounded-full px-3.5 py-1.5 transition hover:bg-slate-100/80 hover:text-slate-900"
          >
            {t.nav.support}
          </Link>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-full border border-slate-200/80 bg-slate-100/80 p-0.5 text-micro font-semibold"
          >
            <LuGlobe className="ml-2 mr-1 hidden h-3.5 w-3.5 text-slate-400 sm:block" />
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded-full px-2.5 py-1 transition ${
                locale === "en"
                  ? "bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-xs shadow-blue-600/20"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              className={`rounded-full px-2.5 py-1 transition ${
                locale === "id"
                  ? "bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-xs shadow-blue-600/20"
                  : "text-slate-600 hover:text-slate-900"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/90 text-slate-700 shadow-xs transition hover:bg-slate-50 md:hidden"
          >
            {mobileOpen ? <LuX className="h-5 w-5" /> : <LuMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-slate-200/70 bg-white/95 px-4 pb-4 pt-2 shadow-xl shadow-slate-900/10 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href={`${prefix}/koda-api`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-primary transition hover:bg-blue-50/80"
            >
              Koda API (/koda-api)
            </Link>
            <Link
              href={`${prefix}/koda-db`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-emerald-600 transition hover:bg-emerald-50/80"
            >
              Koda DB (/koda-db)
            </Link>
            <Link
              href={`${prefix}/koda-term`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-sky-600 transition hover:bg-sky-50/80"
            >
              Koda Term (/koda-term)
            </Link>
            <Link
              href={`${prefix}/blog`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100/80 hover:text-slate-900"
            >
              {t.nav.blog}
            </Link>
            <Link
              href={`${prefix}/pricing`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100/80 hover:text-slate-900"
            >
              {t.nav.pricing}
            </Link>
            <Link
              href={`${prefix}/support`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100/80 hover:text-slate-900"
            >
              {t.nav.support}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
