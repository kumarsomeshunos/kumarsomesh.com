import styles from "./Intro.module.css";

type Props = { title: string; text: string; children?: React.ReactNode };

/**
 * The heading at the top of the homepage and every section page. On the page for
 * missing addresses SnoopingScript changes its words before React takes over, so
 * React is told to leave them.
 */
export function Intro({ title, text, children }: Props) {
  return (
    <section className={styles.intro}>
      <h1 suppressHydrationWarning>{title}</h1>
      <p suppressHydrationWarning>{text}</p>
      {children}
    </section>
  );
}
