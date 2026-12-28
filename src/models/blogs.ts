import { readItems } from "./data-files";
import { arrange } from "./items";
import { getSection } from "./site";
import type { Collection } from "./types";

export async function getBlogs(): Promise<Collection> {
  return { ...getSection("blogs"), items: arrange(await readItems("blogs")) };
}
