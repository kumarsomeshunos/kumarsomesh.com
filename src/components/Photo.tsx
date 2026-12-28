import Image, { type ImageProps } from "next/image";

type Props = Pick<ImageProps, "src" | "alt" | "sizes" | "loading" | "preload">;

/** Every photo is 960 by 600. */
export function Photo(props: Props) {
  return <Image {...props} width={960} height={600} />;
}
