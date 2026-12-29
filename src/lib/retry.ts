// Hardcover says "too many requests" with 429, Steam with 420.
const tooManyRequests = [420, 429];
// Seconds. This runs at night, so there is time to be patient.
const waits = [5, 30, 60];

/** An app that is busy gets some time, and then the request is sent again. */
export async function retryWhenBusy(
  send: () => Promise<Response>,
  [wait, ...laterWaits] = waits,
): Promise<Response> {
  const response = await send();
  if (!tooManyRequests.includes(response.status) || wait === undefined) return response;
  await new Promise((resolve) => setTimeout(resolve, wait * 1000));
  return retryWhenBusy(send, laterWaits);
}
