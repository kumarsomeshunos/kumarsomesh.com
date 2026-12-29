import saved from "../../data/saved/games.json";
import words from "../../data/now/games.json";
import { decodeEntities, escapeMarkdown, formatMonth } from "@/lib/format";
import type { Game } from "@/services/steam";
import { readImage } from "./data-files";
import type { Item } from "./types";

const inHours = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "hour",
  unitDisplay: "long",
});

/** Games come only from Steam, the latest played first. */
export function getGames(): Promise<Item[]> {
  return Promise.all(saved.map(toItem));
}

async function toItem(game: Game & { slug: string }): Promise<Item> {
  const { id, slug, title, hours, month } = game;
  const description = decodeEntities(game.description);
  return {
    slug,
    path: `/now/games/${slug}`,
    title,
    date: month,
    label: `${words.played} ${formatMonth(month)}`,
    summary: hours === 0 ? words.underAnHour : `${inHours.format(hours)} ${words.time}`,
    description: description || undefined,
    imageAlt: `${words.poster} ${title}.`,
    image: await readImage("saved/games", `${slug}.webp`),
    links: [{ text: words.link, href: `https://store.steampowered.com/app/${id}/` }],
    // Written by strangers, so it is only trusted as plain text.
    text: escapeMarkdown(description),
  };
}
