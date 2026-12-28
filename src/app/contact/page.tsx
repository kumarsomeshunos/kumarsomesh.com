import { Intro } from "@/components/shared/Intro";
import { LinkRow } from "@/components/shared/LinkRow";
import { Section } from "@/components/shared/Section";
import { pageMetadata } from "@/lib/metadata";
import { contact, site } from "@/models/site";

export const metadata = pageMetadata(contact);

export default function ContactPage() {
  return (
    <>
      <Intro title={contact.title} text={contact.intro} />
      <Section title={contact.email}>
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </Section>
      <Section title={contact.links}>
        <LinkRow links={site.socialLinks} />
      </Section>
      <Section title={contact.covers.title}>
        <p>{contact.covers.text}</p>
      </Section>
    </>
  );
}
