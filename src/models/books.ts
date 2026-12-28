import words from "../../data/now/books.json";
import { escapeMarkdown } from "@/lib/format";
import {
  getReadingList,
  readingNow,
  type HardcoverBook,
} from "@/services/hardcover";
import type { Item } from "./types";

const list = new Intl.ListFormat("en");

/** Books come only from Hardcover. One without a cover is left out until it has one. */
export async function getBooks(): Promise<Item[]> {
  const books = await getReadingList();
  return books.filter(({ book }) => book.image).map(toItem);
}

function toItem({ status_id, date_added, last_read_date, book }: HardcoverBook): Item {
  const authors = book.contributions
    .filter(({ contribution }) => !contribution || contribution === "Author")
    .map(({ author }) => author.name.replace(/\s+/g, " "));
  const { url, width, height } = book.image!;
  const description = book.description ?? "";

  return {
    slug: book.slug,
    path: `/now/books/${book.slug}`,
    title: book.title,
    date: last_read_date ?? date_added,
    label: status_id === readingNow ? words.reading : words.read,
    summary: `${words.by} ${list.format(authors)}`,
    description: description.split("\n\n")[0].replace(/\s+/g, " ") || undefined,
    imageAlt: `${words.cover} ${book.title}.`,
    image: { src: url, width: width ?? 400, height: height ?? 600 },
    wholeImage: true,
    links: [{ text: words.link, href: `https://hardcover.app/books/${book.slug}` }],
    // Anyone can edit a description on Hardcover, so it is only trusted as plain text.
    text: escapeMarkdown(description),
  };
}
