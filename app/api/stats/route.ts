import { NextResponse } from "next/server";
import {
  statsConfig,
  type GithubPublicStats,
  type LeetCodePublicStats,
  type PublicStatsResponse,
} from "@/lib/stats";

export const dynamic = "force-dynamic";

type JsonRecord = Record<string, unknown>;

interface Timed<T> {
  value: T;
  fetchedAt: string;
}

const requestTimeoutMs = 5_000;

function finiteNumber(value: unknown): number | null {
  const parsed = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(parsed) ? parsed : null;
}

function requireNumber(value: unknown, label: string): number {
  const parsed = finiteNumber(value);
  if (parsed === null) throw new Error(`missing ${label}`);
  return parsed;
}

async function fetchJson(url: string, headers?: Record<string, string>): Promise<Timed<JsonRecord>> {
  const response = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(requestTimeoutMs),
    next: { revalidate: statsConfig.revalidateSeconds },
  });

  if (!response.ok) throw new Error(`${new URL(url).hostname} returned ${response.status}`);

  // A cached fetch keeps the upstream Date header, so this reflects the data's age.
  const fetchedAt = response.headers.get("date") ?? new Date().toISOString();
  return { value: (await response.json()) as JsonRecord, fetchedAt };
}

async function fetchGithubStats(): Promise<Timed<GithubPublicStats>> {
  const { value: data, fetchedAt } = await fetchJson(statsConfig.github.apiUrl, {
    Accept: "application/vnd.github+json",
    "User-Agent": "ankit-portfolio-stats",
  });

  return {
    fetchedAt,
    value: {
      publicRepos: requireNumber(data.public_repos, "public repo count"),
      followers: requireNumber(data.followers, "follower count"),
      following: requireNumber(data.following, "following count"),
    },
  };
}

function parseLeetCodeStats(data: JsonRecord): LeetCodePublicStats {
  const easy = requireNumber(data.easySolved ?? data.easy, "easy solved count");
  const medium = requireNumber(data.mediumSolved ?? data.medium, "medium solved count");
  const hard = requireNumber(data.hardSolved ?? data.hard, "hard solved count");
  const total = finiteNumber(data.totalSolved ?? data.total) ?? easy + medium + hard;

  return { totalSolved: total, easy, medium, hard };
}

async function fetchLeetCodeStats(): Promise<Timed<LeetCodePublicStats>> {
  let lastError: unknown;

  for (const endpoint of statsConfig.leetcode.endpoints) {
    try {
      const { value, fetchedAt } = await fetchJson(endpoint);
      return { value: parseLeetCodeStats(value), fetchedAt };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error("no LeetCode endpoint responded");
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "unknown error";
}

export async function GET() {
  const [githubResult, leetcodeResult] = await Promise.allSettled([
    fetchGithubStats(),
    fetchLeetCodeStats(),
  ]);

  const errors: string[] = [];
  if (githubResult.status === "rejected") errors.push(`GitHub: ${errorMessage(githubResult.reason)}`);
  if (leetcodeResult.status === "rejected") errors.push(`LeetCode: ${errorMessage(leetcodeResult.reason)}`);

  const fetchedTimes = [githubResult, leetcodeResult]
    .flatMap((result) => (result.status === "fulfilled" ? [Date.parse(result.value.fetchedAt)] : []))
    .filter((time) => Number.isFinite(time));

  const payload: PublicStatsResponse = {
    github: githubResult.status === "fulfilled" ? githubResult.value.value : null,
    leetcode: leetcodeResult.status === "fulfilled" ? leetcodeResult.value.value : null,
    fetchedAt: fetchedTimes.length
      ? new Date(Math.max(...fetchedTimes)).toISOString()
      : new Date().toISOString(),
    errors,
  };

  const hasErrors = errors.length > 0;

  return NextResponse.json(payload, {
    status: hasErrors ? 503 : 200,
    headers: {
      "Cache-Control": hasErrors
        ? "no-store, max-age=0"
        : `public, s-maxage=${statsConfig.revalidateSeconds}, stale-while-revalidate=${statsConfig.revalidateSeconds * 24}`,
    },
  });
}
