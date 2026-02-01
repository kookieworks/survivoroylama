import Link from "next/link";
import type { Metadata } from "next";
import { contestants } from "@/lib/content";

export const metadata: Metadata = {
  title: "Yarismacilar",
  description: "Yarismaci profilleri ve haftalik performans endeksleri.",
};

export default function ContestantsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-3xl text-white">Yarismacilar</h1>
        <p className="text-sm text-white/70">
          Profil sayfalari, trendler ve haftalik performans notlari.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {contestants.map((contestant) => (
          <Link
            key={contestant.slug}
            href={`/contestants/${contestant.slug}`}
            className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition hover:border-white/30"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">
              {contestant.trend}
            </p>
            <h2 className="mt-3 text-lg font-semibold text-white">
              {contestant.name}
            </h2>
            <p className="mt-2 text-sm text-white/70">{contestant.bio}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
