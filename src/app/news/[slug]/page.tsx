import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newsItems } from "@/lib/content";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const item = newsItems.find((entry) => entry.slug === params.slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.excerpt,
  };
}

export default function NewsDetailPage({ params }: PageProps) {
  const item = newsItems.find((entry) => entry.slug === params.slug);
  if (!item) notFound();

  return (
    <article className="space-y-6">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">
          {item.category}
        </p>
        <h1 className="font-display text-3xl text-white md:text-4xl">
          {item.title}
        </h1>
        <p className="text-sm text-white/60">{item.date}</p>
      </header>
      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-sm text-white/80">
        <p>{item.excerpt}</p>
        <p className="mt-4">
          Bu sayfa taslak icerik icindir. Editoryal onay sonrasi ozet, alintilar
          ve ilgili baglantilar buraya eklenir.
        </p>
      </section>
    </article>
  );
}
