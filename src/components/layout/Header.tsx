import Link from "next/link";
import type { Site } from "@/models/site";
import styles from "./Header.module.css";
import { NavLink } from "./NavLink";

export function Header({ site }: { site: Site }) {
  return (
    <header className={styles.header}>
      <Link className={styles.name} href="/">
        {site.name}
      </Link>
      <nav className={styles.nav} aria-label="Main">
        {site.navigation.map(({ label, href }) => (
          <NavLink key={href} href={href}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
