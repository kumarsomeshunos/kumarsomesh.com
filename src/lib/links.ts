/** Only web pages, email addresses and places on this site, so a link can't run code. */
export function isSafeLink(href: string) {
  return /^(https?:\/\/|mailto:|\/|#)/i.test(href);
}
