import { ArrowUpRight } from "@phosphor-icons/react";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <main className="page-shell inner-page projects-page">
      <section className="page-heading">
        <span className="eyebrow">VAULT</span>
        <h1>Featured <span>Projects</span></h1>
        <p>Explore my software development projects, including web applications and management systems to API-driven tools.</p>
      </section>
      <section className="projects-grid" aria-label="Projects">
        {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </section>
      <div className="all-projects-wrap">
        <a className="button button-outline" href="https://github.com/subh-ui?tab=repositories" target="_blank" rel="noopener noreferrer">
          Explore all projects <ArrowUpRight size={18} />
        </a>
      </div>
      <p className="repository-note">Project repository links are added when the matching public repository can be verified on GitHub.</p>
    </main>
  );
}
