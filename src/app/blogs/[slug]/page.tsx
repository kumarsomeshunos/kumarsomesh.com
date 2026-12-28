import { ItemPage } from "@/components/ItemPage";
import { JsonLd } from "@/components/JsonLd";
import { findItem, getCollection } from "@/lib/content";
import { itemMetadata } from "@/lib/metadata";
import { blogPosting } from "@/lib/structured-data";

type Props = PageProps<"/blogs/[slug]">;

export const dynamicParams = false;

export async function generateStaticParams() {
  const { items } = await getCollection("blogs");
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const collection = await getCollection("blogs");
  return itemMetadata(collection, findItem(collection, slug));
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const collection = await getCollection("blogs");
  const post = findItem(collection, slug);

  return (
    <>
      <JsonLd data={blogPosting(collection, post)} />
      <ItemPage item={post} collection={collection} />
    </>
  );
}
