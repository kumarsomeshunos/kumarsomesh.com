import assert from "node:assert/strict";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { getReadingList } from "./hardcover.ts";

const fresh = [{ status_id: 2 }];
const saved = [{ status_id: 3 }];

/** Works from an empty folder, with Hardcover giving this answer. */
async function setUp(t, answer) {
  const start = process.cwd();
  process.chdir(await mkdtemp(path.join(tmpdir(), "books-")));
  process.env.HARDCOVER_API = "test";
  t.after(() => {
    process.chdir(start);
    delete process.env.HARDCOVER_API;
  });
  t.mock.method(globalThis, "fetch", async () => answer);
  t.mock.method(console, "error", () => {});
}

async function saveBooks() {
  await mkdir("saved");
  await writeFile("saved/books.json", JSON.stringify(saved));
}

test("shows Hardcover's own answer when there is one", async (t) => {
  await setUp(t, Response.json({ data: { me: [{ user_books: fresh }] } }));
  await saveBooks();
  assert.deepEqual(await getReadingList(), fresh);
});

test("shows the saved books when Hardcover refuses", async (t) => {
  await setUp(t, new Response(null, { status: 429 }));
  await saveBooks();
  assert.deepEqual(await getReadingList(), saved);
});

test("shows the saved books when Hardcover rejects the query", async (t) => {
  await setUp(t, Response.json({ errors: [{ message: "no" }] }));
  await saveBooks();
  assert.deepEqual(await getReadingList(), saved);
});

test("says what went wrong when no books were saved", async (t) => {
  await setUp(t, new Response(null, { status: 429 }));
  await assert.rejects(getReadingList(), /Hardcover answered 429/);
});
