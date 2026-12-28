import Link from "next/link";
import { site } from "@/content/site";
import styles from "./Header.module.css";
import { NavLink } from "./NavLink";

export function Header() {
  return (
    <header className={styles.header}>
      <Link className={styles.name} href="/">
        {site.name}
      </Link>
      <nav className={styles.nav} aria-label="Main">
        <NavLink href="/projects">projects</NavLink>
        <NavLink href="/videos">videos</NavLink>
        <NavLink href="/blogs">blogs</NavLink>
        <NavLink href="/now">now</NavLink>
      </nav>
    </header>
  );
}
