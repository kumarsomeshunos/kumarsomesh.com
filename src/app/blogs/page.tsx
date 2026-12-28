import { CollectionPage } from "@/components/cards/CollectionPage";
import { pageMetadata } from "@/lib/metadata";
import { getBlogs } from "@/models/blogs";

export async function generateMetadata() {
  return pageMetadata(await getBlogs());
}

export default async function BlogsPage() {
  return <CollectionPage collection={await getBlogs()} />;
}
