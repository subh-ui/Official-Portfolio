import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <NavLink to="/" className="brand" aria-label="Subhrajeet Biswas home" onClick={() => setMenuOpen(false)}>
          <img className="brand-icon" src="/favicon.svg" alt="" />
          <span>Subhrajeet<span className="brand-surname"> Biswas</span></span>
        </NavLink>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <List size={23} />}
        </button>
        <div id="primary-navigation" className={`nav-content${menuOpen ? " nav-content-open" : ""}`}>
          <div className="nav-links">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </div>
          <a
            className="button button-small button-outline nav-resume"
            href="https://drive.google.com/file/d/1ofjyYYY4DMGtF8PGHDuOHnJPN_KZXPLj/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
