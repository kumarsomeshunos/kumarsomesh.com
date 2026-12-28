export type Item = {
  slug: string;
  title: string;
  /** Short line under the title, such as a date or "Reading now". */
  label: string;
  summary: string;
  image: string;
  /** What the photo shows, for people who can't see it. */
  imageAlt: string;
  body: string[];
  link?: { text: string; href: string };
};

export type Collection = {
  /** Where the collection lives, such as "/projects". */
  path: string;
  title: string;
  intro: string;
  /** Shown under the title in search results. */
  description: string;
  /** Text for links that lead back to the collection. */
  allLabel: string;
  items: Item[];
};

export type NowKind = Collection & {
  slug: string;
  /** One item of this kind, such as "Book". */
  singular: string;
};

export type Now = Omit<Collection, "items"> & { kinds: NowKind[] };
