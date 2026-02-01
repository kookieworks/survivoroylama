import Link from "next/link";
import type { Metadata } from "next";
import { episodes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Bolumler",
  description: "Survivor Turkiye bolum arsivi ve bolum ozetleri.",
};

export default function EpisodesPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-3xl text-white">Bolumler</h1>
        <p className="text-sm text-white/70">
          Bolum ozetleri, kritik anlar ve oyun sonuclari.
        </p>
      </header>
      <div className="grid gap-4">
        {episodes.map((episode) => (
          <Link
            key={episode.slug}
            href={`/episodes/${episode.slug}`}
            className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition hover:border-white/30"
          >
            <p className="text-xs text-white/50">{episode.date}</p>
            <h2 className="mt-3 text-lg font-semibold text-white">
              {episode.title}
            </h2>
            <p className="mt-2 text-sm text-white/70">{episode.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
