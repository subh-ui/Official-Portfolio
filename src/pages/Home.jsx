import { ArrowRight, GithubLogo, LinkedinLogo, MapPin } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import profilePic from "../assets/profile_pic_event.png";
import GitHubStats from "../components/GitHubStats.jsx";

export default function Home() {
  return (
    <main>
      <section className="hero page-shell">
        <div className="hero-copy">
          <h1>Subhrajeet <span>Here</span></h1>
          <p className="hero-intro">
            A developer who enjoys building useful products, exploring new technologies and solving real-world problems through code.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="button button-primary">Explore my projects <ArrowRight size={18} /></Link>
            <Link className="button button-text connect-button" to="/contact">Let&apos;s Connect <ArrowRight size={17} /></Link>
          </div>
          <div className="hero-profile">
            <img
              src={profilePic}
              alt="Subhrajeet Biswas"
              width="1600"
              height="1599"
            />
            <div className="hero-profile-info">
              <strong>Subhrajeet Biswas</strong>
              <span>Developer | Builder | Learner</span>
            </div>
            <span className="profile-divider" />
            <span className="location"><MapPin size={16} /> India</span>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/subh-ui" target="_blank" rel="noopener noreferrer"><GithubLogo size={18} /> GitHub</a>
            <a href="https://www.linkedin.com/in/subhrajeet-biswas-79a415237" target="_blank" rel="noopener noreferrer"><LinkedinLogo size={18} /> LinkedIn</a>
          </div>
        </div>
        <div className="hero-aside">
          <div className="availability"><span /> Available for collaboration</div>
          <GitHubStats />
        </div>
      </section>
      <section className="home-next page-shell">
        <div>
          <span className="eyebrow">A LITTLE ABOUT ME</span>
          <h2>Curiosity first.<br /><span>Good work follows.</span></h2>
        </div>
        <p>I&apos;m a student and aspiring full-stack developer, learning by making practical things for the web. From thoughtful interfaces to useful APIs, I love the process of turning a rough idea into something real.</p>
        <Link to="/about" className="text-link">More about me <ArrowRight size={17} /></Link>
      </section>
    </main>
  );
}
