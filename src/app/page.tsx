import { Card } from "@/components/Card";
import { Cards } from "@/components/Cards";
import { CollectionCards } from "@/components/CollectionCards";
import { Intro } from "@/components/Intro";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { getCollection, getNow } from "@/lib/content";
import { homeMetadata } from "@/lib/metadata";
import { person } from "@/lib/structured-data";

export const metadata = homeMetadata;

export default async function HomePage() {
  const [projects, videos, blogs, now] = await Promise.all([
    getCollection("projects"),
    getCollection("videos"),
    getCollection("blogs"),
    getNow(),
  ]);

  return (
    <>
      <JsonLd data={person} />
      <Intro title={site.greeting} text={site.intro} />

      {[projects, videos, blogs].map((collection, index) => (
        <Section
          key={collection.path}
          title={collection.title}
          more={{ text: collection.allLabel, href: collection.path }}
        >
          <CollectionCards
            collection={collection}
            limit={3}
            eager={index === 0}
          />
        </Section>
      ))}

      <Section
        title={now.title}
        more={{ text: now.allLabel, href: now.path }}
      >
        <Cards columns={4}>
          {now.kinds.map((kind) => {
            const [latest] = kind.items;
            return (
              <Card
                key={kind.slug}
                item={latest}
                href={`${kind.path}/${latest.slug}`}
                label={kind.singular}
              />
            );
          })}
        </Cards>
      </Section>
    </>
  );
}
