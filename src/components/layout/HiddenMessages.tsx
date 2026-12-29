import type { Hidden } from "@/models/hidden";

/** Says hi in the console, and in the source of every page. */
export function HiddenMessages({ console, source }: Pick<Hidden, "console" | "source">) {
  // Nothing in the words may end the comment or the script tag.
  const comment = source.join("\n").replace(/\*\/|</g, "");
  const message = JSON.stringify(console.join("\n")).replace(/</g, "\\u003c");
  const script = `/*\n\n${comment}\n\n*/\nconsole.log(${message});\n`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
