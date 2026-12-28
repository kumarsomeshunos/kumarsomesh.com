"use client";

import styles from "./ThemeButton.module.css";
import { themeKey } from "./ThemeScript";

/** Switches between light and dark, and remembers the choice. */
export function ThemeButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className={styles.button}
      aria-label={label}
      title={label}
      onClick={switchTheme}
    />
  );
}

function switchTheme() {
  const { dataset } = document.documentElement;
  const device = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  dataset.theme = (dataset.theme ?? device) === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(themeKey, dataset.theme);
  } catch {
    // This browser remembers nothing, so the choice lasts until the page is reloaded.
  }
}
