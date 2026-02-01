import { writeFile } from "fs/promises";
import { scrapeMilliyetSearch, scrapeOnedio, scrapeXHashtag } from "./sources";

async function main() {
  const [milliyet, onedio, x] = await Promise.all([
    scrapeMilliyetSearch(),
    scrapeOnedio(),
    scrapeXHashtag(),
  ]);

  const payload = {
    at: new Date().toISOString(),
    milliyet,
    onedio,
    x,
  };

  await writeFile(
    `./data/crawl-${Date.now()}.json`,
    JSON.stringify(payload, null, 2),
    "utf8"
  );
  console.log(`saved ${payload.milliyet?.length ?? 0} milliyet, ${payload.onedio?.length ?? 0} onedio`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
