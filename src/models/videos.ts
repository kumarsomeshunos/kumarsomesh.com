import sections from "../../data/pages/sections.json";
import saved from "../../data/saved/videos.json";
import { formatMonth } from "@/lib/format";
import type { Upload } from "@/services/youtube";
import { readImage, readItems } from "./data-files";
import { arrange } from "./items";
import { getSection } from "./site";
import type { Collection, Item } from "./types";

/** What the button on a video says to people who can't see it. */
export const playLabel = sections.videos.play;

const uploads: (Upload & { slug: string })[] = saved;

/** Videos come from data/videos and from YouTube. A folder's details win. */
export async function getVideos(): Promise<Collection> {
  const videos = await readItems("videos");
  const known = new Set(videos.map((video) => video.youtube));
  const newUploads = await Promise.all(
    uploads.filter(({ id }) => !known.has(id)).map(toItem),
  );
  return {
    ...getSection("videos"),
    items: arrange([...videos, ...newUploads]),
  };
}

async function toItem(upload: Upload & { slug: string }): Promise<Item> {
  const { id, slug, title, description, date, duration } = upload;
  return {
    slug,
    path: `/videos/${slug}`,
    youtube: id,
    title,
    date,
    label: formatMonth(date),
    summary: toLength(duration),
    description: description.split("\n\n")[0].replace(/\s+/g, " "),
    imageAlt: `Thumbnail of the video "${title}".`,
    image: await readImage("saved/videos", `${slug}.webp`),
    links: [
      { text: "Watch on YouTube", href: `https://www.youtube.com/watch?v=${id}` },
    ],
    text: toMarkdown(description),
  };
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
function toMarkdown(description: string) {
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
