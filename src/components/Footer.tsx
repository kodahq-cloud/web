"use client";

import Link from "next/link";
import { KodaLogoMark } from "@/components/KodaLogo";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { locale, t } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";
  const isId = locale === "id";

  return (
    <footer className="border-t border-blue-100 bg-slate-50 text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          {/* Brand & Contact */}
          <div className="max-w-xs space-y-3">
            <Link href={prefix || "/"} className="inline-flex items-center gap-2">
              <KodaLogoMark className="h-7 w-7" />
              <span className="text-base font-semibold text-slate-900">koda</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500">
              {isId
                ? "Tool developer desktop native yang ringan dan local-first."
                : "Lightweight, local-first native desktop developer tools."}
            </p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
              <a
                href="mailto:kodahq.cloud@gmail.com"
                className="whitespace-nowrap transition hover:text-primary"
              >
                kodahq.cloud@gmail.com
              </a>
              <span className="text-slate-300">•</span>
              <span className="whitespace-nowrap">Bandung, Indonesia</span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                {isId ? "Produk" : "Products"}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href={`${prefix}/koda-api`} className="whitespace-nowrap transition hover:text-primary">
                    {t.footer.kodaApi}
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/koda-db`} className="whitespace-nowrap transition hover:text-emerald-600">
                    {t.footer.kodaDb}
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/koda-term`} className="whitespace-nowrap transition hover:text-sky-600">
                    Koda Term
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/pricing`} className="whitespace-nowrap transition hover:text-primary">
                    {t.footer.pricing}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                {isId ? "Sumber Daya" : "Resources"}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href={`${prefix}/blog`} className="whitespace-nowrap transition hover:text-primary">
                    {t.footer.blog}
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/koda-api/docs`} className="whitespace-nowrap transition hover:text-primary">
                    {t.footer.docs}
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/support`} className="whitespace-nowrap transition hover:text-primary">
                    {t.footer.support}
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/privacy`} className="whitespace-nowrap transition hover:text-primary">
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/koda-api/versions`} className="whitespace-nowrap transition hover:text-primary">
                    {t.footer.releaseArchive}
                  </Link>
                </li>
                <li>
                  <a href="/pricing.md" className="whitespace-nowrap transition hover:text-primary">
                    pricing.md
                  </a>
                </li>
                <li>
                  <a href="/llms.txt" className="whitespace-nowrap transition hover:text-primary">
                    llms.txt
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                {t.footer.compare}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href={`${prefix}/koda-api/compare`} className="whitespace-nowrap transition hover:text-primary">
                    Koda API vs Postman
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/koda-db/compare`} className="whitespace-nowrap transition hover:text-emerald-600">
                    Koda DB vs DBeaver
                  </Link>
                </li>
                <li>
                  <Link href={`${prefix}/koda-term/compare`} className="whitespace-nowrap transition hover:text-sky-600">
                    Koda Term vs Termius
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <p className="whitespace-nowrap">
              © 2026 KodaHQ. All rights reserved.
            </p>
            <span className="text-slate-300">•</span>
            <Link href={`${prefix}/terms`} className="whitespace-nowrap transition hover:text-primary">
              {isId ? "Syarat & Ketentuan" : "Terms of Service"}
            </Link>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200 bg-white px-3 py-1 text-micro font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            All Systems Operational
          </span>
        </div>
      </div>
    </footer>
  );
}
