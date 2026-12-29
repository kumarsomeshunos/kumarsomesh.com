import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

const api = "https://api.hardcover.app/v1/graphql";
const oneHour = 3600;
const timeLimit = 20_000;

/** Hardcover's number for a book that is being read. The other one asked for, 3, is read. */
export const readingNow = 2;

// Only books marked as public are asked for.
const query = `{
  me {
    user_books(
      where: { status_id: { _in: [${readingNow}, 3] }, privacy_setting_id: { _eq: 1 } }
      order_by: [{ status_id: asc }, { last_read_date: desc_nulls_last }, { id: desc }]
    ) {
      status_id
      date_added
      last_read_date
      book {
        slug
        title
        description
        image { url width height }
        contributions { contribution author { name } }
      }
    }
  }
}`;

export type HardcoverBook = {
  status_id: number;
  date_added: string;
  last_read_date: string | null;
  book: {
    slug: string;
    title: string;
    description: string | null;
    image: { url: string; width: number | null; height: number | null } | null;
    contributions: { contribution: string | null; author: { name: string } }[];
  };
};

export const isConnected = () => Boolean(process.env.HARDCOVER_API);

/** Where scripts/save-books.mjs keeps the books as they were at the last build. */
export const getSavedBooksPath = () => path.join(process.cwd(), "saved/books.json");

/** Fails when Hardcover does. `send` is there for the script, which is more patient. */
export async function askForBooks(send: typeof fetch = fetch): Promise<HardcoverBook[]> {
  const response = await send(api, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.HARDCOVER_API}`,
    },
    body: JSON.stringify({ query }),
    next: { revalidate: oneHour },
    signal: AbortSignal.timeout(timeLimit),
  });
  if (!response.ok) {
    throw new Error(`Hardcover answered ${response.status}`);
  }
  // A rejected query still answers 200, with a list of errors.
  const { data, errors } = await response.json();
  if (errors) {
    throw new Error(`Hardcover rejected the query: ${errors[0].message}`);
  }
  return data.me[0].user_books;
}

/**
 * The books being read, then the ones already read, checked once an hour.
 * When Hardcover fails, the saved books are shown instead. Needs HARDCOVER_API.
 * Next.js remembers GET requests within a page by itself, but this is a POST,
 * so it needs `cache`.
 */
export const getReadingList = cache(async (): Promise<HardcoverBook[]> => {
  if (!isConnected()) return [];
  try {
    return await askForBooks();
  } catch (error) {
    const saved = await readFile(getSavedBooksPath(), "utf8").catch(() => undefined);
    if (!saved) throw error;
    console.error("Showing the saved books:", error);
    return JSON.parse(saved);
  }
});
