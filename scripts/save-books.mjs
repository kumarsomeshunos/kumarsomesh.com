import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { buildWaits, retryWhenBusy } from "../src/lib/retry.ts";
import { askForBooks, getSavedBooksPath, isConnected } from "../src/services/hardcover.ts";

// Runs before every build. The finished site shows these books when Hardcover
// refuses to answer, which it does when many pages are opened at once.

if (isConnected()) {
  const books = await askForBooks((...request) =>
    retryWhenBusy(() => fetch(...request), buildWaits),
  );
  const file = getSavedBooksPath();
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(books));
  console.log(`Saved ${books.length} books from Hardcover`);
}
