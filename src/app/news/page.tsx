import Link from "next/link";
import type { Metadata } from "next";
import { newsItems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Haberler",
  description: "Survivor Turkiye gundemindeki tum gelismeler ve bolum ozeti haberleri.",
};

export default function NewsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-3xl text-white">Haberler</h1>
        <p className="text-sm text-white/70">
          Bolum ozetleri, konsey gelismeleri ve performans raporlari.
        </p>
      </header>
      <div className="grid gap-4">
        {newsItems.map((item) => (
          <Link
            key={item.slug}
            href={`/news/${item.slug}`}
            className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition hover:border-white/30"
          >
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>{item.category}</span>
              <span>{item.date}</span>
            </div>
            <h2 className="mt-3 text-lg font-semibold text-white">
              {item.title}
            </h2>
            <p className="mt-2 text-sm text-white/70">{item.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
