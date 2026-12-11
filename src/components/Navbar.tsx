import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0A0F1D]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Koda API"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg"
          />
          <span className="text-base font-bold tracking-tight text-white">
            Koda <span className="text-blue-400">API</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <Link href="/#features" className="transition hover:text-white">
            Features
          </Link>
          <Link href="/#download" className="transition hover:text-white">
            Download
          </Link>
          <Link href="/versions" className="transition hover:text-white">
            All Versions
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/versions"
            className="hidden rounded-lg border border-slate-700/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white sm:inline-flex"
          >
            Other Versions
          </Link>
          <Link
            href="/#download"
            className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-blue-600/30 transition hover:bg-blue-500"
          >
            Download
          </Link>
        </div>
      </div>
    </header>
  );
}
