import Link from "next/link";
import { linkTarget } from "@/lib/links";
import { photoSizes } from "@/lib/photo-sizes";
import { breadcrumbs } from "@/lib/structured-data";
import type { Item, Note, SectionInfo } from "@/models/types";
import { JsonLd } from "../shared/JsonLd";
import { Photo } from "../shared/Photo";
import { Credits } from "./Credits";
import styles from "./ItemPage.module.css";
import { Markdown } from "./Markdown";

type Props = {
  item: Item;
  section: SectionInfo;
  /** The item's full text. */
  html: string;
  /** Shown in place of the picture. */
  player?: React.ReactNode;
  note?: Note;
};

/** The page for one project, video, post, book, movie, album or game. */
export function ItemPage({ item, section, html, player, note }: Props) {
  const summary = /[.!?]$/.test(item.summary) ? item.summary : `${item.summary}.`;

  return (
    <article className={styles.article}>
      <JsonLd data={breadcrumbs(section, item)} />
      <h1>{item.title}</h1>
      <p className={styles.meta}>
        {item.label}. {summary}
      </p>
      {player ?? (
        <Photo
          src={item.image}
          alt={item.imageAlt}
          sizes={photoSizes.article}
          preload
        />
      )}
      <Markdown html={html} />
      {note && (
        <section className={styles.note}>
          <h2>{note.title}</h2>
          <Markdown html={note.html} />
        </section>
      )}
      <Credits item={item} />
      {item.links && (
        <p className={styles.links}>
          {item.links.map(({ text, href }) => (
            <a key={href} href={href} target={linkTarget(href)}>
              {text}
            </a>
          ))}
        </p>
      )}
      <p>
        <Link href={section.path}>{section.allLabel}</Link>
      </p>
    </article>
  );
}
