import styles from "./Markdown.module.css";

/** An item's full text. It is already HTML, so no script is sent to the browser. */
export function Markdown({ html }: { html: string }) {
  return (
    <div className={styles.text} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
