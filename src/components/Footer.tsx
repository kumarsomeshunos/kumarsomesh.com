import { site } from "@/lib/content";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        {site.footer} <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <p className={styles.links}>
        {Object.entries(site.links).map(([name, href]) => (
          <a key={name} href={href}>
            {name}
          </a>
        ))}
      </p>
    </footer>
  );
}
