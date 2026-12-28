import { CollectionPage } from "@/components/cards/CollectionPage";
import { pageMetadata } from "@/lib/metadata";
import { getNow, getNowKind } from "@/models/now";

type Props = PageProps<"/now/[kind]">;

export const dynamicParams = false;

export async function generateStaticParams() {
  const { kinds } = await getNow();
  return kinds.map(({ slug }) => ({ kind: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { kind } = await params;
  return pageMetadata(await getNowKind(kind));
}

export default async function NowKindPage({ params }: Props) {
  const { kind } = await params;
  return <CollectionPage collection={await getNowKind(kind)} />;
}
