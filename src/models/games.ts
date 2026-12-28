import words from "../../data/now/games.json";
import { decodeEntities, escapeMarkdown, formatMonth, toSlug } from "@/lib/format";
import {
  getPlayedGames,
  getStorePage,
  type SteamGame,
  type StorePage,
} from "@/services/steam";
import { arrange } from "./items";
import type { Item } from "./types";

const hours = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "hour",
  unitDisplay: "long",
  maximumFractionDigits: 0,
});

/** Games come only from Steam. One that has left the store has no picture, so it is left out. */
export async function getGames(): Promise<Item[]> {
  const games = await getPlayedGames();
  const items = await Promise.all(
    games.map(async (game) => toItem(game, await getStorePage(game.appid))),
  );
  return arrange(items.filter((item) => item !== undefined));
}

function toItem(game: SteamGame, page?: StorePage): Item | undefined {
  const picture = page?.screenshots?.[0]?.path_full;
  if (!page || !picture) return undefined;

  const slug = toSlug(game.name);
  const date = new Date(game.rtime_last_played * 1000).toISOString();
  const description = decodeEntities(page.short_description);
  const played = game.playtime_forever / 60;

  return {
    slug,
    path: `/now/games/${slug}`,
    title: game.name,
    date,
    label: `${words.played} ${formatMonth(date)}`,
    summary: played < 1 ? words.underAnHour : `${hours.format(played)} ${words.time}`,
    description: description || undefined,
    imageAlt: `${words.picture} ${game.name}.`,
    image: { src: picture, width: 1920, height: 1080 },
    links: [
      { text: words.link, href: `https://store.steampowered.com/app/${game.appid}/` },
    ],
    // Written by strangers, so it is only trusted as plain text.
    text: escapeMarkdown(description),
  };
}
