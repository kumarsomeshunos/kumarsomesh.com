import Link from "next/link";
import { photoSizes } from "@/lib/photo-sizes";
import { breadcrumbs } from "@/lib/structured-data";
import type { Item, SectionInfo } from "@/lib/types";
import { Credits } from "./Credits";
import styles from "./ItemPage.module.css";
import { JsonLd } from "./JsonLd";
import { Markdown } from "./Markdown";
import { Photo } from "./Photo";

type Props = { item: Item; section: SectionInfo };

/** The page for one project, video, post, book, movie, album or game. */
export function ItemPage({ item, section }: Props) {
  const summary = /[.!?]$/.test(item.summary) ? item.summary : `${item.summary}.`;

  return (
    <article className={styles.article}>
      <JsonLd data={breadcrumbs(section, item)} />
      <h1>{item.title}</h1>
      <p className={styles.meta}>
        {item.label}. {summary}
      </p>
      <Photo
        src={item.image}
        alt={item.imageAlt}
        sizes={photoSizes.article}
        preload
      />
      <Markdown item={item} />
      <Credits item={item} />
      {item.links && (
        <p className={styles.links}>
          {item.links.map(({ text, href }) => (
            <a key={href} href={href}>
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
