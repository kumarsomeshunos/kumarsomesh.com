import { ItemPage } from "@/components/item/ItemPage";
import { JsonLd } from "@/components/shared/JsonLd";
import { itemMetadata } from "@/lib/metadata";
import { blogPosting } from "@/lib/structured-data";
import { getBlogs } from "@/models/blogs";
import { findItem, getHtml } from "@/models/items";

type Props = PageProps<"/blogs/[slug]">;

export const dynamicParams = false;

export async function generateStaticParams() {
  const { items } = await getBlogs();
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const collection = await getBlogs();
  return itemMetadata(collection, findItem(collection, slug));
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const collection = await getBlogs();
  const post = findItem(collection, slug);

  return (
    <>
      <JsonLd data={blogPosting(post)} />
      <ItemPage item={post} section={collection} html={await getHtml(post)} />
    </>
  );
}
