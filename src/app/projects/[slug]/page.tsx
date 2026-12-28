import { ItemPage } from "@/components/item/ItemPage";
import { itemMetadata } from "@/lib/metadata";
import { findItem, getHtml } from "@/models/items";
import { getProjects } from "@/models/projects";

type Props = PageProps<"/projects/[slug]">;

export const dynamicParams = false;

export async function generateStaticParams() {
  const { items } = await getProjects();
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const collection = await getProjects();
  return itemMetadata(collection, findItem(collection, slug));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const collection = await getProjects();
  const item = findItem(collection, slug);
  return (
    <ItemPage item={item} section={collection} html={await getHtml(item)} />
  );
}
