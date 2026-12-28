import Link from "next/link";
import { photoSizes } from "@/lib/photo-sizes";
import type { Item } from "@/models/types";
import { Photo } from "../shared/Photo";
import styles from "./Card.module.css";

type Props = {
  item: Item;
  heading?: "h2" | "h3";
  /** Load the photo straight away instead of when it scrolls into view. */
  eager?: boolean;
};

export function Card({
  item,
  heading: Heading = "h3",
  eager,
}: Props) {
  return (
    <li className={styles.card}>
      <Photo
        src={item.image}
        alt="" // The title next to it already names the link.
        sizes={photoSizes.card}
        whole={item.wholeImage}
        unoptimized={item.imageAsIs}
        loading={eager ? "eager" : "lazy"}
      />
      <Heading>
        <Link href={item.path}>{item.title}</Link>
      </Heading>
      <p>{item.label}</p>
      <p>{item.summary}</p>
    </li>
  );
}
