"use client";

import Link from "next/link";
import { KodaLogoMark } from "@/components/KodaLogo";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { locale, t } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";

  return (
    <footer className="border-t border-blue-100 bg-slate-50 py-8 text-slate-600 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-sm sm:flex-row sm:px-6 sm:text-left">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
            <Link href={prefix || "/"} className="flex items-center gap-2">
              <KodaLogoMark className="h-7 w-7" />
              <span className="font-semibold text-slate-900">koda</span>
            </Link>
            <span className="hidden text-slate-300 sm:inline">•</span>
            <span className="text-xs text-slate-500 sm:text-sm sm:text-slate-600">
              © 2026 KodaHQ. All rights reserved.
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Systems Operational
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-500 sm:justify-start">
            <a
              href="mailto:kodahq.cloud@gmail.com"
              className="transition hover:text-blue-600"
            >
              kodahq.cloud@gmail.com
            </a>
            <span className="text-slate-300">•</span>
            <span>Bandung, Indonesia</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link href={`${prefix}/koda-api`} className="py-1 transition hover:text-blue-600">
            {t.footer.kodaApi}
          </Link>
          <Link href={`${prefix}/koda-db`} className="py-1 transition hover:text-emerald-600">
            {t.footer.kodaDb}
          </Link>
          <Link href={`${prefix}/koda-term`} className="py-1 transition hover:text-sky-600">
            Koda Term
          </Link>
          <Link href={`${prefix}/blog`} className="py-1 transition hover:text-blue-600">
            {t.footer.blog}
          </Link>
          <Link href={`${prefix}/pricing`} className="py-1 transition hover:text-blue-600">
            {t.footer.pricing}
          </Link>
          <Link href={`${prefix}/koda-api/compare`} className="py-1 transition hover:text-blue-600">
            {t.footer.compare}
          </Link>
          <Link href={`${prefix}/koda-api/versions`} className="py-1 transition hover:text-blue-600">
            {t.footer.releaseArchive}
          </Link>
          <Link href={`${prefix}/koda-api/docs`} className="py-1 transition hover:text-blue-600">
            {t.footer.docs}
          </Link>
          <a href="/pricing.md" className="py-1 transition hover:text-blue-600">
            pricing.md
          </a>
          <a href="/llms.txt" className="py-1 transition hover:text-blue-600">
            llms.txt
          </a>
        </div>
      </div>
    </footer>
  );
}
