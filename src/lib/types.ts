import type { StaticImageData } from "next/image";

/** What details.json holds for one project, video, post, book, movie, album or game. */
export type Details = {
  title: string;
  /** Year, month and day, such as "2026-10-12". Newest items come first. */
  date: string;
  updated?: string;
  /** Shown in place of the date, such as "Reading now". */
  label?: string;
  /** Hides an unfinished item from the site. */
  draft?: boolean;
  summary: string;
  /** Longer text for search results, used in place of the summary. */
  description?: string;
  /** What the thumbnail shows, for people who can't see it. */
  imageAlt: string;
  authors?: string[];
  links?: { text: string; href: string }[];
  technologies?: string[];
  tags?: string[];
  status?: string;
  version?: string;
  codeName?: string;
  license?: string;
};

export type Item = Details & {
  slug: string;
  /** Folder inside data, such as "projects/dutch". */
  folder: string;
  /** Address on the site, such as "/projects/dutch". */
  path: string;
  label: string;
  image: StaticImageData;
};

export type SectionInfo = {
  path: string;
  title: string;
  intro: string;
  /** Shown under the title in search results. */
  description: string;
  /** Text for links that lead back to the section. */
  allLabel: string;
};

export type Quote = { text: string; author: string };

export type Collection = SectionInfo & { items: Item[] };

export type NowKind = Collection & {
  slug: string;
  /** One item of this kind, such as "Book". */
  singular: string;
};

export type Now = SectionInfo & { kinds: NowKind[] };
