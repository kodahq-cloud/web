import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-blue-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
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
          <Link href="/#why-koda" className="transition hover:text-blue-600">
            Why Koda API
          </Link>
          <Link href="/#features" className="transition hover:text-blue-600">
            Features
          </Link>
          <Link href="/#download" className="transition hover:text-blue-600">
            Download
          </Link>
          <Link href="/versions" className="transition hover:text-blue-600">
            All Versions
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/versions"
            className="hidden rounded-lg border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-50 sm:inline-flex"
          >
            Other Versions
          </Link>
          <Link
            href="/#download"
            className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
          >
            Download
          </Link>
        </div>
      </div>
    </header>
  );
}
