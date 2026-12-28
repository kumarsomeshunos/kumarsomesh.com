import { Intro } from "@/components/Intro";
import { Quotes } from "@/components/Quotes";
import { getQuotes, getSection } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(getSection("quotes"));

export default async function QuotesPage() {
  const quotes = await getQuotes();

  return (
    <>
      <Intro title={quotes.title} text={quotes.intro} />
      <Quotes quotes={quotes.items} />
    </>
  );
}
