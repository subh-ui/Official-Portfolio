import { GithubLogo, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

const socials = [
  { href: "https://github.com/subh-ui", label: "GitHub", Icon: GithubLogo },
  { href: "https://www.linkedin.com/in/subhrajeet-biswas-79a415237", label: "LinkedIn", Icon: LinkedinLogo },
  { href: "https://www.instagram.com/subhrajeet_207", label: "Instagram", Icon: InstagramLogo },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div>
          <Link to="/" className="footer-name">Subhrajeet Biswas<span>.</span></Link>
          <p>Building thoughtfully, one idea at a time.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="social-links">
          {socials.map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <Icon size={20} weight="regular" />
            </a>
          ))}
        </div>
      </div>
      <div className="page-shell footer-bottom">
        <span>© {new Date().getFullYear()} Subhrajeet Biswas. All rights reserved.</span>
        <span>Designed & built with care.</span>
      </div>
    </footer>
  );
}
