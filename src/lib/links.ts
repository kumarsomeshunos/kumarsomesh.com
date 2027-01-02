/** Only web pages, email addresses and places on this site, so a link can't run code. */
export function isSafeLink(href: string) {
  return /^(https?:\/\/|mailto:|\/|#)/i.test(href);
}

const thisSite = /^https?:\/\/(www\.)?kumarsomesh\.com(?=[/?#]|$)/i;

/** Another website opens in a new tab. This one stays in the same tab. */
export function linkTarget(href: string) {
  return /^https?:\/\//i.test(href) && !thisSite.test(href) ? "_blank" : undefined;
}
