import Link from "next/link";
import type { NowKind } from "@/content/types";
import styles from "./KindLinks.module.css";

/** The row of links to books, movies, music and games. */
export function KindLinks({ kinds }: { kinds: NowKind[] }) {
  return (
    <p className={styles.links}>
      {kinds.map((kind) => (
        <Link key={kind.slug} href={kind.path}>
          {kind.title.toLowerCase()}
        </Link>
      ))}
    </p>
  );
}
