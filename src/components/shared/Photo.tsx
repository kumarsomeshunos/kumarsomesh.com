import Image, { type ImageProps } from "next/image";
import styles from "./Photo.module.css";

type Props = Pick<
  ImageProps,
  "src" | "alt" | "sizes" | "loading" | "preload" | "unoptimized"
>;

export function Photo(props: Props) {
  return <Image {...props} alt={props.alt} className={styles.photo} />;
}
