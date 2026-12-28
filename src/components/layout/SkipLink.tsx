import styles from "./SkipLink.module.css";

/** Hidden until a keyboard user presses Tab, then jumps past the navbar. */
export function SkipLink() {
  return (
    <a className={styles.skip} href="#content">
      Skip to content
    </a>
  );
}
