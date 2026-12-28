import { CollectionCards } from "@/components/cards/CollectionCards";
import { Intro } from "@/components/shared/Intro";
import { KindLinks } from "@/components/cards/KindLinks";
import { Section } from "@/components/shared/Section";
import { pageMetadata } from "@/lib/metadata";
import { getNow } from "@/models/now";

export async function generateMetadata() {
  return pageMetadata(await getNow());
}

export default async function NowPage() {
  const now = await getNow();

  return (
    <>
      <Intro title={now.title} text={now.intro}>
        <KindLinks kinds={now.kinds} />
      </Intro>
      {now.kinds.map((kind, index) => (
        <Section key={kind.slug} title={kind.title}>
          <CollectionCards collection={kind} limit={3} eager={index === 0} />
        </Section>
      ))}
    </>
  );
}
