import { CollectionCards } from "@/components/cards/CollectionCards";
import { Popup } from "@/components/layout/Popup";
import { Intro } from "@/components/shared/Intro";
import { JsonLd } from "@/components/shared/JsonLd";
import { Section } from "@/components/shared/Section";
import { homeMetadata } from "@/lib/metadata";
import { profile } from "@/lib/structured-data";
import { getHomeSections } from "@/models/home";
import { site } from "@/models/site";

export const metadata = homeMetadata;

export default async function HomePage() {
  const sections = await getHomeSections();

  return (
    <>
      <JsonLd data={profile} />
      <Popup {...site.popup} />
      <Intro title={site.greeting} text={site.intro} />
      {sections.map((section, index) => (
        <Section
          key={section.path}
          title={section.title}
          more={{ text: section.allLabel, href: section.path }}
        >
          <CollectionCards collection={section} eager={index === 0} />
        </Section>
      ))}
    </>
  );
}
