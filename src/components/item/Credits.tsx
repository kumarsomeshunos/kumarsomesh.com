import type { Item } from "@/models/types";

const list = new Intl.ListFormat("en");

/** Who else worked on it and what it was built with, when there is anything to say. */
export function Credits({ item }: { item: Item }) {
  const others = item.authors ?? [];
  const technologies = item.technologies ?? [];

  return (
    <>
      {others.length > 0 && <p>Made with {list.format(others)}.</p>}
      {technologies.length > 0 && <p>Built with {list.format(technologies)}.</p>}
    </>
  );
}
