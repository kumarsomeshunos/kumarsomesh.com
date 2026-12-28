import Link from "next/link";
import type { Collection, Item } from "@/content/types";
import { breadcrumbs } from "@/lib/structured-data";
import styles from "./ItemPage.module.css";
import { JsonLd } from "./JsonLd";
import { Photo } from "./Photo";

type Props = { item: Item; collection: Collection };

/** The page for one project, video, post, book, movie, album or game. */
export function ItemPage({ item, collection }: Props) {
  return (
    <article className={styles.article}>
      <JsonLd data={breadcrumbs(collection, item)} />
      <h1>{item.title}</h1>
      <p className={styles.meta}>
        {item.label}. {item.summary}
      </p>
      <Photo
        src={item.image}
        alt={item.imageAlt}
        sizes="(max-width: 688px) calc(100vw - 48px), 640px"
        preload
      />
      {item.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {item.link && (
        <p>
          <a href={item.link.href}>{item.link.text}</a>
        </p>
      )}
      <p>
        <Link href={collection.path}>{collection.allLabel}</Link>
      </p>
    </article>
  );
}
