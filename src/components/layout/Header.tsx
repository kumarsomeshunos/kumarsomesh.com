import Link from "next/link";
import type { Site } from "@/models/site";
import styles from "./Header.module.css";
import { NavLink } from "./NavLink";
import { Notification } from "./Notification";
import { ThemeButton } from "./ThemeButton";

export function Header({ site }: { site: Site }) {
  return (
    <header className={styles.header}>
      <Notification {...site.notification} />
      <div className={styles.bar}>
        <Link className={styles.name} href="/">
          {site.name}
        </Link>
        <nav className={styles.nav} aria-label="Main">
          {site.navigation.map(({ label, href }) => (
            <NavLink key={href} href={href}>
              {label}
            </NavLink>
          ))}
          <ThemeButton label={site.themeButton} />
        </nav>
      </div>
    </header>
  );
}
