import type { WithPicture } from "./picture";

const api = "https://api.hardcover.app/v1/graphql";

/** Hardcover's number for a book that is being read. The other one asked for, 3, is read. */
const readingNow = 2;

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
        image { url }
        contributions { contribution author { name } }
      }
    }
  }
}`;

type HardcoverBook = {
  status_id: number;
  date_added: string;
  last_read_date: string | null;
  book: {
    slug: string;
    title: string;
    description: string | null;
    image: { url: string } | null;
    contributions: { contribution: string | null; author: { name: string } }[];
  };
};

export type Book = {
  slug: string;
  title: string;
  authors: string[];
  description: string;
  isReading: boolean;
  /** Such as "2026-12". */
  month: string;
};

/**
 * The books being read, then the ones already read. One without a cover is left
 * out until it has one. Needs HARDCOVER_API.
 */
export async function getBooks(send = fetch): Promise<WithPicture<Book>[]> {
  const response = await send(api, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.HARDCOVER_API}`,
    },
    body: JSON.stringify({ query }),
  });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  // A rejected query still answers 200, with a list of errors.
  const { data, errors } = await response.json();
  if (errors) throw new Error(`rejected the query: ${errors[0].message}`);
  const books: HardcoverBook[] = data.me[0].user_books;
  return books.flatMap((entry) => toBook(entry, send));
}

function toBook(
  { status_id, date_added, last_read_date, book }: HardcoverBook,
  send: typeof fetch,
): WithPicture<Book>[] {
  const { slug, title, description, image, contributions } = book;
  if (!image) return [];
  return [
    {
      slug,
      title,
      authors: contributions
        .filter(({ contribution }) => !contribution || contribution === "Author")
        .map(({ author }) => author.name.replace(/\s+/g, " ")),
      description: description ?? "",
      isReading: status_id === readingNow,
      month: (last_read_date ?? date_added).slice(0, 7),
      picture: image.url,
      getPicture: () => send(image.url),
    },
  ];
}
