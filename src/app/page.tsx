import { CollectionCards } from "@/components/cards/CollectionCards";
import { Popup } from "@/components/layout/Popup";
import { ButtonRow } from "@/components/shared/ButtonRow";
import { Intro } from "@/components/shared/Intro";
import { JsonLd } from "@/components/shared/JsonLd";
import { Section } from "@/components/shared/Section";
import { homeMetadata } from "@/lib/metadata";
import { profile } from "@/lib/structured-data";
import { getHomeSections, homeTop } from "@/models/home";
import { site } from "@/models/site";

export const metadata = homeMetadata;

export default async function HomePage() {
  const sections = await getHomeSections();

  return (
    <>
      <JsonLd data={profile} />
      <Popup {...site.popup} />
      <Intro title={homeTop.greeting} text={homeTop.intro}>
        <ButtonRow links={homeTop.buttons} />
      </Intro>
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
