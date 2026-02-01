import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { episodes } from "@/lib/content";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return episodes.map((episode) => ({ slug: episode.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const episode = episodes.find((item) => item.slug === params.slug);
  if (!episode) return {};
  return {
    title: episode.title,
    description: episode.summary,
  };
}

export default function EpisodeDetailPage({ params }: PageProps) {
  const episode = episodes.find((item) => item.slug === params.slug);
  if (!episode) notFound();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">
          Bolum
        </p>
        <h1 className="font-display text-3xl text-white md:text-4xl">
          {episode.title}
        </h1>
        <p className="text-sm text-white/70">{episode.date}</p>
      </header>
      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-sm text-white/80">
        <p>{episode.summary}</p>
        <p className="mt-4">
          Bolum ozeti, oyun tablolarii, konsey notlari ve performans grafikleri bu
          alanda yayinlanacak.
        </p>
      </section>
    </div>
  );
}
