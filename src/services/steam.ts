import { retryWhenBusy } from "@/lib/retry";

const oneHour = 3600;
const oneWeek = 7 * 24 * oneHour;
const timeLimit = 20_000;

export type SteamGame = {
  appid: number;
  name: string;
  /** In minutes. */
  playtime_forever: number;
  /** In seconds since 1970. */
  rtime_last_played: number;
};

export type StorePage = {
  appid: number;
  basic_info?: { short_description?: string };
  assets?: {
    /** Where the game's pictures are, with a gap for the file name. */
    asset_url_format: string;
    library_capsule?: string;
    library_capsule_2x?: string;
  };
};

async function ask(url: string, revalidate: number) {
  const response = await retryWhenBusy(() =>
    fetch(url, {
      next: { revalidate },
      signal: AbortSignal.timeout(timeLimit),
    }),
  ).catch((cause) => {
    throw new Error("Steam didn't answer", { cause });
  });
  // This stops a build. On the live site, the page being made fails. The
  // address holds the key, so it stays out of the message.
  if (!response.ok) throw new Error(`Steam answered ${response.status}`);
  return response.json();
}

/** Needs STEAM_API_KEY and STEAM_ID. A private Steam profile has no games. */
export async function getPlayedGames(): Promise<SteamGame[]> {
  const key = process.env.STEAM_API_KEY;
  if (!key) return [];
  const query = new URLSearchParams({
    key,
    steamid: process.env.STEAM_ID ?? "",
    include_appinfo: "true",
    include_played_free_games: "true",
  });
  const { response } = await ask(
    `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?${query}`,
    oneHour,
  );
  const games: SteamGame[] = response.games ?? [];
  return games.filter(({ playtime_forever }) => playtime_forever > 0);
}

/** What the Steam store says about each game, checked once a week as it rarely changes. */
export async function getStorePages(ids: number[]): Promise<StorePage[]> {
  const query = JSON.stringify({
    ids: ids.map((appid) => ({ appid })),
    context: { language: "english", country_code: "US" },
    data_request: { include_assets: true, include_basic_info: true },
  });
  const { response } = await ask(
    `https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=${encodeURIComponent(query)}`,
    oneWeek,
  );
  return response.store_items ?? [];
}

/** The address of a game's poster, 600 by 900 pixels when there is one that size. */
export function getPosterUrl({ assets }: StorePage): string | undefined {
  const file = assets?.library_capsule_2x ?? assets?.library_capsule;
  return (
    file &&
    "https://shared.akamai.steamstatic.com/store_item_assets/" +
      assets!.asset_url_format.replace("${FILENAME}", file)
  );
}
