import Link from "next/link";
import styles from "./Section.module.css";

type Props = {
  title: string;
  /** Link under the section, such as "All projects". */
  more?: { text: string; href: string };
  children: React.ReactNode;
};

export function Section({ title, more, children }: Props) {
  return (
    <section className={more ? styles.section : styles.group}>
      <h2>{title}</h2>
      {children}
      {more && <Link href={more.href}>{more.text}</Link>}
    </section>
  );
}
