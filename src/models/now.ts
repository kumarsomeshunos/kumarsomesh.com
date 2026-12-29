import { notFound } from "next/navigation";
import nowKinds from "../../data/now/kinds.json";
import { getBooks } from "./books";
import { readItems } from "./data-files";
import { getGames } from "./games";
import { arrange } from "./items";
import { getMovies } from "./movies";
import { getSection } from "./site";
import type { Item, Now, NowKind } from "./types";

/** The kinds that come from outside apps. Any other has its items in data/now. */
const sources: Record<string, () => Promise<Item[]>> = {
  books: getBooks,
  movies: getMovies,
  games: getGames,
};

function getItems(kind: string): Promise<Item[]> {
  return sources[kind]?.() ?? readItems(`now/${kind}`).then(arrange);
}

function isKind(slug: string): slug is keyof typeof nowKinds {
  return Object.hasOwn(nowKinds, slug);
}

async function readKind(slug: keyof typeof nowKinds): Promise<NowKind> {
  return {
    ...nowKinds[slug],
    slug,
    path: `/now/${slug}`,
    items: await getItems(slug),
  };
}

/** A kind with nothing in it is left out. */
export async function getNow(): Promise<Now> {
  const kinds = await Promise.all(Object.keys(nowKinds).filter(isKind).map(readKind));
  return {
    ...getSection("now"),
    kinds: kinds.filter(({ items }) => items.length > 0),
  };
}

/** Asks only the app this kind comes from, so the others can't break its pages. */
export async function getNowKind(slug: string): Promise<NowKind> {
  if (!isKind(slug)) notFound();
  const kind = await readKind(slug);
  return kind.items.length > 0 ? kind : notFound();
}
