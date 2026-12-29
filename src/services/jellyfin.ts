import type { WithPicture } from "./picture";

type JellyfinItem = {
  Id: string;
  Name: string;
  Overview?: string;
  ProductionYear?: number;
  ImageTags?: { Primary?: string };
  ProviderIds: { Imdb?: string };
  UserData: { LastPlayedDate?: string };
};

type Episode = { SeriesId?: string; UserData: JellyfinItem["UserData"] };

export type Watched = {
  title: string;
  year?: number;
  isShow: boolean;
  description: string;
  imdb?: string;
  /** Such as "2026-12". */
  month: string;
};

/** Needs JELLYFIN_URL, JELLYFIN_API_KEY and JELLYFIN_USER_ID. */
function ask(path: string, send: typeof fetch) {
  return send(process.env.JELLYFIN_URL + path, {
    headers: {
      Authorization: `MediaBrowser Token="${process.env.JELLYFIN_API_KEY}"`,
    },
  });
}

async function getItems<T>(filters: Record<string, string>, send: typeof fetch): Promise<T[]> {
  const query = new URLSearchParams({
    userId: process.env.JELLYFIN_USER_ID ?? "",
    recursive: "true",
    ...filters,
  });
  const response = await ask(`/Items?${query}`, send);
  if (!response.ok) throw new Error(`answered ${response.status}`);
  return (await response.json()).Items;
}

function getMovies(send: typeof fetch): Promise<JellyfinItem[]> {
  return getItems(
    { includeItemTypes: "Movie", filters: "IsPlayed", fields: "Overview,ProviderIds" },
    send,
  );
}

/** Shows with at least one watched episode, dated by the latest one. */
async function getShows(send: typeof fetch): Promise<JellyfinItem[]> {
  const episodes = await getItems<Episode>(
    {
      includeItemTypes: "Episode",
      filters: "IsPlayed",
      sortBy: "DatePlayed",
      enableImages: "false",
    },
    send,
  );
  // Oldest first, so the latest episode of each show is the one that stays.
  const latest = new Map(episodes.map((e) => [e.SeriesId, e.UserData]));
  latest.delete(undefined);
  if (latest.size === 0) return [];

  const shows = await getItems<JellyfinItem>(
    { ids: [...latest.keys()].join(), fields: "Overview,ProviderIds" },
    send,
  );
  return shows.map((show) => ({ ...show, UserData: latest.get(show.Id)! }));
}

/** Watched movies and shows, the latest first. One without a poster or a date is left out. */
export async function getWatched(send = fetch): Promise<WithPicture<Watched>[]> {
  const [movies, shows] = await Promise.all([getMovies(send), getShows(send)]);
  return [
    ...movies.map((item) => ({ item, isShow: false })),
    ...shows.map((item) => ({ item, isShow: true })),
  ]
    .filter(({ item }) => item.ImageTags?.Primary && item.UserData.LastPlayedDate)
    .sort((a, b) => getDate(b.item).localeCompare(getDate(a.item)))
    .map(({ item, isShow }) => ({
      title: item.Name,
      year: item.ProductionYear,
      isShow,
      description: item.Overview ?? "",
      imdb: item.ProviderIds.Imdb,
      month: getDate(item).slice(0, 7),
      picture: item.ImageTags!.Primary!,
      getPicture: () => ask(`/Items/${item.Id}/Images/Primary?maxWidth=500&quality=90`, send),
    }));
}

const getDate = (item: JellyfinItem) => item.UserData.LastPlayedDate!;
