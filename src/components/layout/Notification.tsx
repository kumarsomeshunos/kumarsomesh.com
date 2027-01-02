import Link from "next/link";
import { linkTarget } from "@/lib/links";
import type { Site } from "@/models/site";
import { CloseButton } from "./CloseButton";
import styles from "./Notification.module.css";

/** Where the browser remembers the last message this visitor closed. */
const closedMessage = "closed-notification";

/** A message above the menu. Once closed, it stays away until the message changes. */
export function Notification({ message, link, close }: Site["notification"]) {
  if (!message) return null;
  // Runs before anything is drawn, so a closed message never flashes up.
  const script = `if (localStorage.getItem("${closedMessage}") === ${JSON.stringify(message).replace(/</g, "\\u003c")})
    document.getElementById("notification").hidden = true;`;

  return (
    <>
      <div id="notification" className={styles.notification} suppressHydrationWarning>
        <p>
          {message}
          {link.href && (
            <>
              {" "}
              <Link href={link.href} target={linkTarget(link.href)}>
                {link.label}
              </Link>
            </>
          )}
        </p>
        <CloseButton label={close} storageKey={closedMessage} message={message} />
      </div>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
