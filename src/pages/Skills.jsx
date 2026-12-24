import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import StackIcon from "tech-stack-icons";
import { skillGroups, skillIcons, skillStackIcons } from "../data/skills.js";

export default function Skills() {
  return (
    <main className="page-shell inner-page projects-page">
      <section className="page-heading">
        <span className="eyebrow">ARMORY</span>
        <h1>Skills & <span>technologies.</span></h1>
        <p>A growing set of tools I use to explore and build useful digital experiences.</p>
      </section>
      <section className="skills-grid" aria-label="Skills">
        {skillGroups.map(({ title, icon: GroupIcon, skills }) => (
          <article className="skill-card" key={title}>
            <div className="skill-card-heading">
              <div className="project-icon"><GroupIcon size={22} /></div>
              <h2>{title}</h2>
            </div>
            <div className="skill-items">
              {skills.map((skill) => {
                const Icon = skillIcons[skill];
                const stackIcon = skillStackIcons[skill];
                return (
                  <div className="skill-item" key={skill}>
                    {stackIcon ? (
                      <StackIcon name={stackIcon} variant="dark" className="skill-stack-icon" />
                    ) : (
                      <Icon size={19} />
                    )}
                    <span>{skill}</span>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </section>
      <div className="skills-cta">
        <p>Have an idea that needs building?</p>
        <Link to="/contact" className="text-link">Let&apos;s talk <ArrowRight size={17} /></Link>
      </div>
    </main>
  );
}
