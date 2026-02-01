import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { polls } from "@/lib/content";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return polls.map((poll) => ({ slug: poll.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const poll = polls.find((item) => item.slug === params.slug);
  if (!poll) return {};
  return {
    title: poll.question,
    description: "Gunluk anket ve canli oy sonuclari.",
  };
}

export default function PollDetailPage({ params }: PageProps) {
  const poll = polls.find((item) => item.slug === params.slug);
  if (!poll) notFound();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">
          Anket
        </p>
        <h1 className="font-display text-3xl text-white md:text-4xl">
          {poll.question}
        </h1>
        <p className="text-sm text-white/70">Kapanis: {poll.closesAt}</p>
      </header>
      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <div className="grid gap-3">
          {poll.options.map((option) => (
            <button
              key={option}
              className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-left text-sm text-white transition hover:border-white/40"
            >
              {option}
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/50">
          Oylama ornek arayuzdur. Gercek oy verisi eklenmeden once guvenlik ve
          rate-limit kurallari belirlenecek.
        </p>
      </section>
    </div>
  );
}
