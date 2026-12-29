import type { Snooping } from "@/models/errors";

/**
 * Greets people who try addresses such as /wp-admin. Every missing address gets the
 * same page, built ahead of time, so the browser picks the words before anything is
 * drawn. Goes right after an Intro.
 */
export function SnoopingScript({ greetings }: { greetings: Snooping }) {
  const list = JSON.stringify(greetings).replace(/</g, "\\u003c");
  const script = `{
    const address = location.pathname.toLowerCase();
    const greeting = ${list}.find(({ addresses }) =>
      addresses.some((part) => address.includes(part)));
    if (greeting) {
      const [title, text] = document.currentScript.previousElementSibling.children;
      title.textContent = greeting.title;
      text.textContent = greeting.text;
    }
  }`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
