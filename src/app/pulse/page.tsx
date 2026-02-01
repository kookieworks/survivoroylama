import type { Metadata } from "next";
import { contestants } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sosyal Nabiz",
  description:
    "Hashtag ve etkilessim verilerinden uretilen gunluk ve haftalik nabiz endeksi.",
};

export default function PulsePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-3xl text-white">Sosyal Nabiz</h1>
        <p className="text-sm text-white/70">
          Hashtag ve etkilessim verilerinden olusan trend grafigi.
        </p>
      </header>
      <section className="grid gap-4 md:grid-cols-2">
        {contestants.map((contestant) => (
          <div
            key={contestant.slug}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">
              {contestant.name}
            </p>
            <p className="mt-3 text-2xl font-semibold text-white">
              {contestant.trend === "yukselis" ? "+12" : "-4"}%
            </p>
            <p className="mt-2 text-sm text-white/70">
              Son 7 gunde etkilessim degisimi
            </p>
          </div>
        ))}
      </section>
      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="font-display text-xl text-white">Metodoloji</h2>
        <p className="mt-3 text-sm text-white/70">
          Nabiz endeksi; hashtag hacmi, etkilessim oranlari ve tekrarli paylasim
          filtreleri ile olusturulur. Ham tweet metinleri yerine ozet ve trend
          istatistikleri kullanilir.
        </p>
      </section>
    </div>
  );
}
