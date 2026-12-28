import type { Link } from "@/models/types";
import styles from "./LinkRow.module.css";

export function LinkRow({ links }: { links: Link[] }) {
  return (
    <p className={styles.links}>
      {links.map(({ label, href }) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
    </p>
  );
}
