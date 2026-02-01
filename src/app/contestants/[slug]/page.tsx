import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contestants } from "@/lib/content";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return contestants.map((contestant) => ({ slug: contestant.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const contestant = contestants.find((item) => item.slug === params.slug);
  if (!contestant) return {};
  return {
    title: contestant.name,
    description: contestant.bio,
  };
}

export default function ContestantDetailPage({ params }: PageProps) {
  const contestant = contestants.find((item) => item.slug === params.slug);
  if (!contestant) notFound();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">
          Trend: {contestant.trend}
        </p>
        <h1 className="font-display text-3xl text-white md:text-4xl">
          {contestant.name}
        </h1>
        <p className="text-sm text-white/70">{contestant.bio}</p>
      </header>
      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="font-display text-xl text-white">Haftalik Not</h2>
        <p className="mt-3 text-sm text-white/70">{contestant.spotlight}</p>
      </section>
      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="font-display text-xl text-white">Sosyal Nabiz</h2>
        <p className="mt-3 text-sm text-white/70">
          Hashtag ve etkilessim verilerine dayali trend grafikleri burada
          gosterilecek.
        </p>
      </section>
    </div>
  );
}
