const api = "https://www.googleapis.com/youtube/v3";
const oneHour = 3600;

type Thumbnail = { url: string; width: number; height: number };

export type YouTubeVideo = {
  id: string;
  snippet: {
    title: string;
    description: string;
    publishedAt: string;
    thumbnails: Partial<Record<"maxres" | "medium", Thumbnail>>;
  };
  contentDetails: { duration: string };
};

async function request<T>(
  resource: string,
  query: Record<string, string>,
  key: string,
): Promise<T[]> {
  const response = await fetch(`${api}/${resource}?${new URLSearchParams(query)}`, {
    headers: { "X-Goog-Api-Key": key },
    next: { revalidate: oneHour },
  });
  // This stops a build. On the live site, the page being made fails.
  if (!response.ok) {
    throw new Error(`YouTube answered ${response.status} for ${resource}`);
  }
  return (await response.json()).items;
}

/** The channel's newest 50 videos, checked once an hour. Needs YOUTUBE_API_KEY. */
export async function getChannelVideos(channel: string): Promise<YouTubeVideo[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return [];

  // Every channel has an uploads playlist, named after the channel.
  const uploads = await request<{ contentDetails: { videoId: string } }>(
    "playlistItems",
    {
      part: "contentDetails",
      playlistId: channel.replace(/^UC/, "UU"),
      maxResults: "50",
    },
    key,
  );
  return request<YouTubeVideo>(
    "videos",
    {
      part: "snippet,contentDetails",
      id: uploads.map((upload) => upload.contentDetails.videoId).join(),
    },
    key,
  );
}
