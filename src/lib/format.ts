const monthAndYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Turns "2026-10-12" into "Oct 2026". */
export function formatMonth(date: string) {
  return monthAndYear.format(new Date(date));
}

const fullDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

/** Turns "2026-10-12" into "Oct 12, 2026". */
export function formatDay(date: string) {
  return fullDate.format(new Date(date));
}

/** Turns a title into the last part of an address. */
export function toSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

/** Makes plain text safe to use as Markdown: every symbol shows as typed. */
export function escapeMarkdown(text: string) {
  return text.replace(/^[ \t]+/gm, "").replace(/[!-/:-@[-`{-~]/g, "\\$&");
}
