import type { MetadataRoute } from "next";
import { getBlogs } from "@/models/blogs";
import { getNow } from "@/models/now";
import { getProjects } from "@/models/projects";
import { contact, site } from "@/models/site";
import { updatesPage } from "@/models/updates";
import { getVideos } from "@/models/videos";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = await getNow();
  const collections = await Promise.all([
    getProjects(),
    getVideos(),
    getBlogs(),
  ]);

  const pages: { path: string; date?: string }[] = [
    { path: "/" },
    { path: now.path },
    { path: updatesPage.path },
    { path: contact.path },
    // Pages for single books, movies, songs and games are kept out of search.
    ...now.kinds.map(({ path }) => ({ path })),
    ...collections.flatMap(({ path, items }) => [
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
