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

/** A kind with nothing in it is left out. */
export async function getNow(): Promise<Now> {
  const kinds = await Promise.all(
    Object.entries(nowKinds).map(async ([slug, info]) => ({
      ...info,
      slug,
      path: `/now/${slug}`,
      items: await getItems(slug),
    })),
  );
  return {
    ...getSection("now"),
    kinds: kinds.filter(({ items }) => items.length > 0),
  };
}

export async function getNowKind(slug: string): Promise<NowKind> {
  const { kinds } = await getNow();
  return kinds.find((kind) => kind.slug === slug) ?? notFound();
}
