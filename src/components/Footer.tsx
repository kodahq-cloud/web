import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070B16] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-200">Koda API</span>
          <span>•</span>
          <span>Unified API Development, Mocking &amp; Testing Suite</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/#features" className="transition hover:text-slate-200">
            Features
          </Link>
          <Link href="/#download" className="transition hover:text-slate-200">
            Download
          </Link>
          <Link href="/versions" className="transition hover:text-slate-200">
            Release Archive
          </Link>
        </div>
      </div>
    </footer>
  );
}
