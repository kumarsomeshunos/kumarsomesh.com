import words from "../../data/now/movies.json";
import { escapeMarkdown, formatMonth, toSlug } from "@/lib/format";
import {
  getBackdrop,
  getWatchedMovies,
  getWatchedShows,
  type JellyfinItem,
} from "@/services/jellyfin";
import { arrange } from "./items";
import type { Item } from "./types";

/** Watched movies and shows come only from Jellyfin. One without a picture is left out. */
export async function getMovies(): Promise<Item[]> {
  const [movies, shows] = await Promise.all([getWatchedMovies(), getWatchedShows()]);
  return arrange([
    ...movies.filter(isComplete).map((movie) => toItem(movie, words.movie)),
    ...shows.filter(isComplete).map((show) => toItem(show, words.show)),
  ]);
}

/**
 * The picture for one movie or show. The site passes these on itself, so that
 * the address of the Jellyfin server never appears on a page.
 */
export async function getMoviePicture(slug: string): Promise<ArrayBuffer | undefined> {
  const all = await Promise.all([getWatchedMovies(), getWatchedShows()]);
  const wanted = decodeURIComponent(slug);
  const found = all.flat().find((item) => getSlug(item) === wanted);
  return found && getBackdrop(found.Id);
}

function isComplete({ BackdropImageTags, UserData }: JellyfinItem) {
  return Boolean(BackdropImageTags?.length && UserData.LastPlayedDate);
}

/** The year tells remakes apart, and a movie from a show with the same name. */
function getSlug({ Name, ProductionYear }: JellyfinItem) {
  return toSlug(`${Name} ${ProductionYear ?? ""}`);
}

function toItem(item: JellyfinItem, kind: string): Item {
  const { Name, Overview = "", ProductionYear, ProviderIds, UserData } = item;
  const slug = getSlug(item);
  const path = `/now/movies/${slug}`;
  const date = UserData.LastPlayedDate!;

  return {
    slug,
    path,
    title: Name,
    date,
    label: `${words.watched} ${formatMonth(date)}`,
    summary: [kind, ProductionYear].filter(Boolean).join(", "),
    description: Overview || undefined,
    imageAlt: `${words.picture} ${Name}.`,
    image: { src: `${path}/picture`, width: 1280, height: 720 },
    // Amplify only resizes files from the build and pictures on other sites.
    imageAsIs: true,
    links: ProviderIds.Imdb
      ? [{ text: words.link, href: `https://www.imdb.com/title/${ProviderIds.Imdb}/` }]
      : undefined,
    // Written by strangers, so it is only trusted as plain text.
    text: escapeMarkdown(Overview),
  };
}
