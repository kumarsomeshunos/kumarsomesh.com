const monthAndYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Turns "2026-10-12" into "Oct 2026". */
export function formatMonth(date: string) {
  return monthAndYear.format(new Date(date));
}

/** Turns a title into the last part of an address. */
export function toSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}
