import { notFound } from "next/navigation";
import nowKinds from "../../data/now/kinds.json";
import { readItems } from "./data-files";
import { arrange } from "./items";
import { getSection } from "./site";
import type { Now, NowKind } from "./types";

export async function getNow(): Promise<Now> {
  const kinds = await Promise.all(
    Object.entries(nowKinds).map(async ([slug, info]) => ({
      ...info,
      slug,
      path: `/now/${slug}`,
      items: arrange(await readItems(`now/${slug}`)),
    })),
  );
  return { ...getSection("now"), kinds };
}

export async function getNowKind(slug: string): Promise<NowKind> {
  const { kinds } = await getNow();
  return kinds.find((kind) => kind.slug === slug) ?? notFound();
}
