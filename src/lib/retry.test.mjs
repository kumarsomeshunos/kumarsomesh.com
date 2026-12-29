import assert from "node:assert/strict";
import test from "node:test";
import { retryWhenBusy } from "./retry.ts";

/** Answers with each status in turn, and skips the waiting. */
async function run(t, statuses) {
  const waits = [];
  t.mock.method(globalThis, "setTimeout", (go, ms) => {
    waits.push(ms / 1000);
    queueMicrotask(go);
  });
  const { status } = await retryWhenBusy(async () => new Response(null, { status: statuses.shift() }));
  return { status, waits };
}

test("waits and asks again when there were too many requests", async (t) => {
  assert.deepEqual(await run(t, [429, 420, 200]), { status: 200, waits: [5, 30] });
});

test("gives up after the last wait", async (t) => {
  assert.deepEqual(await run(t, [429, 429, 429, 429]), { status: 429, waits: [5, 30, 60] });
});

test("doesn't repeat other errors", async (t) => {
  assert.deepEqual(await run(t, [500]), { status: 500, waits: [] });
});
