import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import SpinnerLoader from "./components/SpinnerLoader.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Blog from "./pages/Blog.jsx";
import Contact from "./pages/Contact.jsx";
import "./App.css";

const pageTitles = {
  "/": "Subhrajeet Biswas | Full-Stack Developer Portfolio",
  "/about": "About | Subhrajeet Biswas",
  "/skills": "Skills | Subhrajeet Biswas",
  "/projects": "Projects | Subhrajeet Biswas",
  "/blog": "Blog | Subhrajeet Biswas",
  "/contact": "Contact | Subhrajeet Biswas",
};

const siteUrl = "https://subhuitech.xyz";
const Skills = lazy(() => import("./pages/Skills.jsx"));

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
    const routePath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    document.title = pageTitles[routePath] || "Page Not Found | Subhrajeet Biswas";
    let canonical = document.querySelector('link[rel="canonical"]');
    let openGraphUrl = document.querySelector('meta[property="og:url"]');
    if (pageTitles[routePath]) {
      const canonicalUrl = new URL(routePath, siteUrl).href;
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.append(canonical);
      }
      if (!openGraphUrl) {
        openGraphUrl = document.createElement("meta");
        openGraphUrl.setAttribute("property", "og:url");
        document.head.append(openGraphUrl);
      }
      canonical.href = canonicalUrl;
      openGraphUrl.content = canonicalUrl;
    } else {
      canonical?.remove();
      openGraphUrl?.remove();
    }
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
  const { pathname } = useLocation();
  const isLoadingRoute = pathname === "/projects" || pathname === "/skills";
  const [pageLoading, setPageLoading] = useState(isLoadingRoute);

  useLayoutEffect(() => {
    if (!isLoadingRoute) {
      setPageLoading(false);
      return undefined;
    }

    setPageLoading(true);
    const timeoutId = window.setTimeout(() => setPageLoading(false), 1800);
    return () => window.clearTimeout(timeoutId);
  }, [isLoadingRoute, pathname]);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <div
        className={`route-content${pageLoading ? " route-content-loading" : isLoadingRoute ? " route-content-ready" : ""}`}
        aria-busy={pageLoading}
      >
        <div key={pathname} className="route-page-transition">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/skills"
              element={
                <Suspense fallback={<SpinnerLoader message="Loading skills..." />}>
                  <Skills />
                </Suspense>
              }
            />
            <Route path="/projects" element={<Projects />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
        {pageLoading && (
          <div className="route-loading-overlay">
            <SpinnerLoader message={pathname === "/skills" ? "Loading skills..." : "Loading projects..."} />
          </div>
        )}
      </div>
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
