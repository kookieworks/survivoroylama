import Link from "next/link";
import { navLinks } from "@/lib/content";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(10,13,19,0.92)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-white"
        >
          <span className="font-display text-2xl tracking-[0.04em] uppercase">
            {site.name}
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-[var(--sand)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/polls"
          className="rounded-full border border-white/15 bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110 shadow-[0_8px_24px_rgba(217,119,43,0.35)]"
        >
          Gunun Anketi
        </Link>
      </div>
    </header>
  );
}
