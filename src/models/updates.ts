import commits from "../../data/saved/commits.json";
import updatesFile from "../../data/pages/updates.json";
import { formatDay } from "@/lib/format";
import { renderMarkdown } from "@/lib/markdown";
import type { Commit } from "@/services/github";
import { checkList } from "./checks";
import { readImage } from "./data-files";
import type { PageInfo, Update, UpdateDay } from "./types";

const { repository: _, updates: written, ...page } = updatesFile;

export const updatesPage: PageInfo = { ...page, path: "/updates" };

/** Updates written in updates.json and the site's commits on GitHub, newest first. */
export async function getUpdates(): Promise<UpdateDay[]> {
  const updates: Update[] = [
    ...checkList("pages/updates.json", written, ["date", "title"]),
    ...commits.map(toUpdate),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const days = Map.groupBy(updates, ({ date }) => formatDay(date));
  return Promise.all(
    Array.from(days, async ([label, updates]) => ({
      label,
      updates: await Promise.all(updates.map(render)),
    })),
  );
}

/** Drops the "feat:" some commits start with, and the lines crediting co-authors. */
function toUpdate({ date, message }: Commit): Update {
  const [subject, ...body] = message.split("\n");
  const title = subject.replace(/^[a-z]+(\([^)]*\))?!?: /, "");
  return {
    date,
    title: title[0].toUpperCase() + title.slice(1),
    text: body
      .join("\n")
      .replace(/^co-authored-by:.*$/gim, "")
      // Commits aren't written as web pages, so tags and images show as typed.
      .replace(/[<&!]/g, "\\$&")
      .trim(),
  };
}

async function render({ title, text }: Update) {
  const html =
    text && (await renderMarkdown(text, (file) => readImage("updates", file)));
  return { title, html };
}
