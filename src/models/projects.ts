import { readItems } from "./data-files";
import { arrange } from "./items";
import { getSection } from "./site";
import type { Collection } from "./types";

export async function getProjects(): Promise<Collection> {
  return { ...getSection("projects"), items: arrange(await readItems("projects")) };
}
