import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { nowInfo, nowKinds, sections } from "@data/sections";
import type { Collection, Details, Item, Now, NowKind } from "./types";

// The only file that knows where the content comes from. Pages wait for these
// functions, so a section can move to an API later without changing any page.

const dataFolder = path.join(process.cwd(), "data");

const monthAndYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

async function readItem(section: string, slug: string): Promise<Item> {
  const folder = `${section}/${slug}`;
  const [json, image] = await Promise.all([
    readFile(path.join(dataFolder, folder, "details.json"), "utf8"),
    getImage(folder, "thumbnail.webp"),
  ]);
  const details: Details = JSON.parse(json);

  return {
    ...details,
    slug,
    folder,
    path: `/${folder}`,
    label: details.label ?? monthAndYear.format(new Date(details.date)),
    image,
  };
}

async function readItems(section: string): Promise<Item[]> {
  const entries = await readdir(path.join(dataFolder, section), {
    withFileTypes: true,
  });
  const items = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => readItem(section, entry.name)),
  );

  return items
    .filter((item) => !item.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export type CollectionName = keyof typeof sections;

export async function getCollection(name: CollectionName): Promise<Collection> {
  return { ...sections[name], items: await readItems(name) };
}

export async function getNow(): Promise<Now> {
  const kinds = await Promise.all(
    Object.entries(nowKinds).map(async ([slug, info]) => ({
      ...info,
      slug,
      items: await readItems(`now/${slug}`),
    })),
  );
  return { ...nowInfo, kinds };
}

export async function getNowKind(slug: string): Promise<NowKind> {
  const { kinds } = await getNow();
  return kinds.find((kind) => kind.slug === slug) ?? notFound();
}

export function findItem(collection: Collection, slug: string): Item {
  return collection.items.find((item) => item.slug === slug) ?? notFound();
}

/** The item's full text, written in Markdown. */
export function getText(item: Item): Promise<string> {
  return readFile(path.join(dataFolder, item.folder, "content.md"), "utf8");
}

/** Importing an image, rather than linking to it, gives its size and a cacheable address. */
export async function getImage(folder: string, file: string) {
  const name = file.replace(/\.webp$/, "");
  const image = await import(`../../data/${folder}/${name}.webp`);
  return image.default;
}
