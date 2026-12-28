import { CollectionPage } from "@/components/CollectionPage";
import { getCollection } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata(await getCollection("projects"));
}

export default async function ProjectsPage() {
  return <CollectionPage collection={await getCollection("projects")} />;
}
