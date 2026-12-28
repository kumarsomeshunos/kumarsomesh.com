import type { Quote } from "@/models/types";
import styles from "./RandomQuote.module.css";

/**
 * Shows a different quote on each visit. The pages are built ahead of time, so the
 * browser makes the pick, in a script that runs before anything is drawn.
 */
export function RandomQuote({ quotes }: { quotes: Quote[] }) {
  if (quotes.length === 0) return null;
  const [first] = quotes;
  // "<" is escaped so that no quote can close the script tag.
  const list = JSON.stringify(quotes).replace(/</g, "\\u003c");
  const script = `{
    const quotes = ${list};
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    const [text, author] = document.getElementById("quote").children;
    text.textContent = quote.text;
    author.textContent = quote.author;
  }`;

  return (
    <>
      <figure id="quote" className={styles.quote}>
        <blockquote suppressHydrationWarning>{first.text}</blockquote>
        <figcaption suppressHydrationWarning>{first.author}</figcaption>
      </figure>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
