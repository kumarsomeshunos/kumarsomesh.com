"use client";

type Props = { label: string; storageKey: string; message: string };

/** Closes the notification and remembers which message was closed. */
export function CloseButton({ label, storageKey, message }: Props) {
  function close() {
    document.getElementById("notification")!.hidden = true;
    localStorage.setItem(storageKey, message);
  }

  return (
    <button type="button" aria-label={label} onClick={close}>
      ×
    </button>
  );
}
