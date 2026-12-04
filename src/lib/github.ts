import { site } from "./config";

export type Contribution = {
  id: number;
  title: string;
  url: string;
  /** "owner/repo" pulled out of the PR's API url. */
  repo: string;
  state: "merged" | "open" | "closed";
  createdAt: string;
  /** True when the repo belongs to a person rather than an org. */
  userOwned?: boolean;
  /** Lines added and removed. Only filled in for merged PRs. */
  additions?: number;
  deletions?: number;
};

type SearchItem = {
  id: number;
  title: string;
  html_url: string;
  repository_url: string;
  state: "open" | "closed";
  created_at: string;
  pull_request?: { merged_at: string | null };
};

export const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

/**
 * Public PRs the user opened against repos they don't own. Unauthenticated the
 * search API allows 10 requests/min, which the 1h revalidate stays well under —
 * set GITHUB_TOKEN to raise the ceiling and avoid throttling on cold deploys.
 */
export async function getContributions(): Promise<Contribution[]> {
  const query = `type:pr author:${site.github} is:public -user:${site.github}`;
  // The search API returns at most 100 a page, so walk the pages or the
  // busiest repos get cut off.
  const items: SearchItem[] = [];
  for (let page = 1; page <= 10; page++) {
    const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=created&order=desc&per_page=100&page=${page}`;
    const res = await fetch(url, { headers, next: { revalidate: 3600 } });
    // A rate limit or outage shouldn't take down the whole page — the section
    // renders empty and recovers on the next revalidate.
    if (!res.ok) {
      if (page === 1) return [];
      break;
    }
    const data = (await res.json()) as { items?: SearchItem[] };
    items.push(...(data.items ?? []));
    if ((data.items?.length ?? 0) < 100) break;
  }
  if (items.length === 0) return [];

  const prs: Contribution[] = items.map((item) => ({
    id: item.id,
    title: item.title,
    url: item.html_url,
    repo: item.repository_url.replace("https://api.github.com/repos/", ""),
    state: item.pull_request?.merged_at ? "merged" : item.state,
    createdAt: item.created_at,
  }));

  // Search results leave out the owner type, so ask once per owner.
  const owners = [...new Set(prs.map((pr) => pr.repo.split("/")[0]))];
  const userOwners = new Set(
    (await Promise.all(owners.map(async (o) => ((await isUser(o)) ? o : null)))).filter(Boolean),
  );
  for (const pr of prs) pr.userOwned = userOwners.has(pr.repo.split("/")[0]);

  // Search results leave out the diff size, so ask for each merged PR on its own.
  return Promise.all(prs.map((pr) => (pr.state === "merged" ? withLineCounts(pr) : pr)));
}

async function isUser(login: string): Promise<boolean> {
  try {
    const res = await fetch(`https://api.github.com/users/${login}`, { headers, next: { revalidate: 3600 } });
    if (!res.ok) return false;
    return ((await res.json()) as { type: string }).type === "User";
  } catch {
    return false;
  }
}

async function withLineCounts(pr: Contribution): Promise<Contribution> {
  const number = pr.url.split("/").pop();
  try {
    const res = await fetch(`https://api.github.com/repos/${pr.repo}/pulls/${number}`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return pr;
    const { additions, deletions } = (await res.json()) as { additions: number; deletions: number };
    return { ...pr, additions, deletions };
  } catch {
    return pr;
  }
}
