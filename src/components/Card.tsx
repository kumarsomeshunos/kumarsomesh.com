import Link from "next/link";
import type { Item } from "@/content/types";
import styles from "./Card.module.css";
import { Photo } from "./Photo";

type Props = {
  item: Item;
  href: string;
  label?: string;
  heading?: "h2" | "h3";
  /** Load the photo straight away instead of when it scrolls into view. */
  eager?: boolean;
};

export function Card({
  item,
  href,
  label = item.label,
  heading: Heading = "h3",
  eager,
}: Props) {
  return (
    <li className={styles.card}>
      <Photo
        src={item.image}
        alt="" // The title next to it already names the link.
        sizes="(max-width: 600px) 104px, 244px"
        loading={eager ? "eager" : "lazy"}
      />
      <Heading>
        <Link href={href}>{item.title}</Link>
      </Heading>
      <p>{label}</p>
      <p>{item.summary}</p>
    </li>
  );
}
