const oneHour = 3600;
/** A hung server has to fail in good time, so that builds don't wait for it. */
const timeLimit = 20_000;

export type JellyfinItem = {
  Id: string;
  Name: string;
  Overview?: string;
  ProductionYear?: number;
  ImageTags?: { Primary?: string };
  ProviderIds: { Imdb?: string };
  UserData: { LastPlayedDate?: string };
};

type Episode = { SeriesId?: string; UserData: JellyfinItem["UserData"] };

/** Needs JELLYFIN_URL, JELLYFIN_API_KEY and JELLYFIN_USER_ID. */
async function ask(path: string, options: RequestInit) {
  const response = await fetch(process.env.JELLYFIN_URL + path, {
    ...options,
    headers: {
      Authorization: `MediaBrowser Token="${process.env.JELLYFIN_API_KEY}"`,
    },
    signal: AbortSignal.timeout(timeLimit),
  }).catch((cause) => {
    throw new Error("Jellyfin didn't answer", { cause });
  });
  // This stops a build. On the live site, the page being made fails.
  if (!response.ok) throw new Error(`Jellyfin answered ${response.status}`);
  return response;
}

async function getItems<T>(filters: Record<string, string>): Promise<T[]> {
  const query = new URLSearchParams({
    userId: process.env.JELLYFIN_USER_ID ?? "",
    recursive: "true",
    ...filters,
  });
  const response = await ask(`/Items?${query}`, { next: { revalidate: oneHour } });
  return (await response.json()).Items;
}

const isConnected = () => Boolean(process.env.JELLYFIN_API_KEY);

export async function getWatchedMovies(): Promise<JellyfinItem[]> {
  if (!isConnected()) return [];
  return getItems({
    includeItemTypes: "Movie",
    filters: "IsPlayed",
    fields: "Overview,ProviderIds",
  });
}

/** Shows with at least one watched episode, dated by the latest one. */
export async function getWatchedShows(): Promise<JellyfinItem[]> {
  if (!isConnected()) return [];
  const episodes = await getItems<Episode>({
    includeItemTypes: "Episode",
    filters: "IsPlayed",
    sortBy: "DatePlayed",
    enableImages: "false",
  });
  // Oldest first, so the latest episode of each show is the one that stays.
  const latest = new Map(episodes.map((e) => [e.SeriesId, e.UserData]));
  latest.delete(undefined);
  if (latest.size === 0) return [];

  const shows = await getItems<JellyfinItem>({
    ids: [...latest.keys()].join(),
    fields: "Overview,ProviderIds",
  });
  return shows.map((show) => ({ ...show, UserData: latest.get(show.Id)! }));
}

/**
 * Large enough to stay sharp on the page for one movie or show. The tag changes
 * with the poster, so a new one is noticed.
 */
export async function getPoster({ Id, ImageTags }: JellyfinItem): Promise<ArrayBuffer> {
  const response = await ask(
    `/Items/${Id}/Images/Primary?tag=${ImageTags?.Primary}&maxWidth=500&quality=80&format=Webp`,
    { cache: "force-cache" },
  );
  return response.arrayBuffer();
}
