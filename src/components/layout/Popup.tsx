import Image from "next/image";
import { linkTarget } from "@/lib/links";
import type { Site } from "@/models/site";
import styles from "./Popup.module.css";
import { PopupDialog } from "./PopupDialog";

/** An announcement in a box over the page. Without a title there is no pop-up. */
export function Popup({ title, text, image, imageAlt, link, close }: Site["popup"]) {
  if (!title) return null;

  return (
    <PopupDialog title={title} className={styles.popup}>
      <div className={styles.content}>
        <form method="dialog">
          <button aria-label={close}>×</button>
        </form>
        <Image src={image} alt={imageAlt} sizes="220px" />
        <h2 id="popup-title">{title}</h2>
        <p>{text}</p>
        <a href={link.href} target={linkTarget(link.href)}>
          {link.label}
        </a>
      </div>
    </PopupDialog>
  );
}
