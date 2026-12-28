import { ItemPage } from "@/components/ItemPage";
import { findItem, getCollection } from "@/lib/content";
import { itemMetadata } from "@/lib/metadata";

type Props = PageProps<"/blogs/[slug]">;

export const dynamicParams = false;

export async function generateStaticParams() {
  const { items } = await getCollection("blogs");
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return itemMetadata(findItem(await getCollection("blogs"), slug));
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const collection = await getCollection("blogs");
  return <ItemPage item={findItem(collection, slug)} collection={collection} />;
}
