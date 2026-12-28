import { ItemPage } from "@/components/ItemPage";
import { findItem, getCollection } from "@/lib/content";
import { itemMetadata } from "@/lib/metadata";

type Props = PageProps<"/videos/[slug]">;

export const dynamicParams = false;

export async function generateStaticParams() {
  const { items } = await getCollection("videos");
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const collection = await getCollection("videos");
  return itemMetadata(collection, findItem(collection, slug));
}

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;
  const collection = await getCollection("videos");
  return <ItemPage item={findItem(collection, slug)} collection={collection} />;
}
