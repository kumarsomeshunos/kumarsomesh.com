import type { Link } from "@/lib/types";
import styles from "./FooterLinks.module.css";

export function FooterLinks({ links }: { links: Link[] }) {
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
