export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ReleaseBar {
  tag: string;
  downloads: number;
}

export interface GitHubEcosystemData {
  totalContributions: number;
  contributions: ContributionDay[];
  publicRepos: number;
  totalStars: number;
  mydeviceTotalDownloads: number;
  releaseBars: ReleaseBar[];
}

function buildFallbackContributions(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const end = new Date("2026-12-29T00:00:00Z");
  for (let i = 364; i >= 0; i--) {
    const d = new Date(end);
    d.setUTCDate(d.getUTCDate() - i);
    const seed = (i * 37 + d.getUTCDay() * 13) % 17;
    const level: 0 | 1 | 2 | 3 | 4 =
      seed < 4 ? 0 : seed < 8 ? 1 : seed < 12 ? 2 : seed < 15 ? 3 : 4;
    const count = level === 0 ? 0 : level * 3 + (seed % 4);
    days.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }
  return days;
}

export const FALLBACK_GITHUB: GitHubEcosystemData = {
  totalContributions: 2476,
  contributions: buildFallbackContributions(),
  publicRepos: 24,
  totalStars: 132,
  mydeviceTotalDownloads: 2099,
  releaseBars: [
    { tag: "v2.4.0", downloads: 180 },
    { tag: "v2.6.0", downloads: 245 },
    { tag: "v2.8.0", downloads: 320 },
    { tag: "v2.9.0", downloads: 380 },
    { tag: "v3.0.0", downloads: 454 },
    { tag: "v3.0.1", downloads: 520 },
  ],
};

export async function fetchGitHubEcosystem(): Promise<GitHubEcosystemData> {
  const headers: HeadersInit = {
    "User-Agent": "mosyahi-web",
    Accept: "application/vnd.github+json",
  };

  try {
    const [contribRes, reposRes, releasesRes] = await Promise.allSettled([
      fetch("https://github-contributions-api.jogruber.de/v4/mosyahi?y=last", {
        headers: { "User-Agent": "mosyahi-web" },
        next: { revalidate: 600 },
      }),
      fetch("https://api.github.com/users/mosyahi/repos?per_page=100", {
        headers,
        next: { revalidate: 600 },
      }),
      fetch("https://api.github.com/repos/mosyahi/mydevice/releases?per_page=30", {
        headers,
        next: { revalidate: 600 },
      }),
    ]);

    let totalContributions = FALLBACK_GITHUB.totalContributions;
    let contributions = FALLBACK_GITHUB.contributions;

    if (contribRes.status === "fulfilled" && contribRes.value.ok) {
      const cData = await contribRes.value.json();
      if (typeof cData?.total?.lastYear === "number") {
        totalContributions = cData.total.lastYear;
      }
      if (Array.isArray(cData?.contributions) && cData.contributions.length > 0) {
        contributions = cData.contributions.map(
          (item: { date: string; count: number; level: number }) => ({
            date: String(item.date),
            count: Number(item.count) || 0,
            level: Math.max(0, Math.min(4, Number(item.level) || 0)) as 0 | 1 | 2 | 3 | 4,
          })
        );
      }
    }

    let publicRepos = FALLBACK_GITHUB.publicRepos;
    let totalStars = FALLBACK_GITHUB.totalStars;

    if (reposRes.status === "fulfilled" && reposRes.value.ok) {
      const rData = await reposRes.value.json();
      if (Array.isArray(rData)) {
        publicRepos = rData.length;
        totalStars = rData.reduce(
          (sum: number, repo: { stargazers_count?: number }) =>
            sum + (typeof repo?.stargazers_count === "number" ? repo.stargazers_count : 0),
          0
        );
      }
    }

    let mydeviceTotalDownloads = FALLBACK_GITHUB.mydeviceTotalDownloads;
    let releaseBars = FALLBACK_GITHUB.releaseBars;

    if (releasesRes.status === "fulfilled" && releasesRes.value.ok) {
      const relData = await releasesRes.value.json();
      if (Array.isArray(relData) && relData.length > 0) {
        const parsed = relData.map(
          (rel: { tag_name?: string; assets?: { download_count?: number }[] }) => {
            const assets = Array.isArray(rel.assets) ? rel.assets : [];
            const dl = assets.reduce(
              (aSum: number, a: { download_count?: number }) =>
                aSum + (typeof a?.download_count === "number" ? a.download_count : 0),
              0
            );
            return {
              tag: rel.tag_name || "release",
              downloads: dl,
            };
          }
        );

        mydeviceTotalDownloads = parsed.reduce((sum, r) => sum + r.downloads, 0);
        const latestSix = parsed.slice(0, 6).reverse();
        if (latestSix.length > 0) {
          releaseBars = latestSix;
        }
      }
    }

    return {
      totalContributions,
      contributions,
      publicRepos,
      totalStars,
      mydeviceTotalDownloads,
      releaseBars,
    };
  } catch {
    return FALLBACK_GITHUB;
  }
}
