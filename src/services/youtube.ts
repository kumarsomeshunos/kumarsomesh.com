import type { WithPicture } from "./picture";

const api = "https://www.googleapis.com/youtube/v3";

type YouTubeVideo = {
  id: string;
  snippet: {
    title: string;
    description: string;
    publishedAt: string;
    thumbnails: Partial<Record<"maxres" | "medium", { url: string }>>;
  };
  contentDetails: { duration: string };
};

export type Upload = {
  id: string;
  title: string;
  description: string;
  /** Such as "2026-12-28". */
  date: string;
  /** Such as "PT9M8S". */
  duration: string;
};

async function request<T>(
  resource: string,
  query: Record<string, string>,
  send: typeof fetch,
): Promise<T[]> {
  const response = await send(`${api}/${resource}?${new URLSearchParams(query)}`, {
    headers: { "X-Goog-Api-Key": process.env.YOUTUBE_API_KEY ?? "" },
  });
  if (!response.ok) throw new Error(`answered ${response.status} for ${resource}`);
  return (await response.json()).items;
}

/** The channel's newest 50 videos. Needs YOUTUBE_API_KEY. */
export async function getUploads(
  channel: string,
  send = fetch,
): Promise<WithPicture<Upload>[]> {
  // Every channel has an uploads playlist, named after the channel.
  const uploads = await request<{ contentDetails: { videoId: string } }>(
    "playlistItems",
    {
      part: "contentDetails",
      playlistId: channel.replace(/^UC/, "UU"),
      maxResults: "50",
    },
    send,
  );
  const videos = await request<YouTubeVideo>(
    "videos",
    {
      part: "snippet,contentDetails",
      id: uploads.map((upload) => upload.contentDetails.videoId).join(),
    },
    send,
  );
  return videos.map(({ id, snippet, contentDetails }) => {
    const { url } = (snippet.thumbnails.maxres ?? snippet.thumbnails.medium)!;
    return {
      id,
      title: snippet.title,
      description: snippet.description,
      date: snippet.publishedAt.slice(0, 10),
      duration: contentDetails.duration,
      picture: url,
      getPicture: () => send(url),
    };
  });
}
