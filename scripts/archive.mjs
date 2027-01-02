import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { toSlug } from "../src/lib/format.ts";

/**
 * Adds a banner or pop-up to the top of `<folder>/<name>.json`, unless that
 * exact version is there already. Its picture, if it has one, is copied to
 * `<folder>/<name>/`. Nothing is ever removed. Returns whether it was added.
 */
export async function archive(folder, name, { title, details, picture }, date) {
  // An empty title means it is turned off.
  if (!title) return false;

  const file = path.join(folder, `${name}.json`);
  const old = JSON.parse(await readFile(file, "utf8").catch(emptyWhenMissing));
  for (const { date: _, picture: oldPicture, ...oldDetails } of old) {
    const sameWords = JSON.stringify(oldDetails) === JSON.stringify(details);
    if (sameWords && (await samePicture(picture, oldPicture && path.join(folder, oldPicture)))) {
      return false;
    }
  }

  const entry = { date, ...details };
  if (picture) {
    // The number keeps two versions with the same title apart.
    entry.picture = `${name}/${old.length + 1}-${toSlug(title)}.webp`;
    await mkdir(path.join(folder, name), { recursive: true });
    await writeFile(path.join(folder, entry.picture), picture);
  }
  await mkdir(folder, { recursive: true });
  await writeFile(file, `${JSON.stringify([entry, ...old], null, 2)}\n`);
  return true;
}

function emptyWhenMissing(error) {
  if (error.code === "ENOENT") return "[]";
  throw error;
}

async function samePicture(picture, oldFile) {
  if (!picture || !oldFile) return !picture && !oldFile;
  return picture.equals(await readFile(oldFile));
}
