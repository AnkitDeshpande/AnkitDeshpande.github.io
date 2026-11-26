"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github, LeetCode } from "@/components/icons";
import { externalLinkProps } from "@/lib/site";
import { statsConfig, type PublicStatsResponse } from "@/lib/stats";

type StatsState =
  | { status: "loading" }
  | { status: "ready"; data: PublicStatsResponse }
  | { status: "error"; message: string };

function formatFetchedAt(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "just now";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).format(date);
}

function StatSkeleton() {
  return (
    <div className="stat-card stat-card-skeleton" aria-hidden="true">
      <div className="stat-card-head">
        <span className="stat-mark skeleton-block" />
        <span>
          <span className="skeleton-line skeleton-line-title" />
          <span className="skeleton-line skeleton-line-handle" />
        </span>
      </div>
      <div className="stat-values">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index}>
            <span className="skeleton-line skeleton-line-label" />
            <span className="skeleton-line skeleton-line-value" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PublicStats() {
  const [state, setState] = useState<StatsState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });

    async function loadStats() {
      try {
        const response = await fetch("/api/stats", {
          signal: controller.signal,
          cache: "no-store",
        });

        let data: PublicStatsResponse;
        try {
          data = (await response.json()) as PublicStatsResponse;
        } catch {
          throw new Error(`stats request returned ${response.status}`);
        }

        // A 503 can still carry one working source; show it instead of discarding it.
        if (!data.github && !data.leetcode) {
          throw new Error(data.errors[0] ?? `stats request returned ${response.status}`);
        }

        setState({ status: "ready", data });
      } catch (error) {
        if (controller.signal.aborted) return;
        setState({
          status: "error",
          message: error instanceof Error ? error.message : "Public stats are unavailable.",
        });
      }
    }

    void loadStats();
    return () => controller.abort();
  }, [attempt]);

  const data = state.status === "ready" ? state.data : null;
  const note =
    state.status === "ready"
      ? state.data.errors.length
        ? `Showing available figures · ${state.data.errors.join("; ")}`
        : `Cached snapshot from public profiles · updated ${formatFetchedAt(state.data.fetchedAt)}`
      : state.status === "error"
        ? `Could not load figures · ${state.message}`
        : "Fetching public figures…";

  return (
    <div className="public-stats">
      <div className="public-stats-head">
        <p className="label">Public activity</p>
        <p className="public-stats-note">{note}</p>
      </div>

      {state.status === "error" ? (
        <div className="stats-error" role="status">
          <p>Public stats are taking a break. The profile links below still work.</p>
          <button type="button" className="stats-retry" onClick={() => setAttempt((value) => value + 1)}>
            Try again
          </button>
        </div>
      ) : null}

      <div className="stats-grid" aria-busy={state.status === "loading"}>
        {state.status === "loading" ? (
          <>
            <StatSkeleton />
            <StatSkeleton />
          </>
        ) : (
          <>
            <a
              className="stat-card"
              href={statsConfig.github.profileUrl}
              {...externalLinkProps(statsConfig.github.profileUrl)}
            >
              <div className="stat-card-head">
                <span className="stat-mark" aria-hidden="true"><Github /></span>
                <span>
                  <strong>GitHub</strong>
                  <span className="stat-handle">@{statsConfig.github.username}</span>
                </span>
                <ArrowUpRight className="stat-arrow" />
              </div>
              <dl className="stat-values">
                <div>
                  <dt>Repos</dt>
                  <dd>{data?.github?.publicRepos ?? "—"}</dd>
                </div>
                <div>
                  <dt>Followers</dt>
                  <dd>{data?.github?.followers ?? "—"}</dd>
                </div>
                <div>
                  <dt>Following</dt>
                  <dd>{data?.github?.following ?? "—"}</dd>
                </div>
              </dl>
            </a>

            <a
              className="stat-card"
              href={statsConfig.leetcode.profileUrl}
              {...externalLinkProps(statsConfig.leetcode.profileUrl)}
            >
              <div className="stat-card-head">
                <span className="stat-mark stat-mark-leetcode" aria-hidden="true"><LeetCode /></span>
                <span>
                  <strong>LeetCode</strong>
                  <span className="stat-handle">@{statsConfig.leetcode.username}</span>
                </span>
                <ArrowUpRight className="stat-arrow" />
              </div>
              <dl className="stat-values">
                <div>
                  <dt>Solved</dt>
                  <dd>{data?.leetcode?.totalSolved ?? "—"}</dd>
                </div>
                <div>
                  <dt>Easy</dt>
                  <dd>{data?.leetcode?.easy ?? "—"}</dd>
                </div>
                <div>
                  <dt>Medium</dt>
                  <dd>{data?.leetcode?.medium ?? "—"}</dd>
                </div>
                <div>
                  <dt>Hard</dt>
                  <dd>{data?.leetcode?.hard ?? "—"}</dd>
                </div>
              </dl>
            </a>
          </>
        )}
      </div>
    </div>
  );
}
