import { notFound } from "next/navigation";
import { renderMarkdown } from "@/lib/markdown";
import { readImage, readText } from "./data-files";
import type { Collection, Item } from "./types";

/** Leaves out drafts and puts the newest first. */
export function arrange(items: Item[]): Item[] {
  return items
    .filter((item) => !item.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function findItem(collection: Collection, slug: string): Item {
  return collection.items.find((item) => item.slug === slug) ?? notFound();
}

/** The item's full text as HTML. */
export async function getHtml(item: Item): Promise<string> {
  const folder = item.path.slice(1);
  const text = item.text ?? (await readText(folder));
  return renderMarkdown(text, (file) => readImage(folder, file));
}
