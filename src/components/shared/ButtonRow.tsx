import Link from "next/link";
import { linkTarget } from "@/lib/links";
import type { Link as LinkType } from "@/models/types";
import styles from "./ButtonRow.module.css";

/** Links that look like buttons. The ones to other sites open in a new tab. */
export function ButtonRow({ links }: { links: LinkType[] }) {
  if (links.length === 0) return null;

  return (
    <div className={styles.buttons}>
      {links.map(({ label, href }) => (
        <Link key={href} href={href} target={linkTarget(href)}>
          {label}
        </Link>
      ))}
    </div>
  );
}
