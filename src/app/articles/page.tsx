import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

type Article = {
  source: string;
  title: string;
  url: string;
  content: string;
  publishedAt?: string;
  image?: {
    url?: string;
    width?: number;
    height?: number;
  };
};

export const metadata: Metadata = {
  title: "Onedio Haberleri",
  description: "Onedio kaynakli Survivor Turkiye haberleri ve icerikleri.",
};

async function getArticles(): Promise<Article[]> {
  const res = await fetch(`${site.apiUrl}/articles/latest`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-3xl text-white">Onedio Haberleri</h1>
        <p className="text-sm text-white/70">
          Onedio kaynakli Survivor Turkiye icerikleri ve gorselleri.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {articles.map((article) => (
          <article
            key={article.url}
            className="rounded-3xl border border-white/10 bg-[rgba(19,26,36,0.88)] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
          >
            {article.image?.url ? (
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-2xl">
                <Image
                  src={article.image.url}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : null}
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">
              {article.source} {article.publishedAt ? `• ${article.publishedAt}` : ""}
            </p>
            <h2 className="mt-3 text-lg font-semibold text-white">
              {article.title}
            </h2>
            <p className="mt-2 text-sm text-white/70 line-clamp-4">
              {article.content}
            </p>
            <Link
              href={article.url}
              target="_blank"
              className="mt-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)]"
            >
              Kaynagi ac →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
