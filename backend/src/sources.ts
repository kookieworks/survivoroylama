import * as cheerio from "cheerio";
import { fetchHtml } from "./utils";

export type ScrapedItem = {
  source: string;
  title: string;
  url: string;
  description?: string;
};

export async function scrapeMilliyetSearch(
  url = "https://www.milliyet.com.tr/arama/survivor?s=magazin&platform=cadde"
): Promise<ScrapedItem[]> {
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const items: ScrapedItem[] = [];

  // Collect anchors that point to survivor stories on milliyet
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (!href) return;
    const abs = new URL(href, url).toString();
    if (!abs.includes("milliyet.com.tr")) return;
    if (!/survivor/i.test(abs)) return;
    const title = ($(el).attr("title") || $(el).text()).trim();
    if (!title) return;
    items.push({ source: "milliyet", title, url: abs });
  });

  // de-dup by URL
  const seen = new Set<string>();
  return items.filter((i) => {
    if (seen.has(i.url)) return false;
    seen.add(i.url);
    return true;
  });
}

export async function scrapeOnedio(
  url = "https://onedio.com/survivor-haberleri"
): Promise<ScrapedItem[]> {
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const items: ScrapedItem[] = [];

  $("article, .card").each((_, el) => {
    const a = $(el).find("a").first();
    const href = a.attr("href");
    if (!href) return;
    const abs = new URL(href, url).toString();
    if (!/survivor/i.test(abs) && !/survivor/i.test(a.text())) return;
    const title = (a.attr("title") || a.text()).trim();
    if (!title) return;
    items.push({ source: "onedio", title, url: abs });
  });

  const seen = new Set<string>();
  return items.filter((i) => {
    if (seen.has(i.url)) return false;
    seen.add(i.url);
    return true;
  });
}

export async function scrapeXHashtag(): Promise<ScrapedItem[]> {
  // x.com requires auth; leave a stub so callers know it's unsupported in this context.
  return [
    {
      source: "x.com",
      title: "X hashtag scrape requires authenticated API; skipped.",
      url: "https://x.com/hashtag/survivor",
    },
  ];
}
