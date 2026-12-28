import Link from "next/link";
import { site } from "@/lib/content";
import styles from "./Header.module.css";
import { NavLink } from "./NavLink";

export function Header() {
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
