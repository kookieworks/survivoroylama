import { env } from "./env";

export async function fetchHtml(url: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), env.timeoutMs);
  try {
    const res = await fetch(url, {
      headers: {
        "user-agent": env.userAgent,
        accept: "text/html,application/xhtml+xml",
      },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`fetch failed ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timeout);
  }
}
