import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getCollection, getNow } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = await getNow();
  const collections = await Promise.all([
    getCollection("projects"),
    getCollection("videos"),
    getCollection("blogs"),
  ]);

  const paths = [
    "/",
    now.path,
    ...[...collections, ...now.kinds].flatMap(({ path, items }) => [
      path,
      ...items.map((item) => `${path}/${item.slug}`),
    ]),
  ];

  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
