import type { Quote } from "@/lib/types";
import { Cards } from "./Cards";
import styles from "./Quotes.module.css";

export function Quotes({ quotes }: { quotes: Quote[] }) {
  return (
    <Cards>
      {quotes.map(({ text, author }) => (
        <li key={text}>
          <figure className={styles.quote}>
            <blockquote>{text}</blockquote>
            <figcaption>{author}</figcaption>
          </figure>
        </li>
      ))}
    </Cards>
  );
}
