"use server";

import { isComplete, readMessage } from "@/models/message";
import { site } from "@/models/site";
import type { FormState } from "@/models/types";
import { sendEmail } from "@/services/resend";

export async function sendMessage(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const message = readMessage(form);
  if (!isComplete(message)) return { result: "invalid", message };
  // People can't see this field, so only a spam program fills it in.
  if (form.get("website")) return { result: "sent" };

  try {
    await sendEmail({
      to: site.email,
      replyTo: message.email,
      subject: `Website message from ${message.name.replace(/\s+/g, " ")}`,
      text: `${message.message}\n\n${message.name}\n${message.email}`,
    });
    return { result: "sent" };
  } catch (error) {
    console.error("Contact form:", error);
    return { result: "failed", message };
  }
}
