import { useEffect, useState } from "react";
import { ArrowSquareOut, GithubLogo } from "@phosphor-icons/react";

const PROFILE_URL = "https://api.github.com/users/subh-ui";
const REPOS_URL = "https://api.github.com/users/subh-ui/repos?per_page=100&sort=updated";
const COMMITS_URL = "https://api.github.com/search/commits?q=author%3Asubh-ui&per_page=1";
const REFRESH_INTERVAL = 5 * 60 * 1000;

function getRateLimitMessage(response) {
  if (response.status !== 403 && response.status !== 429) return null;
  if (response.headers.get("x-ratelimit-remaining") !== "0") {
    return "GitHub is temporarily limiting requests. Please try again in a few minutes.";
  }
  const reset = Number(response.headers.get("x-ratelimit-reset"));
  if (!Number.isFinite(reset) || reset <= 0) {
    return "GitHub's API rate limit has been reached. Please try again later.";
  }
  const minutes = Math.max(1, Math.ceil((reset * 1000 - Date.now()) / 60000));
  return `GitHub's API rate limit has been reached. Please try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`;
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(
      getRateLimitMessage(response) ||
      "GitHub profile data is temporarily unavailable. Please try again shortly.",
    );
  }
  return { body: await response.json(), response };
}

function getNextPage(linkHeader) {
  const nextLink = linkHeader?.split(",").find((link) => /;\s*rel="next"/.test(link));
  return nextLink?.match(/<([^>]+)>/)?.[1] || null;
}

async function fetchRepositories(signal) {
  const repositories = [];
  let pageUrl = REPOS_URL;

  while (pageUrl) {
    const { body, response } = await fetchJson(pageUrl, signal);
    if (!Array.isArray(body)) {
      throw new Error("GitHub returned an unexpected repository response.");
    }
    repositories.push(...body);
    pageUrl = getNextPage(response.headers.get("link"));
  }

  return repositories;
}

async function fetchGitHubData(signal) {
  const [profileResult, repositories, commitsResult] = await Promise.all([
    fetchJson(PROFILE_URL, signal),
    fetchRepositories(signal),
    fetchJson(COMMITS_URL, signal),
  ]);
  const profile = profileResult.body;
  const contributions = commitsResult.body.total_count;
  if (
    typeof profile.login !== "string" ||
    !Number.isFinite(profile.followers) ||
    !Number.isFinite(profile.following) ||
    !Number.isFinite(contributions)
  ) {
    throw new Error("GitHub returned an unexpected statistics response.");
  }

  return {
    avatar: profile.avatar_url,
    username: profile.login,
    contributions,
    followers: profile.followers,
    following: profile.following,
    stars: repositories.reduce(
      (sum, repository) => sum + (Number(repository.stargazers_count) || 0),
      0,
    ),
    updatedAt: Date.now(),
  };
}

function Stat({ label, value }) {
  return (
    <div className="stat-item">
      <strong>{value.toLocaleString()}</strong>
      <span>{label}</span>
    </div>
  );
}

function formatUpdatedAt(timestamp) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(timestamp);
}

export default function GitHubStats() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    let inFlight = false;
    let currentController = null;

    async function refresh() {
      if (inFlight) return;
      inFlight = true;
      const controller = new AbortController();
      currentController = controller;
      if (active) setRefreshing(true);
      try {
        const nextData = await fetchGitHubData(controller.signal);
        if (active) {
          setData(nextData);
          setError("");
        }
      } catch (requestError) {
        controller.abort();
        if (active && requestError.name !== "AbortError") {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "GitHub profile data is temporarily unavailable. Please try again shortly.",
          );
        }
      } finally {
        controller.abort();
        if (currentController === controller) currentController = null;
        inFlight = false;
        if (active) setRefreshing(false);
      }
    }

    refresh();
    const intervalId = window.setInterval(refresh, REFRESH_INTERVAL);
    return () => {
      active = false;
      currentController?.abort();
      window.clearInterval(intervalId);
    };
  }, [retryCount]);

  return (
    <aside className="github-card" aria-label="Live GitHub profile statistics" aria-busy={refreshing}>
      <div className="github-card-top">
        <div className="github-card-label"><GithubLogo size={19} /> GITHUB PROFILE</div>
        <span className={`live-status${error && data ? " live-status-stale" : ""}`}>
          <span /> {error && data ? "SYNC ISSUE" : refreshing ? "SYNCING" : "LIVE SYNC"}
        </span>
      </div>
      {data ? (
        <>
          <a className="github-profile" href="https://github.com/subh-ui" target="_blank" rel="noopener noreferrer">
            <img src={data.avatar} alt={`${data.username} GitHub avatar`} />
            <span><strong>@{data.username}</strong><small>Public profile</small></span>
            <ArrowSquareOut size={18} />
          </a>
          <div className="stats-grid">
            <Stat label="Public commits" value={data.contributions} />
            <Stat label="Followers" value={data.followers} />
            <Stat label="Following" value={data.following} />
            <Stat label="Total public stars" value={data.stars} />
          </div>
          {error && <p className="stats-refresh-error" role="status">{error} Showing the last successful sync.</p>}
          <p className="stats-updated">Last updated {formatUpdatedAt(data.updatedAt)}</p>
        </>
      ) : error ? (
        <div className="stats-error" role="status">
          <p>{error}</p>
          <button className="stats-retry" type="button" onClick={() => setRetryCount((count) => count + 1)}>
            Try again
          </button>
        </div>
      ) : (
        <div className="stats-loading" aria-label="Loading GitHub statistics">
          <div className="skeleton-profile"><span /><i /><i /></div>
          <div className="skeleton-stats"><i /><i /><i /><i /></div>
        </div>
      )}
      <a className="github-visit-link" href="https://github.com/subh-ui" target="_blank" rel="noopener noreferrer">
        View GitHub profile <span aria-hidden="true">↗</span>
      </a>
    </aside>
  );
}
