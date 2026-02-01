import Link from "next/link";
import { contestants, episodes, newsItems, polls } from "@/lib/content";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="glass grid gap-10 rounded-3xl p-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.2em] text-white/60">
            Survivor Turkiye nabzi
          </p>
          <h1 className="font-display section-title text-4xl font-semibold leading-tight text-white md:text-5xl">
            Haber, performans ve sosyal nabiz tek bir sayfada.
          </h1>
          <p className="text-base text-white/70 md:text-lg">
            Survivor Turkiye bolum gelismeleri, yarismaci profilleri ve sosyal
            veriye dayali haftalik endeksler ile gundemi kacirma.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/news"
              className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-900 transition hover:brightness-110 shadow-[0_10px_30px_rgba(217,119,43,0.35)]"
            >
              Guncel Haberler
            </Link>
            <Link
              href="/pulse"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              Sosyal Nabzi Gor
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          <div className="rounded-2xl border border-white/10 bg-[rgba(19,26,36,0.88)] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              Gunluk Toplam
            </p>
            <p className="mt-2 text-3xl font-semibold text-white">128K</p>
            <p className="mt-2 text-sm text-white/60">
              Sosyal konusulma + anket etkilessimi
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[rgba(19,26,36,0.88)] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              Haftanin Endeksi
            </p>
            <p className="mt-2 text-3xl font-semibold text-white">%62</p>
            <p className="mt-2 text-sm text-white/60">
              Favori trendinde yukselis
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display section-title text-2xl text-white">
              Son Haberler
            </h2>
            <Link href="/news" className="text-sm text-[var(--accent)] hover:text-[var(--accent-strong)]">
              Tum haberler
            </Link>
          </div>
          <div className="grid gap-4">
            {newsItems.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 transition hover:border-white/30"
              >
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>{item.category}</span>
                  <span>{item.readMins} dk okuma</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-white/70">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[rgba(19,26,36,0.9)] to-[rgba(19,26,36,0.55)] p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              Gunun Anketi
            </p>
            <h3 className="mt-3 text-xl font-semibold text-white">
              {polls[0].question}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {polls[0].options.map((option) => (
                <span
                  key={option}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70"
                >
                  {option}
                </span>
              ))}
            </div>
            <Link
              href={`/polls/${polls[0].slug}`}
              className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-slate-900 transition hover:brightness-110 shadow-[0_10px_30px_rgba(217,119,43,0.35)]"
            >
              Oy Vermeye Git
            </Link>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
            <h3 className="font-display text-lg text-white">Sosyal Nabiz</h3>
            <p className="mt-2 text-sm text-white/70">
              Hashtag ve etkilessim verilerinden olusan gunluk trend endeksi.
            </p>
            <Link
              href="/pulse"
              className="mt-4 inline-flex text-sm font-semibold text-[var(--teal)] hover:text-[var(--accent)]"
            >
              Nabzi incele →
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display section-title text-2xl text-white">
              Yarismacilar
            </h2>
            <Link href="/contestants" className="text-sm text-[var(--accent)] hover:text-[var(--accent-strong)]">
              Tum profiller
            </Link>
          </div>
          <div className="mt-6 space-y-4">
            {contestants.map((contestant) => (
              <Link
                key={contestant.slug}
                href={`/contestants/${contestant.slug}`}
                className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4"
              >
                <div>
                  <p className="text-sm text-white/60">Trend</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/40">
                    {contestant.trend}
                  </p>
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-white">
                    {contestant.name}
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    {contestant.spotlight}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display section-title text-2xl text-white">
              Bolum Arsivi
            </h2>
            <Link href="/episodes" className="text-sm text-[var(--accent)] hover:text-[var(--accent-strong)]">
              Tum bolumler
            </Link>
          </div>
          <div className="mt-6 space-y-4">
            {episodes.map((episode) => (
              <Link
                key={episode.slug}
                href={`/episodes/${episode.slug}`}
                className="rounded-2xl border border-white/10 bg-slate-950/40 p-4"
              >
                <p className="text-xs text-white/50">{episode.date}</p>
                <p className="mt-2 text-base font-semibold text-white">
                  {episode.title}
                </p>
                <p className="mt-1 text-xs text-white/60">
                  {episode.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900/70 via-slate-900/40 to-slate-900/70 p-8 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="font-display section-title text-2xl text-white">
            Haftalik Performans Endeksi
          </h2>
          <p className="mt-3 text-sm text-white/70">
            Sosyal veriler, anketler ve sahadaki performanslar tek endekste
            birlesiyor. Her hafta guncellenen raporla trendleri takip et.
          </p>
        </div>
        <div className="flex items-center justify-start md:justify-end">
          <Link
            href="/pulse"
            className="rounded-full border border-white/20 bg-[rgba(19,26,36,0.75)] px-6 py-3 text-sm font-semibold text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Endeksi Gor
          </Link>
        </div>
      </section>
    </div>
  );
}
