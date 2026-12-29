import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { saveList } from "./save-list.mjs";

const same = async (picture) => picture;

/** An empty folder, and entries that count how often their picture is downloaded. */
async function setUp() {
  const folder = await mkdtemp(path.join(tmpdir(), "saved-"));
  const downloads = [];
  const book = (slug, picture = "v1", status = 200) => ({
    slug,
    picture,
    getPicture: async () => {
      downloads.push(slug);
      return new Response(picture, { status });
    },
  });
  return {
    book,
    downloads,
    save: (entries) => saveList(folder, "books", entries, same),
    read: async () => JSON.parse(await readFile(path.join(folder, "books.json"), "utf8")),
    pictures: async () => (await readdir(path.join(folder, "books"))).sort(),
  };
}

test("saves the list and its pictures, and downloads each picture once", async () => {
  const { book, downloads, save, read, pictures } = await setUp();
  await save([book("a"), book("b")]);
  await save([book("a"), book("b", "v2")]);
  assert.deepEqual(await read(), [{ slug: "a", picture: "v1" }, { slug: "b", picture: "v2" }]);
  assert.deepEqual(await pictures(), ["a.webp", "b.webp"]);
  assert.deepEqual(downloads, ["a", "b", "b"]);
});

test("removes the picture of an entry that is gone", async () => {
  const { book, save, pictures } = await setUp();
  await save([book("a"), book("b")]);
  await save([book("b")]);
  assert.deepEqual(await pictures(), ["b.webp"]);
});

test("keeps everything when an app gives an empty list", async () => {
  const { book, save, read, pictures } = await setUp();
  await save([book("a")]);
  await assert.rejects(save([]), /empty list/);
  assert.equal((await read()).length, 1);
  assert.deepEqual(await pictures(), ["a.webp"]);
});

test("keeps the old picture when the new one fails, and leaves out an entry with none", async () => {
  const { book, save, read } = await setUp();
  await save([book("a")]);
  await save([book("a", "v2", 500), book("b", "v1", 404)]);
  assert.deepEqual(await read(), [{ slug: "a", picture: "v1" }]);
});

test("refuses a name that could leave the folder", async () => {
  const { book, save } = await setUp();
  await assert.rejects(save([book("../../site")]), /unusable name/);
});

test("keeps the first of two entries with the same name", async () => {
  const { book, save, read } = await setUp();
  await save([book("a"), book("a", "v2")]);
  assert.deepEqual(await read(), [{ slug: "a", picture: "v1" }]);
});
