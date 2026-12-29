import saved from "../../data/saved/books.json";
import words from "../../data/now/books.json";
import { escapeMarkdown } from "@/lib/format";
import type { Book } from "@/services/hardcover";
import { readImage } from "./data-files";
import type { Item } from "./types";

const list = new Intl.ListFormat("en");

/** Books come only from Hardcover, in its order: the ones being read first. */
export function getBooks(): Promise<Item[]> {
  return Promise.all(saved.map(toItem));
}

async function toItem(book: Book): Promise<Item> {
  const { slug, title, authors, description, isReading, month } = book;
  return {
    slug,
    path: `/now/books/${slug}`,
    title,
    date: month,
    label: isReading ? words.reading : words.read,
    summary: `${words.by} ${list.format(authors)}`,
    description: description.split("\n\n")[0].replace(/\s+/g, " ") || undefined,
    imageAlt: `${words.cover} ${title}.`,
    image: await readImage("saved/books", `${slug}.webp`),
    links: [{ text: words.link, href: `https://hardcover.app/books/${slug}` }],
    // Anyone can edit a description on Hardcover, so it is only trusted as plain text.
    text: escapeMarkdown(description),
  };
}
