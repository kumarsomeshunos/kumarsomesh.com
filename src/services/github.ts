const oneHour = 3600;
const pageSize = 100;

export type Commit = {
  commit: { message: string; author: { date: string } };
};

/**
 * Every commit in a public repository, checked once an hour. GITHUB_TOKEN is
 * optional: without it, GitHub allows 60 requests an hour from one address.
 */
export async function getCommits(repository: string, page = 1): Promise<Commit[]> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(
    `https://api.github.com/repos/${repository}/commits?per_page=${pageSize}&page=${page}`,
    {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      next: { revalidate: oneHour },
    },
  );
  // This stops a build. On the live site, the page being made fails.
  if (!response.ok) {
    throw new Error(`GitHub answered ${response.status} for ${repository}`);
  }
  const commits: Commit[] = await response.json();
  if (commits.length < pageSize) return commits;
  return [...commits, ...(await getCommits(repository, page + 1))];
}
