import styles from "./Cards.module.css";

type Props = { columns?: 3 | 4; children: React.ReactNode };

export function Cards({ columns = 3, children }: Props) {
  return (
    // Safari stops announcing a list once its bullets are removed, unless it has a role.
    <ul role="list" className={columns === 4 ? styles.four : styles.three}>
      {children}
    </ul>
  );
}
