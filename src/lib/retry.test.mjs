import assert from "node:assert/strict";
import test from "node:test";
import { buildWaits, retryWhenBusy } from "./retry.ts";

/** Answers with each status in turn, and skips the waiting. */
async function run(t, statuses, givenWaits) {
  const waits = [];
  t.mock.method(globalThis, "setTimeout", (go, ms) => {
    waits.push(ms / 1000);
    queueMicrotask(go);
  });
  const { status } = await retryWhenBusy(async () => new Response(null, { status: statuses.shift() }), givenWaits);
  return { status, waits };
}

test("waits and asks again when there were too many requests", async (t) => {
  assert.deepEqual(await run(t, [429, 420, 200], buildWaits), { status: 200, waits: [5, 10] });
});

test("gives up after the last wait", async (t) => {
  assert.deepEqual(await run(t, [429, 429, 429, 429], buildWaits), { status: 429, waits: [5, 10, 20] });
});

test("doesn't repeat other errors", async (t) => {
  assert.deepEqual(await run(t, [500], buildWaits), { status: 500, waits: [] });
});

test("waits during a build, but never while someone is visiting", async (t) => {
  assert.deepEqual(await run(t, [429, 200]), { status: 429, waits: [] });
  process.env.NEXT_PHASE = "phase-production-build";
  t.after(() => delete process.env.NEXT_PHASE);
  assert.deepEqual(await run(t, [429, 200]), { status: 200, waits: [5] });
});
