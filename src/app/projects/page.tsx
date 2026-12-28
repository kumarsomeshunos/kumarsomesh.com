import { CollectionPage } from "@/components/cards/CollectionPage";
import { pageMetadata } from "@/lib/metadata";
import { getProjects } from "@/models/projects";

export async function generateMetadata() {
  return pageMetadata(await getProjects());
}

export default async function ProjectsPage() {
  return <CollectionPage collection={await getProjects()} />;
}
