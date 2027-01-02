import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { archive } from "./archive.mjs";

async function setUp() {
  const folder = await mkdtemp(path.join(tmpdir(), "archive-"));
  return {
    folder,
    banner: (message, date) =>
      archive(folder, "banners", { title: message, details: { message } }, date),
    popup: (title, picture, date) =>
      archive(folder, "popups", { title, details: { title }, picture: Buffer.from(picture) }, date),
    read: async (name) => JSON.parse(await readFile(path.join(folder, `${name}.json`), "utf8")),
  };
}

test("keeps every version, newest first, and each one once", async () => {
  const { banner, read } = await setUp();
  assert.equal(await banner("One", "2027-01-01"), true);
  assert.equal(await banner("One", "2027-01-02"), false);
  await banner("Two", "2027-01-03");
  assert.equal(await banner("One", "2027-01-04"), false);
  assert.deepEqual(await read("banners"), [
    { date: "2027-01-03", message: "Two" },
    { date: "2027-01-01", message: "One" },
  ]);
});

test("keeps the old picture when only the picture changes", async () => {
  const { folder, popup, read } = await setUp();
  await popup("Hi there", "v1", "2027-01-01");
  await popup("Hi there", "v1", "2027-01-02");
  await popup("Hi there", "v2", "2027-01-03");
  assert.deepEqual(
    (await read("popups")).map(({ picture }) => picture),
    ["popups/2-hi-there.webp", "popups/1-hi-there.webp"],
  );
  assert.equal(await readFile(path.join(folder, "popups/1-hi-there.webp"), "utf8"), "v1");
  assert.equal((await readdir(path.join(folder, "popups"))).length, 2);
});

test("leaves out one that is turned off", async () => {
  const { folder, banner } = await setUp();
  assert.equal(await banner("", "2027-01-01"), false);
  assert.deepEqual(await readdir(folder), []);
});

test("never overwrites an archive it can't read", async () => {
  const { folder, banner } = await setUp();
  const file = path.join(folder, "banners.json");
  await writeFile(file, "[oops");
  await assert.rejects(banner("One", "2027-01-01"));
  assert.equal(await readFile(file, "utf8"), "[oops");
});
