"use client";

import { useActionState } from "react";
import type { contact } from "@/models/site";
import type { FormState } from "@/models/types";
import { BotCheck } from "./BotCheck";
import styles from "./ContactForm.module.css";

type Props = {
  words: (typeof contact)["form"];
  send: (previous: FormState, form: FormData) => Promise<FormState>;
  siteKey?: string;
};

export function ContactForm({ words, send, siteKey }: Props) {
  const [answer, action, sending] = useActionState(send, {});
  const { result, message } = answer;

  return (
    <form action={action} className={styles.form}>
      {result !== "sent" && (
        <>
          <label>
            {words.name}
            <input
              name="name"
              autoComplete="name"
              maxLength={100}
              defaultValue={message?.name}
              required
            />
          </label>
          <label>
            {words.email}
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              defaultValue={message?.email}
              required
            />
          </label>
          <label>
            {words.message}
            <textarea
              name="message"
              rows={6}
              maxLength={5000}
              defaultValue={message?.message}
              required
            />
          </label>
          <input name="website" className={styles.trap} tabIndex={-1} autoComplete="off" aria-hidden />
          <div className={styles.send}>
            {siteKey && <BotCheck siteKey={siteKey} answer={answer} />}
            <button disabled={sending}>{sending ? words.sending : words.send}</button>
          </div>
        </>
      )}
      <p role="status">{result && words[result]}</p>
    </form>
  );
}
