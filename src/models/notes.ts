import { readFile } from "node:fs/promises";
import path from "node:path";
import sections from "../../data/pages/sections.json";
import { renderMarkdown } from "@/lib/markdown";
import { readImage } from "./data-files";
import type { Item, Note } from "./types";

/** My own words about a book, movie, song or game, from data/now/notes. Most have none. */
export async function getNote(kind: string, { slug }: Item): Promise<Note | undefined> {
  const folder = `now/notes/${kind}`;
  try {
    const text = await readFile(path.join(process.cwd(), "data", folder, `${slug}.md`), "utf8");
    const html = await renderMarkdown(text, (file) => readImage(folder, file));
    return html.trim() ? { title: sections.now.notes, html } : undefined;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
}
