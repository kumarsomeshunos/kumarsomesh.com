import { CollectionPage } from "@/components/cards/CollectionPage";
import { pageMetadata } from "@/lib/metadata";
import { getVideos } from "@/models/videos";

export async function generateMetadata() {
  return pageMetadata(await getVideos());
}

export default async function VideosPage() {
  return <CollectionPage collection={await getVideos()} />;
}
