import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";

export default function ProjectCard({ project }) {
  const {
    name,
    category,
    description,
    technologies,
    icon: Icon,
    repository,
    liveDemo,
    image,
  } = project;
  const projectUrl = liveDemo || repository;
  const fallbackImage =
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85";

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
  };

  return (
    <article className="project-card">
      <div className="project-card-image">
        <img
          src={image || fallbackImage}
          alt={`${name} project preview`}
          loading="lazy"
          decoding="async"
          onError={handleImageError}
        />
        <div className="project-card-overlay">
          <div className="project-icon"><Icon size={20} weight="regular" /></div>
        </div>
      </div>
      <div className="project-card-content">
        <span className="project-category">{category}</span>
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="tech-tags">
          {technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-card-links">
          {projectUrl ? (
            <a
              className="project-primary-button"
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${name} project`}
            >
              View project <ArrowUpRight size={16} />
            </a>
          ) : (
            <button className="project-primary-button" type="button" disabled>
              Coming soon
            </button>
          )}
          <div className="project-secondary-actions">
            {repository ? (
              <a
                className="project-secondary-link"
                href={repository}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${name} GitHub repository`}
              >
                <GithubLogo size={16} /> GitHub
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
