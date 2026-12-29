import homePage from "../../data/pages/home.json";
import { getBlogs } from "./blogs";
import { checkList } from "./checks";
import { getNow } from "./now";
import { getProjects } from "./projects";
import type { Collection } from "./types";
import { getVideos } from "./videos";

const sections: Record<string, () => Promise<Collection>> = {
  projects: getProjects,
  videos: getVideos,
  blogs: getBlogs,
  now: getLatestOfEachKind,
};

const { sections: layout, ...top } = homePage;

/** The words and buttons at the top of the homepage. */
export const homeTop = {
  ...top,
  buttons: checkList("pages/home.json", top.buttons, ["label", "href"]),
};

/** The homepage's sections, in the order and with the number of items set in home.json. */
export function getHomeSections(): Promise<Collection[]> {
  return Promise.all(
    checkList("pages/home.json", layout, ["section", "items"]).map(
      async ({ section, items }) => {
        if (!sections[section]) {
          throw new Error(`data/pages/home.json has an unknown section, "${section}"`);
        }
        const collection = await sections[section]();
        return { ...collection, items: collection.items.slice(0, items) };
      },
    ),
  );
}

/** The newest book, movie, album and game, each labelled with what it is. */
async function getLatestOfEachKind(): Promise<Collection> {
  const { kinds, ...section } = await getNow();
  return {
    ...section,
    columns: 4,
    items: kinds.map(({ items, singular }) => ({ ...items[0], label: singular })),
  };
}
