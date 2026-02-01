import { z } from "zod";
import pLimit from "p-limit";
import * as cheerio from "cheerio";
import { readFile, readdir } from "fs/promises";
import path from "path";
import { env } from "./env";
import { fetchHtml } from "./utils";
import {
  scrapeMilliyetSearch,
  scrapeOnedio,
  scrapeXHashtag,
  ScrapedItem,
} from "./sources";

const urlSchema = z.string().url();
const limit = pLimit(env.maxParallel);

const requestSchema = z.object({
  url: urlSchema,
});

Bun.serve({
  port: env.port,
  async fetch(req) {
    const { pathname, searchParams } = new URL(req.url);

    if (pathname === "/health") {
      return json({ ok: true });
    }

    if (pathname === "/scrape" && req.method === "GET") {
      const url = searchParams.get("url");
      if (!url) return json({ error: "missing url" }, 400);
      try {
        requestSchema.parse({ url });
        const data = await scrapeUrl(url);
        return json(data);
      } catch (err) {
        return json({ error: getErr(err) }, 400);
      }
    }

    if (pathname === "/scrape/batch" && req.method === "POST") {
      const body = await req.json().catch(() => null);
      const schema = z.object({ urls: z.array(urlSchema).min(1).max(10) });
      try {
        const { urls } = schema.parse(body);
        const results = await Promise.all(
          urls.map((url) =>
            limit(() => scrapeUrl(url).catch((error) => ({ url, error: error.message })))
          )
        );
        return json({ results });
      } catch (err) {
        return json({ error: getErr(err) }, 400);
      }
    }

    if (pathname === "/scrape/sources" && req.method === "GET") {
      const [milliyet, onedio, x] = await Promise.all([
        scrapeMilliyetSearch().catch((err) => ({ error: getErr(err) })),
        scrapeOnedio().catch((err) => ({ error: getErr(err) })),
        scrapeXHashtag().catch((err) => ({ error: getErr(err) })),
      ]);
      return json({ milliyet, onedio, x });
    }

    if (pathname === "/articles/latest" && req.method === "GET") {
      try {
        const file = await pickLatestArticlesFile();
        const raw = await readFile(file, "utf8");
        return json(JSON.parse(raw));
      } catch (err) {
        return json({ error: getErr(err) }, 500);
      }
    }

    return json({ error: "not found" }, 404);
  },
});

console.log(`scrape backend running on http://localhost:${env.port}`);

async function pickLatestArticlesFile() {
  const dir = path.join(process.cwd(), "data");
  const files = (await readdir(dir))
    .filter((f) => f.startsWith("articles-") && f.endsWith(".json"))
    .sort()
    .reverse();
  if (files.length === 0) throw new Error("no articles files found");
  return path.join(dir, files[0]);
}

async function scrapeUrl(url: string) {
  if (env.allowedHosts.size > 0) {
    const host = new URL(url).hostname;
    if (!env.allowedHosts.has(host)) throw new Error("host not allowed");
  }
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  const text = extractText($);
  const links = extractLinks($, url);
  return { url, ...text, links } satisfies ScrapedItem & { links: string[] };
}

function extractText($: cheerio.CheerioAPI) {
  const title = $("title").text().trim();
  const ogTitle = $("meta[property='og:title']").attr("content")?.trim();
  const description =
    $("meta[name='description']").attr("content")?.trim() ||
    $("meta[property='og:description']").attr("content")?.trim();
  const h1 = $("h1").first().text().trim();

  const paragraphs = $("article p")
    .toArray()
    .map((p) => $(p).text().trim())
    .filter(Boolean)
    .slice(0, 12);

  return {
    title: ogTitle || h1 || title,
    description,
    excerpt: paragraphs.join("\n\n"),
  };
}

function extractLinks($: cheerio.CheerioAPI, baseUrl: string) {
  const links = new Set<string>();
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (!href) return;
    try {
      const u = new URL(href, baseUrl).toString();
      if (u.startsWith("http")) links.add(u);
    } catch {
      /* ignore */
    }
  });
  return Array.from(links).slice(0, 50);
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function getErr(err: unknown) {
  return err instanceof Error ? err.message : "bad request";
}
