import { getImage, getText } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import type { Item } from "@/lib/types";
import styles from "./Markdown.module.css";

/** An item's full text. It becomes plain HTML at build time, so no script is sent. */
export async function Markdown({ item }: { item: Item }) {
  const html = await renderMarkdown(await getText(item), (file) =>
    getImage(item.path.slice(1), file),
  );

  return (
    <div className={styles.text} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
