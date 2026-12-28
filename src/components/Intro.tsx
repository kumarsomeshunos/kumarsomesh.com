import styles from "./Intro.module.css";

type Props = { title: string; text: string; children?: React.ReactNode };

/** The heading at the top of the homepage and every section page. */
export function Intro({ title, text, children }: Props) {
  return (
    <section className={styles.intro}>
      <h1>{title}</h1>
      <p>{text}</p>
      {children}
    </section>
  );
}
