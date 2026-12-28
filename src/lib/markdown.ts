import { Marked, type Tokens } from "marked";
import { getImageProps, type StaticImageData } from "next/image";
import { photoSizes } from "./photo-sizes";

type FindImage = (file: string) => Promise<StaticImageData>;

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/** Turns Markdown into HTML while the site is being built. */
export async function renderMarkdown(text: string, findImage: FindImage) {
  const marked = new Marked();
  const tokens = marked.lexer(text);
  const images = new Map<string, StaticImageData>();
  const depths: number[] = [];
  const loading: Promise<void>[] = [];

  marked.walkTokens(tokens, (token) => {
    if (token.type === "heading") depths.push(token.depth);
    if (token.type === "image") {
      const file = token.href;
      loading.push(
        findImage(file).then((image) => {
          images.set(file, image);
        }),
      );
    }
  });
  await Promise.all(loading);

  // The page title is the only h1, so the largest heading in the text becomes an h2.
  const shift = 2 - Math.min(...depths);

  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const tag = `h${depth + shift}`;
        return `<${tag}>${this.parser.parseInline(tokens)}</${tag}>\n`;
      },
      image({ href, text }: Tokens.Image) {
        const { props } = getImageProps({
          src: images.get(href)!,
          alt: text,
          sizes: photoSizes.article,
        });
        return `<img src="${escape(props.src)}" srcset="${escape(props.srcSet ?? "")}" sizes="${props.sizes}" width="${props.width}" height="${props.height}" alt="${escape(text)}" loading="lazy" decoding="async">`;
      },
      // Wide code can be scrolled, so it has to be reachable with the keyboard.
      code({ text }: Tokens.Code) {
        return `<pre tabindex="0"><code>${escape(text)}</code></pre>\n`;
      },
    },
  });

  return marked.parser(tokens);
}
