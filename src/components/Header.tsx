import Link from "next/link";
import { getSection, site } from "@/lib/content";
import styles from "./Header.module.css";
import { NavLink } from "./NavLink";

const menu = ["projects", "videos", "blogs", "now", "quotes"] as const;

export function Header() {
  return (
    <header className={styles.header}>
      <Link className={styles.name} href="/">
        {site.name}
      </Link>
      <nav className={styles.nav} aria-label="Main">
        {menu.map((name) => {
          const { path, title } = getSection(name);
          return (
            <NavLink key={path} href={path}>
              {title.toLowerCase()}
            </NavLink>
          );
        })}
      </nav>
    </header>
  );
}
