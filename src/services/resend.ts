type Email = { to: string; replyTo: string; subject: string; text: string };

// Resend's shared sender. It only delivers to the address the Resend account
// was made with, so that account has to use the site's own email address.
const sender = "Website <onboarding@resend.dev>";

/** Sends an email. Needs RESEND_API_KEY. */
export async function sendEmail({ to, replyTo, subject, text }: Email) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({ from: sender, to, reply_to: replyTo, subject, text }),
  });
  if (!response.ok) throw new Error(`Resend answered ${response.status}`);
}
