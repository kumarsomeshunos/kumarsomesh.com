import Image, { type ImageProps } from "next/image";

type Props = Pick<ImageProps, "src" | "alt" | "sizes" | "loading" | "preload">;

export function Photo(props: Props) {
  return <Image {...props} alt={props.alt} />;
}
