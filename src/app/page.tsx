import { Card } from "@/components/cards/Card";
import { Cards } from "@/components/cards/Cards";
import { CollectionCards } from "@/components/cards/CollectionCards";
import { Intro } from "@/components/shared/Intro";
import { JsonLd } from "@/components/shared/JsonLd";
import { Section } from "@/components/shared/Section";
import { homeMetadata } from "@/lib/metadata";
import { person } from "@/lib/structured-data";
import { getBlogs } from "@/models/blogs";
import { getNow } from "@/models/now";
import { getProjects } from "@/models/projects";
import { site } from "@/models/site";
import { getVideos } from "@/models/videos";

export const metadata = homeMetadata;

export default async function HomePage() {
  const [projects, videos, blogs, now] = await Promise.all([
    getProjects(),
    getVideos(),
    getBlogs(),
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
              latest && (
                <Card
                  key={kind.slug}
                  item={latest}
                  label={kind.singular}
                />
              )
            );
          })}
        </Cards>
      </Section>
    </>
  );
}
