"use client";

import styles from "@/components/shared/ButtonRow.module.css";
import { Intro } from "@/components/shared/Intro";
import { crashed } from "@/models/errors";

/** Takes the place of a page that breaks. The menu and footer stay. */
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <Intro title={crashed.title} text={crashed.text}>
      <div className={styles.buttons}>
        <button type="button" onClick={() => retry()}>
          {crashed.button}
        </button>
      </div>
    </Intro>
  );
}
