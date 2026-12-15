"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const prefix = locale === "id" ? "/id" : "";

  const navLinks = [
    { href: `${prefix}/#why-koda`, label: t.nav.whyKoda },
    { href: `${prefix}/#features`, label: t.nav.features },
    { href: `${prefix}/#pricing`, label: t.nav.pricing },
    { href: `${prefix}/compare`, label: t.nav.compare },
    { href: `${prefix}/docs`, label: t.nav.docs },
    { href: `${prefix}/versions`, label: t.nav.allVersions },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-blue-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href={prefix || "/"}
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2 sm:gap-3"
        >
          <Image
            src="/logo.png"
            alt="Koda API"
            width={34}
            height={34}
            className="h-8 w-8 rounded-lg shadow-sm"
          />
          <span className="text-base font-bold tracking-tight text-slate-900">
            Koda <span className="text-blue-600">API</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-blue-600">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Language Switcher (stored in sessionStorage) */}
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

          <Link
            href={`${prefix}/versions`}
            className="hidden rounded-lg border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-50 sm:inline-flex"
          >
            {t.nav.otherVersions}
          </Link>
          <Link
            href={`${prefix}/#download`}
            className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 sm:px-4 sm:py-1.5"
          >
            {t.nav.downloadBtn}
          </Link>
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
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
