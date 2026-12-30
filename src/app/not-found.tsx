import Link from "next/link";
import type { Metadata } from "next";
import { RootDocument } from "@/components/RootDocument";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Koda",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <RootDocument lang="en">
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-24 text-center">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-blue-600">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or
          no longer exists.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Back to home
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Documentation
          </Link>
          <Link
            href="/koda-api"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Koda API
          </Link>
        </div>
      </main>
    </RootDocument>
  );
}
