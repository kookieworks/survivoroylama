# SurvivorOylama Scrape Backend

Bun + TypeScript mini scrape API.

## Endpoints
- `GET /health` -> `{ ok: true }`
- `GET /scrape?url=https://...` -> baslik, aciklama, excerpt, linkler
- `POST /scrape/batch` -> `{ urls: ["https://..."] }`

## Env
- `PORT` (default: 8787)
- `ALLOWED_HOSTS` (virgulle ayrilmis liste, bos ise herkes)
- `USER_AGENT`
- `FETCH_TIMEOUT_MS`
- `MAX_PARALLEL`

## Run
```bash
bun run src/index.ts
```
