import { site } from "@/lib/site";
import { contestants, episodes, newsItems, polls } from "@/lib/content";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticRoutes = ["", "/articles", "/news", "/contestants", "/episodes", "/pulse", "/polls", "/about"];

  const dynamicRoutes = [
    ...newsItems.map((item) => `/news/${item.slug}`),
    ...contestants.map((item) => `/contestants/${item.slug}`),
    ...episodes.map((item) => `/episodes/${item.slug}`),
    ...polls.map((item) => `/polls/${item.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
