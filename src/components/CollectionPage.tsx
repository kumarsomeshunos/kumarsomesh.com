import type { Collection } from "@/content/types";
import { CollectionCards } from "./CollectionCards";
import { Intro } from "./Intro";

/** A page that lists everything in one collection. */
export function CollectionPage({ collection }: { collection: Collection }) {
  return (
    <>
      <Intro title={collection.title} text={collection.intro} />
      <CollectionCards collection={collection} heading="h2" eager />
    </>
  );
}
