"use client";

import { type MouseEvent, useEffect, useRef } from "react";

type Props = { title: string; className: string; children: React.ReactNode };

/** Where the browser remembers the last pop-up this visitor saw. */
const seenPopup = "seen-popup";

/** Opens the pop-up once for each visitor, until its title changes. */
export function PopupDialog({ title, className, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (isNew(title)) dialog.current?.showModal();
  }, [title]);

  // The content fills the box, so a click on the dialog itself is outside the box.
  function closeOutside({ target, currentTarget }: MouseEvent<HTMLDialogElement>) {
    if (target === currentTarget) currentTarget.close();
  }

  return (
    <dialog
      ref={dialog}
      className={className}
      aria-labelledby="popup-title"
      onClick={closeOutside}
    >
      {children}
    </dialog>
  );
}

function isNew(title: string) {
  try {
    if (localStorage.getItem(seenPopup) === title) return false;
    localStorage.setItem(seenPopup, title);
    return true;
  } catch {
    // This browser remembers nothing, so the pop-up would come back on every visit.
    return false;
  }
}
