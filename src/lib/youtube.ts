import type { Item } from "./types";

const api = "https://www.googleapis.com/youtube/v3";
const oneHour = 3600;

type Thumbnail = { url: string; width: number; height: number };

type Video = {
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
  // Pages that already exist stay online when this fails.
  if (!response.ok) {
    throw new Error(`YouTube answered ${response.status} for ${resource}`);
  }
  return (await response.json()).items;
}

/** Everything but the label, which is worked out from the date like any other item's. */
type Upload = Omit<Item, "label">;

/** The channel's newest 50 videos, checked once an hour. Needs YOUTUBE_API_KEY. */
export async function getUploads(channel: string): Promise<Upload[]> {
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
  const videos = await request<Video>(
    "videos",
    {
      part: "snippet,contentDetails",
      id: uploads.map((upload) => upload.contentDetails.videoId).join(),
    },
    key,
  );
  return videos.map(toItem);
}

function toItem({ id, snippet, contentDetails }: Video): Upload {
  const { title, description, publishedAt, thumbnails } = snippet;
  const { url, width, height } = (thumbnails.maxres ?? thumbnails.medium)!;
  const slug = toSlug(title);

  return {
    slug,
    path: `/videos/${slug}`,
    youtube: id,
    title,
    date: publishedAt.slice(0, 10),
    summary: toLength(contentDetails.duration),
    description: description.split("\n\n")[0].replace(/\s+/g, " "),
    imageAlt: `Thumbnail of the video "${title}".`,
    image: { src: url, width, height },
    links: [
      { text: "Watch on YouTube", href: `https://www.youtube.com/watch?v=${id}` },
    ],
    text: toMarkdown(description),
  };
}

function toSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

/** Turns YouTube's "PT9M8S" into "9 minutes". */
function toLength(duration: string) {
  const [, hours = 0, minutes = 0, seconds = 0] =
    duration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/) ?? [];
  const total = Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
  const [amount, unit] =
    total < 60 ? [total, "second"] : [Math.round(total / 60), "minute"];
  return `${amount} ${unit}${amount === 1 ? "" : "s"}`;
}

/** Descriptions are plain text, so their lists, dividers and line breaks need translating. */
export function toMarkdown(description: string) {
  return description
    .replace(/^━+$/gm, "")
    .replace(/^(#[\p{L}\p{N}_]+\s*)+$/gmu, "")
    .replace(/^[▸→]\s*/gm, "- ")
    .replace(/^(\d+:\d{2}(:\d{2})?) /gm, "- $1 ")
    // A space at the end of a line means the sentence carries on.
    .replace(/(\S)\n(?=\S)/g, "$1  \n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
