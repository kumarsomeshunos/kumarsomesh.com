import type { MetadataRoute } from "next";
import { getCollection, getNow, getQuotes, site } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [now, quotes] = await Promise.all([getNow(), getQuotes()]);
  const collections = await Promise.all([
    getCollection("projects"),
    getCollection("videos"),
    getCollection("blogs"),
  ]);

  const pages: { path: string; date?: string }[] = [
    { path: "/" },
    { path: now.path },
    { path: quotes.path },
    ...[...collections, ...now.kinds].flatMap(({ path, items }) => [
      { path },
      ...items.map((item) => ({
        path: item.path,
        date: item.updated ?? item.date,
      })),
    ]),
  ];

  return pages.map(({ path, date }) => ({
    url: new URL(path, site.url).href,
    lastModified: date,
  }));
}
