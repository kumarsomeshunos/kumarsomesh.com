import Image, { type ImageProps } from "next/image";
import styles from "./Photo.module.css";

type Props = Pick<
  ImageProps,
  "src" | "alt" | "sizes" | "loading" | "preload" | "unoptimized"
> & {
  /** Show all of the picture instead of cropping it to fit. */
  whole?: boolean;
};

export function Photo({ whole, ...props }: Props) {
  return (
    <Image
      {...props}
      alt={props.alt}
      className={whole ? styles.whole : styles.cropped}
    />
  );
}
