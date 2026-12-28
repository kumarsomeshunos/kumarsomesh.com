import type { Collection } from "@/content/types";
import { Card } from "./Card";
import { Cards } from "./Cards";

type Props = {
  collection: Collection;
  /** Show only the first few items. */
  limit?: number;
  heading?: "h2" | "h3";
  /** Set on the first cards of a page, so their photos load straight away. */
  eager?: boolean;
};

export function CollectionCards({ collection, limit, heading, eager }: Props) {
  return (
    <Cards>
      {collection.items.slice(0, limit).map((item, index) => (
        <Card
          key={item.slug}
          item={item}
          href={`${collection.path}/${item.slug}`}
          heading={heading}
          eager={eager && index < 3}
        />
      ))}
    </Cards>
  );
}
