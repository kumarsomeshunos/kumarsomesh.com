import { permanentRedirect } from "next/navigation";
import { ItemPage } from "@/components/item/ItemPage";
import { VideoPlayer } from "@/components/item/VideoPlayer";
import { itemMetadata } from "@/lib/metadata";
import { findItem, getHtml } from "@/models/items";
import { getVideos, playLabel } from "@/models/videos";

type Props = PageProps<"/videos/[slug]">;

export async function generateStaticParams() {
  const { items } = await getVideos();
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const collection = await getVideos();
  return itemMetadata(collection, findItem(collection, slug));
}

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;
  const collection = await getVideos();
  // The previous site used YouTube's id as the address.
  const moved = collection.items.find(({ youtube }) => youtube === slug);
  if (moved) permanentRedirect(moved.path);

  const item = findItem(collection, slug);
  return (
    <ItemPage
      item={item}
      section={collection}
      html={await getHtml(item)}
      player={
        item.youtube && (
          <VideoPlayer
            id={item.youtube}
            title={item.title}
            image={item.image}
            label={playLabel}
          />
        )
      }
    />
  );
}
