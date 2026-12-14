import { useEffect, useRef } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import Blog from "./pages/Blog.jsx";
import Contact from "./pages/Contact.jsx";
import "./App.css";

const pageTitles = {
  "/": "Subhrajeet Biswas | Developer Portfolio",
  "/about": "About | Subhrajeet Biswas",
  "/skills": "Skills | Subhrajeet Biswas",
  "/projects": "Projects | Subhrajeet Biswas",
  "/blog": "Blog | Subhrajeet Biswas",
  "/contact": "Contact | Subhrajeet Biswas",
};

function ScrollToTop() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: previousPath.current !== pathname && !reducedMotion ? "smooth" : "auto",
    });
    previousPath.current = pathname;
    document.title = pageTitles[pathname] || "Page Not Found | Subhrajeet Biswas";
  }, [pathname]);

  return null;
}

function NotFound() {
  return (
    <main className="not-found page-shell">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>This page wandered off.</h1>
      <p>The page you’re looking for doesn’t exist or may have moved.</p>
      <Link className="button button-primary" to="/">Back to home</Link>
    </main>
  );
}

function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
