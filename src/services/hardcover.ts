import { cache } from "react";
import { retryWhenBusy } from "@/lib/retry";

const api = "https://api.hardcover.app/v1/graphql";
const oneHour = 3600;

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

/**
 * The books being read, then the ones already read, checked once an hour.
 * Needs HARDCOVER_API. Next.js remembers GET requests within a page by itself,
 * but this is a POST, so it needs `cache`.
 */
export const getReadingList = cache(async (): Promise<HardcoverBook[]> => {
  const key = process.env.HARDCOVER_API;
  if (!key) return [];

  const response = await retryWhenBusy(() =>
    fetch(api, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({ query }),
      next: { revalidate: oneHour },
    }),
  );
  // Pages that already exist stay online when this fails.
  if (!response.ok) {
    throw new Error(`Hardcover answered ${response.status}`);
  }
  // A rejected query still answers 200, with a list of errors.
  const { data, errors } = await response.json();
  if (errors) {
    throw new Error(`Hardcover rejected the query: ${errors[0].message}`);
  }
  return data.me[0].user_books;
});
