import { ItemPage } from "@/components/ItemPage";
import { findItem, getNow, getNowKind } from "@/lib/content";
import { itemMetadata } from "@/lib/metadata";

type Props = PageProps<"/now/[kind]/[slug]">;

export const dynamicParams = false;

export async function generateStaticParams() {
  const { kinds } = await getNow();
  return kinds.flatMap((kind) =>
    kind.items.map(({ slug }) => ({ kind: kind.slug, slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { kind, slug } = await params;
  const collection = await getNowKind(kind);
  return itemMetadata(collection, findItem(collection, slug));
}

export default async function NowItemPage({ params }: Props) {
  const { kind, slug } = await params;
  const collection = await getNowKind(kind);
  return <ItemPage item={findItem(collection, slug)} collection={collection} />;
}
