import { CollectionPage } from "@/components/CollectionPage";
import { getCollection } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata(await getCollection("blogs"));
}

export default async function BlogsPage() {
  return <CollectionPage collection={await getCollection("blogs")} />;
}
