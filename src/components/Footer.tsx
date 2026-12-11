import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-blue-100 bg-slate-50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-600 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="Koda API" width={24} height={24} className="h-6 w-6 rounded-md" />
          <span className="font-semibold text-slate-900">Koda API</span>
          <span className="text-slate-300">•</span>
          <span>Unified API Development, Mocking &amp; Testing Suite</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/#features" className="transition hover:text-blue-600">
            Features
          </Link>
          <Link href="/#download" className="transition hover:text-blue-600">
            Download
          </Link>
          <Link href="/versions" className="transition hover:text-blue-600">
            Release Archive
          </Link>
        </div>
      </div>
    </footer>
  );
}
