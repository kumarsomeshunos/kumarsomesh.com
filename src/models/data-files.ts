import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { StaticImageData } from "next/image";
import { formatMonth } from "@/lib/format";
import { requireFields } from "./checks";
import { site } from "./site";
import type { Details, Item } from "./types";

// Reads the folders in data/ that hold one item each.

const dataFolder = path.join(process.cwd(), "data");

async function readDetails(folder: string): Promise<Details> {
  const file = `${folder}/details.json`;
  const text = await readFile(path.join(dataFolder, file), "utf8");
  let details: Details;
  try {
    details = JSON.parse(text);
  } catch (error) {
    throw new Error(`data/${file} is not valid JSON`, { cause: error });
  }
  requireFields(details, ["title", "date", "summary", "imageAlt"], file);
  return details;
}

async function readItem(section: string, slug: string): Promise<Item> {
  const folder = `${section}/${slug}`;
  const [details, image] = await Promise.all([
    readDetails(folder),
    readImage(folder, "thumbnail.webp"),
  ]);

  return {
    ...details,
    authors: details.authors?.filter((name) => name !== site.name),
    slug,
    path: `/${folder}`,
    label: details.label ?? formatMonth(details.date),
    image,
  };
}

/** Every item in a section's folder, drafts included, in no particular order. */
export async function readItems(section: string): Promise<Item[]> {
  const entries = await readdir(path.join(dataFolder, section), {
    withFileTypes: true,
  });
  return Promise.all(
    entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => readItem(section, entry.name)),
  );
}

export function readText(folder: string): Promise<string> {
  return readFile(path.join(dataFolder, folder, "content.md"), "utf8");
}

/** Importing an image, rather than linking to it, gives its size and a cacheable address. */
export async function readImage(
  folder: string,
  file: string,
): Promise<StaticImageData> {
  const name = file.replace(/\.webp$/, "");
  const image = await import(`../../data/${folder}/${name}.webp`);
  return image.default;
}
