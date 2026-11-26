export const statsConfig = {
  github: {
    username: "AnkitDeshpande",
    apiUrl: "https://api.github.com/users/AnkitDeshpande",
    profileUrl: "https://github.com/AnkitDeshpande",
  },
  leetcode: {
    username: "Ankitdeshpande",
    endpoints: [
      "https://leetcode-stats.tashif.codes/ankitdeshpande",
      "https://leetcode-stats-api.herokuapp.com/Ankitdeshpande",
    ],
    profileUrl: "https://leetcode.com/u/Ankitdeshpande/",
  },
  revalidateSeconds: 60 * 60,
} as const;

export interface GithubPublicStats {
  publicRepos: number;
  followers: number;
  following: number;
}

export interface LeetCodePublicStats {
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
}

export interface PublicStatsResponse {
  github: GithubPublicStats | null;
  leetcode: LeetCodePublicStats | null;
  fetchedAt: string;
  errors: string[];
}
