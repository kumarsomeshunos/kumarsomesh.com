import type { Message } from "./types";

const longest = { name: 100, email: 254, message: 5000 };

/** Reads a contact form. Anything too long is cut, as the form itself stops there. */
export function readMessage(form: FormData): Message {
  const read = (field: keyof Message) =>
    String(form.get(field) ?? "").trim().slice(0, longest[field]);
  return { name: read("name"), email: read("email"), message: read("message") };
}

export function isComplete({ name, email, message }: Message) {
  return Boolean(name && message) && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email);
}
