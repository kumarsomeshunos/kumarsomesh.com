import type { UpdateDay } from "@/models/types";
import { Markdown } from "../item/Markdown";
import { Section } from "../shared/Section";
import styles from "./UpdateDays.module.css";

/** A list of changes for each day. The ones with more to say open when clicked. */
export function UpdateDays({ days }: { days: UpdateDay[] }) {
  return days.map(({ label, updates }) => (
    <Section key={label} title={label}>
      <ul className={styles.updates}>
        {updates.map(({ title, html }, index) => (
          <li key={index}>
            {html ? (
              <details>
                <summary>{title}</summary>
                <Markdown html={html} />
              </details>
            ) : (
              title
            )}
          </li>
        ))}
      </ul>
    </Section>
  ));
}
