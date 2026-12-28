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
  /** Who else worked on it. */
  authors?: string[];
  links?: { text: string; href: string }[];
  technologies?: string[];
  tags?: string[];
  status?: string;
  version?: string;
  codeName?: string;
  license?: string;
  /** The video's id on YouTube. */
  youtube?: string;
};

export type Item = Details & {
  slug: string;
  /** Address on the site, such as "/projects/dutch". */
  path: string;
  label: string;
  image: StaticImageData;
  /** Show the whole image instead of cropping it, as for a poster. */
  wholeImage?: boolean;
  /** Show the image as it is, because Amplify can't make smaller copies of it. */
  imageAsIs?: boolean;
  /** The full text, for items that have no content.md. */
  text?: string;
};

export type PageInfo = {
  path: string;
  title: string;
  intro: string;
  /** Shown under the title in search results. */
  description: string;
};

export type SectionInfo = PageInfo & {
  /** Text for links that lead back to the section. */
  allLabel: string;
};

export type Link = { label: string; href: string };

/** One change to the site. The text is Markdown. */
export type Update = { date: string; title: string; text?: string };

/** Everything that changed on one day, such as "Dec 28, 2026". */
export type UpdateDay = {
  label: string;
  updates: { title: string; html?: string }[];
};

export type Quote = { text: string; author: string };

export type Collection = SectionInfo & {
  items: Item[];
  /** How many cards fit in a row. Three when left out. */
  columns?: 3 | 4;
};

export type NowKind = Collection & {
  slug: string;
  /** One item of this kind, such as "Book". */
  singular: string;
};

export type Now = SectionInfo & { kinds: NowKind[] };

/** What a visitor writes in the contact form. */
export type Message = { name: string; email: string; message: string };

/** What happened to the form. The message comes back when it has to be sent again. */
export type FormState = {
  result?: "sent" | "invalid" | "failed";
  message?: Message;
};
