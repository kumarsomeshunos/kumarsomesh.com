import { mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { toSlug } from "../src/lib/format.ts";
import { retryWhenBusy } from "../src/lib/retry.ts";
import { getCommits } from "../src/services/github.ts";
import { getBooks } from "../src/services/hardcover.ts";
import { getWatched } from "../src/services/jellyfin.ts";
import { getGames } from "../src/services/steam.ts";
import { getUploads } from "../src/services/youtube.ts";
import { saveList } from "./save-list.mjs";

// Asks every outside app for its data and saves it in data/saved, which is all
// the site reads. GitHub runs this at midnight: .github/workflows/save-data.yml

const folder = "data/saved";
const timeLimit = 60_000;

// Next.js brings this picture tool along, so it isn't installed twice.
const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve("next/package.json"))("sharp");

const readData = async (file) => JSON.parse(await readFile(`data/${file}`, "utf8"));
const { repository } = await readData("pages/updates.json");
const { youtubeChannel } = await readData("site/general.json");

const sources = [
  { app: "Hardcover", list: "books", keys: ["HARDCOVER_API"], get: getBooks },
  {
    app: "Jellyfin",
    list: "movies",
    keys: ["JELLYFIN_URL", "JELLYFIN_API_KEY", "JELLYFIN_USER_ID"],
    get: getWatched,
  },
  { app: "Steam", list: "games", keys: ["STEAM_API_KEY", "STEAM_ID"], get: getGames },
  {
    app: "YouTube",
    list: "videos",
    keys: ["YOUTUBE_API_KEY"],
    get: (send) => getUploads(youtubeChannel, send),
    width: 1280,
  },
  { app: "GitHub", list: "commits", keys: [], get: (send) => getCommits(repository, send) },
];

// The log is public. The reason a request failed can name the Jellyfin server,
// so it is left out.
function send(url, options) {
  return retryWhenBusy(() =>
    fetch(url, { ...options, signal: AbortSignal.timeout(timeLimit) }),
  ).catch(() => {
    throw new Error("didn't answer");
  });
}

async function save({ list, get, width = 500 }) {
  const entries = await get(send);
  const named = entries.map((entry) =>
    entry.getPicture
      ? { slug: toSlug(`${entry.title} ${entry.year ?? ""}`), ...entry }
      : entry,
  );
  await saveList(folder, list, named, (picture) =>
    sharp(picture).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer(),
  );
}

await mkdir(folder, { recursive: true });
for (const source of sources) {
  if (!source.keys.every((key) => process.env[key])) {
    console.log(`${source.app}: no key, so its data stays as it was`);
    continue;
  }
  try {
    await save(source);
    console.log(`${source.app}: saved`);
  } catch (error) {
    // The others still get saved. Failing at the end makes GitHub send an email.
    console.error(`${source.app} ${error.message}, so its data stays as it was`);
    process.exitCode = 1;
  }
}
