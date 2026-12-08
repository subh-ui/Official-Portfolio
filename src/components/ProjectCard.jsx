import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";

export default function ProjectCard({ project }) {
  const { name, category, description, technologies, icon: Icon, repository } = project;
  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-icon"><Icon size={26} weight="regular" /></div>
        {repository ? (
          <a className="project-open" href={repository} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} repository`}>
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
      {repository ? (
        <a className="project-repo-link" href={repository} target="_blank" rel="noopener noreferrer">
          <GithubLogo size={18} /> Visit GitHub Repository <ArrowUpRight size={16} />
        </a>
      ) : (
        <span className="project-repo-missing">Repository not publicly identified</span>
      )}
    </article>
  );
}
