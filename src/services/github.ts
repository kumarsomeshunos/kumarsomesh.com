const pageSize = 100;
/** The name GitHub gives to its own automatic commits. */
const robot = "github-actions[bot]";

type GitHubCommit = {
  commit: { message: string; author: { name: string; date: string } };
};

export type Commit = { date: string; message: string };

async function getPage(
  repository: string,
  page: number,
  send: typeof fetch,
): Promise<GitHubCommit[]> {
  const token = process.env.GITHUB_TOKEN;
  const response = await send(
    `https://api.github.com/repos/${repository}/commits?per_page=${pageSize}&page=${page}`,
    { headers: token ? { Authorization: `Bearer ${token}` } : {} },
  );
  if (!response.ok) throw new Error(`answered ${response.status}`);
  const commits: GitHubCommit[] = await response.json();
  if (commits.length < pageSize) return commits;
  return [...commits, ...(await getPage(repository, page + 1, send))];
}

/**
 * Every commit in a public repository, without the automatic ones. GITHUB_TOKEN
 * is optional: without it, GitHub allows 60 requests an hour from one address.
 */
export async function getCommits(repository: string, send = fetch): Promise<Commit[]> {
  const commits = await getPage(repository, 1, send);
  return commits
    .filter(({ commit }) => commit.author.name !== robot)
    .map(({ commit }) => ({ date: commit.author.date, message: commit.message }));
}
