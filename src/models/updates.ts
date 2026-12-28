import updatesFile from "../../data/updates.json";
import { formatDay } from "@/lib/format";
import { renderMarkdown } from "@/lib/markdown";
import { getCommits, type Commit } from "@/services/github";
import { checkList } from "./checks";
import { readImage } from "./data-files";
import type { PageInfo, Update, UpdateDay } from "./types";

const { repository, updates: written, ...page } = updatesFile;

export const updatesPage: PageInfo = { ...page, path: "/updates" };

/** Updates written in updates.json and the site's commits on GitHub, newest first. */
export async function getUpdates(): Promise<UpdateDay[]> {
  const commits = await getCommits(repository);
  const updates: Update[] = [
    ...checkList("updates.json", written, ["date", "title"]),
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
function toUpdate({ commit }: Commit): Update {
  const [subject, ...body] = commit.message.split("\n");
  const title = subject.replace(/^[a-z]+(\([^)]*\))?!?: /, "");
  return {
    date: commit.author.date,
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
