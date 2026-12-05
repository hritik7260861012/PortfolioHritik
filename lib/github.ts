export type GitHubProfile = {
  login: string;
  name: string | null;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  bio: string | null;
};

export type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
};

export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type ContributionResponse = {
  total: Record<string, number>;
  contributions: ContributionDay[];
};

export type GitHubData = {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  contributions: ContributionResponse | null;
};

const GITHUB_API = "https://api.github.com";

export async function fetchGitHubData(
  username: string,
  signal?: AbortSignal,
): Promise<GitHubData> {
  const headers = { Accept: "application/vnd.github+json" };

  const [profileResponse, reposResponse, contributionsResponse] = await Promise.all([
    fetch(`${GITHUB_API}/users/${username}`, { signal, headers }),
    fetch(
      `${GITHUB_API}/users/${username}/repos?per_page=100&sort=updated&type=owner`,
      { signal, headers },
    ),
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
      signal,
    }).catch(() => null),
  ]);

  if (!profileResponse.ok) {
    throw new Error(`GitHub profile request failed (${profileResponse.status})`);
  }
  if (!reposResponse.ok) {
    throw new Error(`GitHub repositories request failed (${reposResponse.status})`);
  }

  const profile = (await profileResponse.json()) as GitHubProfile;
  const repos = (await reposResponse.json()) as GitHubRepo[];

  let contributions: ContributionResponse | null = null;
  if (contributionsResponse?.ok) {
    try {
      const parsed = (await contributionsResponse.json()) as ContributionResponse;
      if (Array.isArray(parsed.contributions)) contributions = parsed;
    } catch {
      contributions = null;
    }
  }

  return { profile, repos, contributions };
}

export function getLanguageBreakdown(repos: GitHubRepo[]): Array<{
  language: string;
  count: number;
  percent: number;
}> {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language || repo.fork) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  const total = Array.from(counts.values()).reduce((sum, count) => sum + count, 0);
  if (total === 0) return [];

  return Array.from(counts.entries())
    .map(([language, count]) => ({
      language,
      count,
      percent: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
}
