import type { Site } from "@/models/site";
import { LinkRow } from "../shared/LinkRow";
import styles from "./Footer.module.css";
import { RandomQuote } from "./RandomQuote";

export function Footer({ site }: { site: Site }) {
  return (
    <footer className={styles.footer}>
      <RandomQuote quotes={site.quotes} />
      {site.footerLinks.length > 0 && (
        <div className={styles.row}>
          <p>{site.footer.links}</p>
          <LinkRow links={site.footerLinks} />
        </div>
      )}
      <p className={styles.end}>{site.footer.end}</p>
    </footer>
  );
}
