import words from "../../data/now/games.json";
import { decodeEntities, escapeMarkdown, formatMonth, toSlug } from "@/lib/format";
import {
  getPlayedGames,
  getPosterUrl,
  getStorePages,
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

/** Games come only from Steam. One without a poster in the store is left out. */
export async function getGames(): Promise<Item[]> {
  const games = await getPlayedGames();
  if (games.length === 0) return [];
  const pages = await getStorePages(games.map(({ appid }) => appid));
  const items = games.map((game) =>
    toItem(game, pages.find(({ appid }) => appid === game.appid)),
  );
  return arrange(items.filter((item) => item !== undefined));
}

function toItem(game: SteamGame, page?: StorePage): Item | undefined {
  const poster = page && getPosterUrl(page);
  if (!poster) return undefined;

  const slug = toSlug(game.name);
  const date = new Date(game.rtime_last_played * 1000).toISOString();
  const description = decodeEntities(page.basic_info?.short_description ?? "");
  const played = game.playtime_forever / 60;

  return {
    slug,
    path: `/now/games/${slug}`,
    title: game.name,
    date,
    label: `${words.played} ${formatMonth(date)}`,
    summary: played < 1 ? words.underAnHour : `${hours.format(played)} ${words.time}`,
    description: description || undefined,
    imageAlt: `${words.poster} ${game.name}.`,
    image: { src: poster, width: 600, height: 900 },
    wholeImage: true,
    links: [
      { text: words.link, href: `https://store.steampowered.com/app/${game.appid}/` },
    ],
    // Written by strangers, so it is only trusted as plain text.
    text: escapeMarkdown(description),
  };
}
