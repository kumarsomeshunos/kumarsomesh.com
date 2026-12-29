/** Asks Cloudflare whether a person sent the form. Needs TURNSTILE_SECRET_KEY. */
export async function isPerson(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) throw new Error("TURNSTILE_SECRET_KEY is not set");

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
    },
  );
  if (!response.ok) throw new Error(`Turnstile answered ${response.status}`);
  return (await response.json()).success === true;
}
