"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render(box: HTMLElement, options: Record<string, string>): string;
  remove(id: string): void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

type Props = {
  siteKey: string;
  /** The form's last answer. A pass works once, so each answer needs a new one. */
  answer: unknown;
};

/** Cloudflare's check for spam programs. People only see it when it has doubts. */
export function BotCheck({ siteKey, answer }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const { turnstile } = window;
    if (!ready || !turnstile || !box.current) return;
    const id = turnstile.render(box.current, {
      sitekey: siteKey,
      appearance: "interaction-only",
      theme: document.documentElement.dataset.theme ?? "auto",
    });
    return () => turnstile.remove(id);
  }, [ready, siteKey, answer]);

  return (
    <>
      <div ref={box} />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
      />
    </>
  );
}
