import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Saves a list as `<folder>/<name>.json`, and each entry's picture as
 * `<folder>/<name>/<slug>.webp`. When anything fails, the old list stays.
 * Files only change when the content does, because each change is a commit.
 */
export async function saveList(folder, name, entries, shrink) {
  // An app that is having trouble can give an empty list, which would clear the page.
  if (entries.length === 0) throw new Error("gave an empty list");

  const file = path.join(folder, `${name}.json`);
  const old = JSON.parse(await readFile(file, "utf8").catch(() => "[]"));
  if (!entries[0].getPicture) return write(file, entries);

  const pictures = path.join(folder, name);
  await mkdir(pictures, { recursive: true });
  const existing = new Set(await readdir(pictures));
  const saved = new Map();

  for (const { getPicture, ...entry } of entries) {
    const { slug, picture } = entry;
    // The slug becomes a file name, and it comes from outside.
    if (!/^[\p{L}\p{M}\p{N}_-]+$/u.test(slug)) throw new Error("gave an unusable name");
    if (saved.has(slug)) continue;

    const before = existing.has(`${slug}.webp`) && old.find((one) => one.slug === slug);
    if (before && before.picture === picture) {
      saved.set(slug, entry);
      continue;
    }
    const response = await getPicture();
    if (response.ok) {
      const small = await shrink(Buffer.from(await response.arrayBuffer()));
      await writeFile(path.join(pictures, `${slug}.webp`), small);
      saved.set(slug, entry);
    } else if (before) {
      // Keeps the old picture, and tries again next time.
      saved.set(slug, { ...entry, picture: before.picture });
    }
  }

  if (saved.size === 0) throw new Error("gave no pictures");
  await write(file, [...saved.values()]);
  for (const picture of existing) {
    if (!saved.has(picture.replace(/\.webp$/, ""))) await rm(path.join(pictures, picture));
  }
}

function write(file, list) {
  return writeFile(file, `${JSON.stringify(list, null, 2)}\n`);
}
