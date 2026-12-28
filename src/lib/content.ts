import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import footerLinks from "../../data/footer-links.json";
import navigation from "../../data/navigation.json";
import nowKinds from "../../data/now/kinds.json";
import quotes from "../../data/quotes.json";
import sections from "../../data/sections.json";
import shareImage from "../../data/share.png";
import siteDetails from "../../data/site.json";
import socialLinks from "../../data/social-links.json";
import type {
  Collection,
  Details,
  Item,
  Now,
  NowKind,
  SectionInfo,
} from "./types";
import { getUploads } from "./youtube";

// The data folder is the site's database, and this is the only file that knows its
// layout. Pages wait for these functions, so a section can move to an API later
// without changing any page.

export const site = {
  ...siteDetails,
  shareImage: {
    url: shareImage.src,
    width: shareImage.width,
    height: shareImage.height,
    alt: siteDetails.shareImageAlt,
  },
  navigation: checkList("navigation.json", navigation, ["label", "href"]),
  footerLinks: checkList("footer-links.json", footerLinks, ["label", "href"]),
  socialLinks: checkList("social-links.json", socialLinks, ["label", "href"]),
  quotes: checkList("quotes.json", quotes, ["text", "author"]),
};

const dataFolder = path.join(process.cwd(), "data");

const monthAndYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// These files are edited by hand, so a mistake should name the file it is in.
async function readJson<T>(file: string): Promise<T> {
  const text = await readFile(path.join(dataFolder, file), "utf8");
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`data/${file} is not valid JSON`, { cause: error });
  }
}

function requireFields<T>(entry: T, fields: (keyof T)[], place: string) {
  for (const field of fields) {
    if (!entry[field]) {
      throw new Error(`data/${place} needs "${String(field)}"`);
    }
  }
}

function checkList<T>(file: string, entries: T[], fields: (keyof T)[]) {
  entries.forEach((entry, index) =>
    requireFields(entry, fields, `${file}, entry ${index + 1}`),
  );
  return entries;
}

function dateLabel(date: string) {
  return monthAndYear.format(new Date(date));
}

async function readItem(section: string, slug: string): Promise<Item> {
  const folder = `${section}/${slug}`;
  const [details, image] = await Promise.all([
    readJson<Details>(`${folder}/details.json`),
    getImage(folder, "thumbnail.webp"),
  ]);
  requireFields(
    details,
    ["title", "date", "summary", "imageAlt"],
    `${folder}/details.json`,
  );

  return {
    ...details,
    slug,
    path: `/${folder}`,
    label: details.label ?? dateLabel(details.date),
    image,
  };
}

async function readItems(section: string): Promise<Item[]> {
  const entries = await readdir(path.join(dataFolder, section), {
    withFileTypes: true,
  });
  return Promise.all(
    entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => readItem(section, entry.name)),
  );
}

function arrange(items: Item[]) {
  return items
    .filter((item) => !item.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

type SectionName = keyof typeof sections;

export function getSection(name: SectionName): SectionInfo {
  return { ...sections[name], path: `/${name}` };
}

type CollectionName = "projects" | "videos" | "blogs";

export async function getCollection(name: CollectionName): Promise<Collection> {
  const items = await readItems(name);
  if (name === "videos") items.push(...(await getNewUploads(items)));
  return { ...getSection(name), items: arrange(items) };
}

/** Videos that are on YouTube but have no folder yet. A folder's details win. */
async function getNewUploads(videos: Item[]): Promise<Item[]> {
  const known = new Set(videos.map((video) => video.youtube));
  const uploads = await getUploads(site.youtubeChannel);
  return uploads
    .filter((upload) => !known.has(upload.youtube))
    .map((upload) => ({ ...upload, label: dateLabel(upload.date) }));
}

export async function getNow(): Promise<Now> {
  const kinds = await Promise.all(
    Object.entries(nowKinds).map(async ([slug, info]) => ({
      ...info,
      slug,
      path: `/now/${slug}`,
      items: arrange(await readItems(`now/${slug}`)),
    })),
  );
  return { ...getSection("now"), kinds };
}

export async function getNowKind(slug: string): Promise<NowKind> {
  const { kinds } = await getNow();
  return kinds.find((kind) => kind.slug === slug) ?? notFound();
}

export function findItem(collection: Collection, slug: string): Item {
  return collection.items.find((item) => item.slug === slug) ?? notFound();
}

/** The item's full text, written in Markdown. */
export async function getText(item: Item): Promise<string> {
  return (
    item.text ??
    readFile(path.join(dataFolder, item.path, "content.md"), "utf8")
  );
}

/** Importing an image, rather than linking to it, gives its size and a cacheable address. */
export async function getImage(folder: string, file: string) {
  const name = file.replace(/\.webp$/, "");
  const image = await import(`../../data/${folder}/${name}.webp`);
  return image.default;
}
