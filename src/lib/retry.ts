// Hardcover says "too many requests" with 429, Steam with 420.
const tooManyRequests = [420, 429];
// Seconds. Together they stay under the 60 that Next.js gives a page.
export const buildWaits = [5, 10, 20];

const getWaits = () =>
  process.env.NEXT_PHASE === "phase-production-build" ? buildWaits : [];

/**
 * Builds can send many requests at once, so one that is refused for that waits
 * and is sent again. Visitors never wait for this.
 */
export async function retryWhenBusy(
  send: () => Promise<Response>,
  [wait, ...laterWaits] = getWaits(),
): Promise<Response> {
  const response = await send();
  if (!tooManyRequests.includes(response.status) || wait === undefined) return response;
  await new Promise((resolve) => setTimeout(resolve, wait * 1000));
  return retryWhenBusy(send, laterWaits);
}
