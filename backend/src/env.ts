import { z } from "zod";

const envSchema = z.object({
  PORT: z.string().default("8787"),
  ALLOWED_HOSTS: z.string().default(""),
  USER_AGENT: z
    .string()
    .default("SurvivorOylamaBot/1.0 (+https://survivoroylama.com)"),
  FETCH_TIMEOUT_MS: z.string().default("12000"),
  MAX_PARALLEL: z.string().default("3"),
});

const parsed = envSchema.parse(process.env);

export const env = {
  port: Number(parsed.PORT),
  allowedHosts: new Set(
    parsed.ALLOWED_HOSTS.split(",").map((h) => h.trim()).filter(Boolean)
  ),
  userAgent: parsed.USER_AGENT,
  timeoutMs: Number(parsed.FETCH_TIMEOUT_MS),
  maxParallel: Number(parsed.MAX_PARALLEL),
};
