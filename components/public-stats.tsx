import { ArrowUpRight, Github } from "@/components/icons";
import { externalLinkProps } from "@/lib/site";
import {
  githubStats,
  leetcodeStats,
  statsCheckedOn,
  totalLeetCodeSolved,
} from "@/lib/stats";

export function PublicStats() {
  return (
    <div className="public-stats">
      <div className="public-stats-head">
        <p className="label">Public activity</p>
        <p className="public-stats-note">Snapshot from public profiles · {statsCheckedOn}</p>
      </div>

      <div className="stats-grid">
        <a
          className="stat-card"
          href={githubStats.profileUrl}
          {...externalLinkProps(githubStats.profileUrl)}
        >
          <div className="stat-card-head">
            <span className="stat-mark" aria-hidden="true"><Github /></span>
            <span>
              <strong>GitHub</strong>
              <span className="stat-handle">@{githubStats.username}</span>
            </span>
            <ArrowUpRight className="stat-arrow" />
          </div>
          <dl className="stat-values">
            <div>
              <dt>Repos</dt>
              <dd>{githubStats.publicRepos}</dd>
            </div>
            <div>
              <dt>Followers</dt>
              <dd>{githubStats.followers}</dd>
            </div>
            <div>
              <dt>Following</dt>
              <dd>{githubStats.following}</dd>
            </div>
          </dl>
        </a>

        <a
          className="stat-card"
          href={leetcodeStats.profileUrl}
          {...externalLinkProps(leetcodeStats.profileUrl)}
        >
          <div className="stat-card-head">
            <span className="stat-mark stat-mark-leetcode" aria-hidden="true">LC</span>
            <span>
              <strong>LeetCode</strong>
              <span className="stat-handle">@{leetcodeStats.username}</span>
            </span>
            <ArrowUpRight className="stat-arrow" />
          </div>
          <dl className="stat-values">
            <div>
              <dt>Solved</dt>
              <dd>{totalLeetCodeSolved}</dd>
            </div>
            <div>
              <dt>Easy</dt>
              <dd>{leetcodeStats.easy}</dd>
            </div>
            <div>
              <dt>Medium</dt>
              <dd>{leetcodeStats.medium}</dd>
            </div>
            <div>
              <dt>Hard</dt>
              <dd>{leetcodeStats.hard}</dd>
            </div>
          </dl>
        </a>
      </div>
    </div>
  );
}
