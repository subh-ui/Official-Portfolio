import { useEffect, useState } from "react";
import { ArrowSquareOut, GithubLogo } from "@phosphor-icons/react";

const PROFILE_URL = "https://api.github.com/users/subh-ui";
const REPOS_URL = "https://api.github.com/users/subh-ui/repos?per_page=100&sort=updated";
const REFRESH_INTERVAL = 5 * 60 * 1000;

async function fetchGitHubData(signal) {
  const [profileResponse, reposResponse] = await Promise.all([
    fetch(PROFILE_URL, { signal }),
    fetch(REPOS_URL, { signal }),
  ]);
  if (!profileResponse.ok || !reposResponse.ok) {
    if (profileResponse.status === 403 || reposResponse.status === 403) {
      throw new Error("GitHub is rate-limiting requests. Please try again in a few minutes.");
    }
    throw new Error("GitHub profile data is temporarily unavailable. Please try again shortly.");
  }
  const [profile, repos] = await Promise.all([profileResponse.json(), reposResponse.json()]);
  if (!Array.isArray(repos)) throw new Error("GitHub returned an unexpected repository response.");
  return {
    avatar: profile.avatar_url,
    username: profile.login,
    repositories: profile.public_repos,
    followers: profile.followers,
    following: profile.following,
    stars: repos.reduce((sum, repo) => sum + (Number(repo.stargazers_count) || 0), 0),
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

export default function GitHubStats() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const refresh = async () => {
      try {
        const nextData = await fetchGitHubData(controller.signal);
        if (active) {
          setData(nextData);
          setError("");
        }
      } catch (requestError) {
        if (active && requestError.name !== "AbortError") setError(requestError.message);
      }
    };
    refresh();
    const intervalId = window.setInterval(refresh, REFRESH_INTERVAL);
    return () => {
      active = false;
      controller.abort();
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <aside className="github-card" aria-label="Live GitHub profile statistics">
      <div className="github-card-top">
        <div className="github-card-label"><GithubLogo size={19} /> GITHUB PROFILE</div>
        <span className="live-status"><span /> LIVE SYNC</span>
      </div>
      {data ? (
        <>
          <a className="github-profile" href="https://github.com/subh-ui" target="_blank" rel="noreferrer">
            <img src={data.avatar} alt={`${data.username} GitHub avatar`} />
            <span><strong>@{data.username}</strong><small>Public profile</small></span>
            <ArrowSquareOut size={18} />
          </a>
          <div className="stats-grid">
            <Stat label="Repositories" value={data.repositories} />
            <Stat label="Followers" value={data.followers} />
            <Stat label="Following" value={data.following} />
            <Stat label="Total stars" value={data.stars} />
          </div>
        </>
      ) : error ? (
        <div className="stats-error" role="status">
          <p>{error}</p>
          <a href="https://github.com/subh-ui" target="_blank" rel="noreferrer">Visit GitHub profile <ArrowSquareOut size={15} /></a>
        </div>
      ) : (
        <div className="stats-loading" aria-label="Loading GitHub statistics">
          <div className="skeleton-profile"><span /><i /><i /></div>
          <div className="skeleton-stats"><i /><i /><i /><i /></div>
        </div>
      )}
      <a className="github-visit-link" href="https://github.com/subh-ui" target="_blank" rel="noreferrer">
        View GitHub profile <span aria-hidden="true">↗</span>
      </a>
    </aside>
  );
}
