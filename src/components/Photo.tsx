import Image, { type ImageProps } from "next/image";

type Props = Pick<ImageProps, "src" | "sizes" | "loading" | "preload">;

/** Every photo is 960 by 600. The title beside it says what it is, so alt is empty. */
export function Photo(props: Props) {
  return <Image {...props} alt="" width={960} height={600} />;
}
