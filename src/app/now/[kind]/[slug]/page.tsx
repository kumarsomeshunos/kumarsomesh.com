import { ItemPage } from "@/components/item/ItemPage";
import { itemMetadata } from "@/lib/metadata";
import { findItem, getHtml } from "@/models/items";
import { getNote } from "@/models/notes";
import { getNow, getNowKind } from "@/models/now";

type Props = PageProps<"/now/[kind]/[slug]">;

export async function generateStaticParams() {
  const { kinds } = await getNow();
  return kinds.flatMap((kind) =>
    kind.items.map(({ slug }) => ({ kind: kind.slug, slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { kind, slug } = await params;
  const collection = await getNowKind(kind);
  return {
    ...itemMetadata(collection, findItem(collection, slug)),
    // The text comes from other places, and search engines prefer original pages.
    robots: { index: false, follow: true },
  };
}

export default async function NowItemPage({ params }: Props) {
  const { kind, slug } = await params;
  const collection = await getNowKind(kind);
  const item = findItem(collection, slug);
  return (
    <ItemPage
      item={item}
      section={collection}
      html={await getHtml(item)}
      note={await getNote(kind, item)}
    />
  );
}
