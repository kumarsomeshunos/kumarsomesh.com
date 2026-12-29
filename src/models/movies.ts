import saved from "../../data/saved/movies.json";
import words from "../../data/now/movies.json";
import { escapeMarkdown, formatMonth } from "@/lib/format";
import type { Watched } from "@/services/jellyfin";
import { readImage } from "./data-files";
import type { Item } from "./types";

/** Watched movies and shows come only from Jellyfin, the latest first. */
export function getMovies(): Promise<Item[]> {
  return Promise.all(saved.map(toItem));
}

async function toItem(watched: Watched & { slug: string }): Promise<Item> {
  const { slug, title, year, isShow, description, imdb, month } = watched;
  const kind = isShow ? words.show : words.movie;
  return {
    slug,
    path: `/now/movies/${slug}`,
    title,
    date: month,
    label: `${words.watched} ${formatMonth(month)}`,
    summary: [kind, year].filter(Boolean).join(", "),
    description: description || undefined,
    imageAlt: `${words.poster} ${title}.`,
    image: await readImage("saved/movies", `${slug}.webp`),
    links: imdb
      ? [{ text: words.link, href: `https://www.imdb.com/title/${imdb}/` }]
      : undefined,
    // Written by strangers, so it is only trusted as plain text.
    text: escapeMarkdown(description),
  };
}
