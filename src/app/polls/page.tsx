import Link from "next/link";
import type { Metadata } from "next";
import { polls } from "@/lib/content";

export const metadata: Metadata = {
  title: "Anketler",
  description: "Gunluk ve bolumluk anketler, canli oylama sonuclari.",
};

export default function PollsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-3xl text-white">Anketler</h1>
        <p className="text-sm text-white/70">
          Gunluk anketler ile favorileri ve tahminleri takip et.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {polls.map((poll) => (
          <Link
            key={poll.slug}
            href={`/polls/${poll.slug}`}
            className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition hover:border-white/30"
          >
            <p className="text-xs text-white/50">Kapanis: {poll.closesAt}</p>
            <h2 className="mt-3 text-lg font-semibold text-white">
              {poll.question}
            </h2>
            <p className="mt-2 text-sm text-white/70">
              {poll.options.join(" • ")}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
