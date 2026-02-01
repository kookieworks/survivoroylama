import { readFile, writeFile, readdir } from "fs/promises";
import path from "path";
import * as cheerio from "cheerio";
import { fetchHtml } from "./utils";
import { ScrapedItem } from "./sources";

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

async function pickLatestCrawlFile() {
  const dir = path.join(process.cwd(), "data");
  const files = (await readdir(dir))
    .filter((f) => f.startsWith("crawl-") && f.endsWith(".json"))
    .sort()
    .reverse();
  if (files.length === 0) throw new Error("No crawl files in data/");
  return path.join(dir, files[0]);
}

function extractArticle(html: string, source: string) {
  const $ = cheerio.load(html);

  // Prefer JSON-LD NewsArticle on Onedio (articleBody + datePublished)
  if (source === "onedio") {
    const jsonld = extractJsonLd($);
    const article = findNewsArticle(jsonld);
    if (article?.articleBody && typeof article.articleBody === "string") {
      return article.articleBody.trim();
    }
  }

  // Fallback: main > article > p, then article p, then main p, then generic p.
  const candidates = [
    $("main article p"),
    $("article p"),
    $("main p"),
    $("p"),
  ];
  for (const set of candidates) {
    const paragraphs = set
      .toArray()
      .map((p) => $(p).text().trim())
      .filter(Boolean);
    if (paragraphs.length >= 3) {
      return paragraphs.join("\n\n");
    }
  }
  return "";
}

function extractPublishedAt(html: string, source: string) {
  const $ = cheerio.load(html);

  if (source === "onedio") {
    const jsonld = extractJsonLd($);
    const article = findNewsArticle(jsonld);
    const published = article?.datePublished;
    if (typeof published === "string" && published.trim()) return published;
  }

  const candidates = [
    $("meta[property='article:published_time']").attr("content"),
    $("meta[name='article:published_time']").attr("content"),
    $("meta[name='pubdate']").attr("content"),
    $("meta[property='og:pubdate']").attr("content"),
    $("time[datetime]").attr("datetime"),
  ]
    .map((v) => (v || "").trim())
    .filter(Boolean);
  if (candidates.length > 0) return candidates[0];

  const timeText = $("time").first().text().trim();
  if (timeText) return timeText;

  return undefined;
}

function extractImage(html: string, source: string) {
  const $ = cheerio.load(html);
  if (source === "onedio") {
    const jsonld = extractJsonLd($);
    const article = findNewsArticle(jsonld);
    const image = article?.image;
    if (image && typeof image === "object") {
      const url = (image as { url?: string }).url?.trim();
      const widthRaw = (image as { width?: string | number }).width;
      const heightRaw = (image as { height?: string | number }).height;
      const width = typeof widthRaw === "string" ? Number(widthRaw) : widthRaw;
      const height = typeof heightRaw === "string" ? Number(heightRaw) : heightRaw;
      return {
        url,
        width: Number.isFinite(width as number) ? (width as number) : undefined,
        height: Number.isFinite(height as number) ? (height as number) : undefined,
      };
    }
  }

  // Fallback to og:image
  const og = $("meta[property='og:image']").attr("content")?.trim();
  if (og) return { url: og };
  return undefined;
}

function extractJsonLd($: cheerio.CheerioAPI) {
  const nodes = $("script[type='application/ld+json']").toArray();
  const json: unknown[] = [];
  for (const node of nodes) {
    const text = $(node).text().trim();
    if (!text) continue;
    try {
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) json.push(...parsed);
      else json.push(parsed);
    } catch {
      // ignore invalid JSON-LD
    }
  }
  return json;
}

function findNewsArticle(jsonld: unknown[]) {
  for (const item of jsonld) {
    if (!item || typeof item !== "object") continue;
    const type = (item as { ["@type"]?: string })["@type"];
    if (type === "NewsArticle" || type === "Article") {
      return item as {
        articleBody?: string;
        datePublished?: string;
        image?: { url?: string; width?: string | number; height?: string | number };
      };
    }
  }
  return undefined;
}

async function main() {
  const crawlFile = process.argv[2] || (await pickLatestCrawlFile());
  const raw = await readFile(crawlFile, "utf8");
  const parsed = JSON.parse(raw) as {
    milliyet?: ScrapedItem[];
    onedio?: ScrapedItem[];
    x?: ScrapedItem[];
  };
  const all = [...(parsed.onedio ?? [])];
  if (all.length === 0) throw new Error("No URLs in crawl file");

  const articles: Article[] = [];
  for (const item of all) {
    try {
      const html = await fetchHtml(item.url);
      const content = extractArticle(html, item.source);
      const publishedAt = extractPublishedAt(html, item.source);
      const image = extractImage(html, item.source);
      if (!content) {
        console.warn("no content for", item.url);
        continue;
      }
      articles.push({
        source: item.source,
        title: item.title,
        url: item.url,
        content,
        publishedAt,
        image,
      });
    } catch (err) {
      console.error("fail", item.url, err);
    }
  }

  const outName = `articles-${Date.now()}.json`;
  const outPath = path.join(process.cwd(), "data", outName);
  await writeFile(outPath, JSON.stringify(articles, null, 2), "utf8");
  console.log(`saved ${articles.length} articles to data/${outName}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
