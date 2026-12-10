import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";

export default function ProjectCard({ project }) {
  const { name, category, description, technologies, icon: Icon, repository, liveDemo } = project;
  const projectUrl = liveDemo || repository;

  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-icon"><Icon size={26} weight="regular" /></div>
        {projectUrl ? (
          <a
            className="project-open"
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${name} ${liveDemo ? "live demo" : "repository"}`}
          >
            <ArrowUpRight size={20} />
          </a>
        ) : <span className="project-open project-open-muted" aria-hidden="true"><ArrowUpRight size={20} /></span>}
      </div>
      <span className="project-category">{category}</span>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="tech-tags">
        {technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
      <div className="project-card-links">
        {repository ? (
          <a className="project-repo-link" href={repository} target="_blank" rel="noopener noreferrer">
            <GithubLogo size={18} /> View Git Repository <ArrowUpRight size={16} />
          </a>
        ) : !liveDemo ? (
          <span className="project-repo-missing">Repository not publicly identified</span>
        ) : null}
        {liveDemo && (
          <a className="project-demo-link" href={liveDemo} target="_blank" rel="noopener noreferrer">
            View Demo <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </article>
  );
}
