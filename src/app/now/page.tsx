import { CollectionCards } from "@/components/CollectionCards";
import { Intro } from "@/components/Intro";
import { KindLinks } from "@/components/KindLinks";
import { Section } from "@/components/Section";
import { getNow } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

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
