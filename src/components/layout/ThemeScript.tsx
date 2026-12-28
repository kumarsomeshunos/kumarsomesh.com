/** Where the browser remembers whether this visitor picked light or dark. */
export const themeKey = "theme";

// Runs before anything is drawn, so the page never flashes in the wrong colours.
const script = `try {
  const theme = localStorage.getItem("${themeKey}");
  if (theme) document.documentElement.dataset.theme = theme;
} catch {}`;

/** Brings back the visitor's choice. Without one, the page follows their device. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
