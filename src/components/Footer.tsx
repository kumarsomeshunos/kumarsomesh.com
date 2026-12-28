import { site } from "@/lib/content";
import styles from "./Footer.module.css";
import { FooterLinks } from "./FooterLinks";
import { RandomQuote } from "./RandomQuote";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <RandomQuote quotes={site.quotes} />
      <div className={styles.row}>
        <p>
          {site.footer.email} <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <FooterLinks links={site.socialLinks} />
      </div>
      {site.footerLinks.length > 0 && (
        <div className={styles.row}>
          <p>{site.footer.links}</p>
          <FooterLinks links={site.footerLinks} />
        </div>
      )}
    </footer>
  );
}
