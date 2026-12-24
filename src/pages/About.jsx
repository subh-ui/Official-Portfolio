import { ArrowDown, ArrowRight, BracketsAngle, Lightbulb, TrendUp } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

const resumeUrl = "https://drive.google.com/file/d/1ofjyYYY4DMGtF8PGHDuOHnJPN_KZXPLj/view?usp=drivesdk";

const highlights = [
  { icon: BracketsAngle, title: "Learning by building", text: "Practical projects are where I explore tools, connect ideas and sharpen my craft." },
  { icon: Lightbulb, title: "Thoughtful problem-solving", text: "I enjoy finding clear, useful solutions to everyday challenges through technology." },
  { icon: TrendUp, title: "Always improving", text: "I stay curious, learn from feedback and keep exploring what the web can do." },
];

export default function About() {
  return (
    <main className="page-shell inner-page">
      <section className="page-heading">
        <span className="eyebrow">CHAMBER OF DEVELOPER</span>
        <h1>Good to meet <span>you.</span></h1>
        <p>A little context about the person behind the chamber.</p>
      </section>
      <section className="about-copy">
        <div className="about-mark"><span>SB<span>.</span></span></div>
        <div>
          <span className="eyebrow">HELLO, I&apos;M SUBHRAJEET</span>
          <h2>Student, developer, and lifelong learner.</h2>
          <p>
            I&apos;m Subhrajeet Biswas, a student and aspiring full-stack developer who enjoys turning ideas into useful digital products. I work across web technologies, APIs and databases, learning by building practical projects. I value clean interfaces, thoughtful problem-solving and continuous improvement, and I&apos;m always excited to collaborate, explore emerging tools and create technology that makes everyday tasks simpler.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={resumeUrl} target="_blank" rel="noopener noreferrer">View resume <ArrowDown size={17} /></a>
            <Link className="button button-outline" to="/contact">Get in touch <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
      <section className="highlights-section">
        <div className="section-heading">
          <span className="eyebrow">WHAT KEEPS ME GOING</span>
          <h2>How I like to <span>work.</span></h2>
        </div>
        <div className="highlight-grid">
          {highlights.map(({ icon: Icon, title, text }) => (
            <article className="highlight-card" key={title}>
              <div className="project-icon"><Icon size={23} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
