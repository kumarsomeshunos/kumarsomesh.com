import { notFound } from "next/navigation";
import nowKinds from "../../data/now/kinds.json";
import { getBooks } from "./books";
import { readItems } from "./data-files";
import { arrange } from "./items";
import { getSection } from "./site";
import type { Item, Now, NowKind } from "./types";

function getItems(kind: string): Promise<Item[]> {
  if (kind === "books") return getBooks();
  return readItems(`now/${kind}`).then(arrange);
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
