import { ArrowUpRight } from "@phosphor-icons/react";

const articles = [
  {
    label: "REA",
    category: "Reverse Engineering Anything",
    date: "October 20, 2026",
    dateTime: "2026-10-20",
    title: "REA — GitHub: Reverse Engineer Anything (Beginner's Guide)",
    description: "A beginner-friendly guide to understanding the Reverse Engineer Anything project and getting started with its GitHub workflow.",
    url: "https://subhrajeetbiswas-rea.blogspot.com/2026/10/rea-github-reverse-engineer-anything-beginners-guide.html",
  },
  {
    label: "Blinkit 01",
    category: "Crafting Money · Part 1",
    date: "July 18, 2026",
    dateTime: "2026-07-18",
    title: "Blinkit Part-Time Job: A College Student's Experience",
    description: "A personal account of starting a part-time picker role at Blinkit while balancing college life and learning about work.",
    url: "https://subhrajeetbiswas.blogspot.com/2026/07/blinkit-part-time-job-college-student.html",
  },
  {
    label: "Blinkit 02",
    category: "Crafting Money · Part 2",
    date: "July 23, 2026",
    dateTime: "2026-07-23",
    title: "How Much Does a Blinkit Picker Earn? Is It Worth It?",
    description: "A closer look at picker earnings, slot-based work and the practical money lessons behind a part-time job.",
    url: "https://subhrajeetbiswas.blogspot.com/2026/07/how-much-does-blinkit-picker-earn-is-it.html",
  },
];

export default function Blog() {
  return (
    <main className="page-shell inner-page">
      <section className="page-heading">
        <span className="eyebrow">NOTES &amp; STORIES</span>
        <h1>Ideas worth <span>sharing.</span></h1>
        <p>Practical guides, personal experiences and lessons from the work happening between curiosity and code.</p>
      </section>
      <section className="blog-grid" aria-label="Articles">
        {articles.map((article) => (
          <article className="blog-card" key={article.title}>
            <div className="blog-card-top">
              <span className="blog-icon">{article.label}</span>
              <time className="blog-date" dateTime={article.dateTime}>{article.date}</time>
            </div>
            <span className="blog-category">{article.category}</span>
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <a
              className="blog-read-link"
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Article <ArrowUpRight size={17} />
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}
