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
  short_description: string;
  screenshots?: { path_full: string }[];
};

async function ask(url: string, revalidate: number) {
  const response = await fetch(url, {
    next: { revalidate },
    signal: AbortSignal.timeout(timeLimit),
  }).catch((cause) => {
    throw new Error("Steam didn't answer", { cause });
  });
  // Pages that already exist stay online when this fails. The address holds
  // the key, so it stays out of the message.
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

/**
 * A game's page in the Steam store, if it still has one. Checked once a week:
 * it rarely changes, and Steam limits how often it can be asked for.
 */
export async function getStorePage(id: number): Promise<StorePage | undefined> {
  const answer = await ask(
    `https://store.steampowered.com/api/appdetails?appids=${id}&l=english`,
    oneWeek,
  );
  return answer?.[id]?.data;
}
