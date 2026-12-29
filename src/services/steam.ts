import type { WithPicture } from "./picture";

type SteamGame = {
  appid: number;
  name: string;
  /** In minutes. */
  playtime_forever: number;
  /** In seconds since 1970. */
  rtime_last_played: number;
};

type StorePage = {
  appid: number;
  basic_info?: { short_description?: string };
  assets?: {
    /** Where the game's pictures are, with a gap for the file name. */
    asset_url_format: string;
    library_capsule?: string;
    library_capsule_2x?: string;
  };
};

export type Game = {
  id: number;
  title: string;
  /** 0 when it was less than one. */
  hours: number;
  description: string;
  /** Such as "2026-12". */
  month: string;
};

async function ask(url: string, send: typeof fetch) {
  const response = await send(url);
  if (!response.ok) throw new Error(`answered ${response.status}`);
  return (await response.json()).response;
}

/** Needs STEAM_API_KEY and STEAM_ID. A private Steam profile has no games. */
async function getPlayedGames(send: typeof fetch): Promise<SteamGame[]> {
  const query = new URLSearchParams({
    key: process.env.STEAM_API_KEY ?? "",
    steamid: process.env.STEAM_ID ?? "",
    include_appinfo: "true",
    include_played_free_games: "true",
  });
  const { games = [] }: { games?: SteamGame[] } = await ask(
    `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?${query}`,
    send,
  );
  return games.filter(({ playtime_forever }) => playtime_forever > 0);
}

/** What the Steam store says about each game. */
async function getStorePages(ids: number[], send: typeof fetch): Promise<StorePage[]> {
  const query = JSON.stringify({
    ids: ids.map((appid) => ({ appid })),
    context: { language: "english", country_code: "US" },
    data_request: { include_assets: true, include_basic_info: true },
  });
  const { store_items = [] } = await ask(
    `https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=${encodeURIComponent(query)}`,
    send,
  );
  return store_items;
}

/** The address of a game's poster, 600 by 900 pixels when there is one that size. */
function getPosterUrl({ assets }: StorePage): string | undefined {
  const file = assets?.library_capsule_2x ?? assets?.library_capsule;
  return (
    file &&
    "https://shared.akamai.steamstatic.com/store_item_assets/" +
      assets!.asset_url_format.replace("${FILENAME}", file)
  );
}

/** Games with playing time, the latest first. One without a poster in the store is left out. */
export async function getGames(send = fetch): Promise<WithPicture<Game>[]> {
  const games = await getPlayedGames(send);
  if (games.length === 0) return [];
  const pages = await getStorePages(games.map(({ appid }) => appid), send);

  return games
    .sort((a, b) => b.rtime_last_played - a.rtime_last_played)
    .flatMap(({ appid, name, playtime_forever, rtime_last_played }) => {
      const page = pages.find((page) => page.appid === appid);
      const poster = page && getPosterUrl(page);
      if (!poster) return [];
      return {
        id: appid,
        title: name,
        hours: playtime_forever < 60 ? 0 : Math.round(playtime_forever / 60),
        description: page.basic_info?.short_description ?? "",
        month: new Date(rtime_last_played * 1000).toISOString().slice(0, 7),
        picture: poster,
        getPicture: () => send(poster),
      };
    });
}
