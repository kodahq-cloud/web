"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { locale, t } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";

  return (
    <footer className="border-t border-blue-100 bg-slate-50 py-8 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-sm text-slate-600 sm:flex-row sm:px-6 sm:text-left">
        <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2.5">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Koda API" width={24} height={24} className="h-6 w-6 rounded-md" />
            <span className="font-semibold text-slate-900">Koda API</span>
          </div>
          <span className="hidden text-slate-300 sm:inline">•</span>
          <span className="text-xs text-slate-500 sm:text-sm sm:text-slate-600">
            {t.footer.tagline}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link href={`${prefix}/#features`} className="py-1 transition hover:text-blue-600">
            {t.footer.features}
          </Link>
          <Link href={`${prefix}/#pricing`} className="py-1 transition hover:text-blue-600">
            {t.footer.pricing}
          </Link>
          <Link href={`${prefix}/#download`} className="py-1 transition hover:text-blue-600">
            {t.footer.download}
          </Link>
          <Link href={`${prefix}/compare`} className="py-1 transition hover:text-blue-600">
            {t.footer.compare}
          </Link>
          <Link href={`${prefix}/versions`} className="py-1 transition hover:text-blue-600">
            {t.footer.releaseArchive}
          </Link>
          <Link href={`${prefix}/docs`} className="py-1 transition hover:text-blue-600">
            {t.footer.docs}
          </Link>
          <Link href={`${prefix}/#faq`} className="py-1 transition hover:text-blue-600">
            FAQ
          </Link>
          <a
            href="https://github.com/kodahq-cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 transition hover:text-blue-600"
          >
            GitHub
          </a>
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
