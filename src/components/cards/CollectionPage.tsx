import type { Collection } from "@/models/types";
import { Intro } from "../shared/Intro";
import { CollectionCards } from "./CollectionCards";

/** A page that lists everything in one collection. */
export function CollectionPage({ collection }: { collection: Collection }) {
  return (
    <>
      <Intro title={collection.title} text={collection.intro} />
      <CollectionCards collection={collection} heading="h2" eager />
    </>
  );
}
