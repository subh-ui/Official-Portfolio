# AGENTS.md — Official Portfolio

## 1. Project Overview

**Project:** Official Portfolio  
**Owner:** Subhrajeet Biswas  
**Repository:** https://github.com/subh-ui/Official-Portfolio  
**Default Branch:** `main`

This project is a personal developer portfolio showcasing skills, projects, blogs, professional information and live GitHub statistics.

The website must remain professional, responsive, accessible, secure, SEO-friendly and maintainable.

### Primary Objective

Maintain and improve the existing application without unnecessarily rebuilding components, changing established designs or introducing additional complexity.

---

## 2. Technology Stack

### Frontend
- React 19
- Vite 7
- React Router DOM 7
- JavaScript / JSX
- Tailwind CSS 4
- Custom CSS
- Phosphor React Icons
- Tech Stack Icons

### Backend
- Node.js
- Express 5
- Nodemailer
- dotenv
- Helmet
- express-rate-limit

### Deployment
- Vercel
- Vercel Functions for the contact API
- Environment-based configuration

Do not replace the current technology stack without explicit authorization.

---

## 3. Repository Structure

Understand the existing structure before modifying files.

```text
Official-Portfolio/
├── api/                 # Vercel API functions
├── public/              # Static assets
├── server/              # Express backend
├── src/
│   ├── assets/          # Images and local assets
│   ├── components/      # Reusable React components
│   ├── data/            # Projects and skills data
│   ├── pages/           # Application pages
│   ├── App.jsx          # Routing and application layout
│   ├── App.css          # Shared application styles
│   ├── index.css        # Global CSS and design tokens
│   └── main.jsx         # React entry point
├── index.html           # Document and SEO metadata
├── vite.config.js
├── vercel.json
├── eslint.config.js
├── package.json
├── README.md
└── AGENTS.md
```

Preserve this structure unless a change is technically necessary.

---

## 4. Mandatory Agent Instructions

Before implementing any request:

1. Read the relevant existing files.
2. Understand current logic and dependencies.
3. Identify the minimum necessary changes.
4. Reuse existing components, styles and utilities.
5. Preserve unrelated features and functionality.
6. Implement only what the user requested.
7. Validate the implementation.
8. Provide a concise summary of modifications.

### Strict Rules

- Do not rebuild the project from scratch.
- Do not rename or delete existing files unnecessarily.
- Do not modify unrelated components.
- Do not rewrite existing content unless requested.
- Do not introduce unnecessary libraries.
- Do not hardcode secrets or credentials.
- Do not fabricate data, statistics, links or achievements.
- Do not remove working functionality to implement a new feature.
- Do not automatically deploy or commit unless requested.

Prefer simple, readable and maintainable solutions.

---

## 5. Design System

Preserve the established premium dark visual identity.

### Color Palette

| Purpose | Color |
|---|---|
| Main background | `#090B10` |
| Secondary background | `#10141C` |
| Cards | `#141A23` |
| Primary accent | `#C4F36B` |
| Primary text | `#F5F7FA` |
| Secondary text | `#9BA4B2` |
| Error state | `#FF8585` |

Use existing CSS variables from `src/index.css`.

### Typography

- Headings: Space Grotesk
- Body: DM Sans

### UI Guidelines

- Maintain consistent spacing and typography.
- Use existing rounded-card and button styles.
- Preserve subtle glow and hover effects.
- Follow existing animation patterns.
- Maintain visual consistency across pages.
- Support mobile, tablet and desktop screens.
- Respect `prefers-reduced-motion`.

Do not introduce unrelated themes, colors or fonts.

---

## 6. Application Routing

The existing application uses React Router.

### Public Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/skills` | Skills |
| `/projects` | Projects |
| `/blog` | Blog |
| `/contact` | Contact |

### Navigation Rules

- Preserve existing navigation behavior.
- Keep Contact accessible without requiring it in the primary navbar.
- Preserve the mobile navigation menu.
- Use React Router `Link` for internal navigation.
- Use normal anchors for external URLs.
- External links opened in new tabs must use `rel="noopener noreferrer"`.
- Preserve existing route transitions and scroll behavior.
- Keep the not-found route functional.

---

## 7. Component Development

Follow reusable React component practices.

### Requirements

- Prefer functional components.
- Follow React Hooks rules.
- Keep components focused and readable.
- Reuse existing components whenever possible.
- Avoid duplicate markup and business logic.
- Use stable keys when rendering lists.
- Handle loading, error, empty and success states where applicable.
- Avoid unnecessary state and effects.

### Performance

- Avoid unnecessary re-renders.
- Use memoization only when justified.
- Clean up event listeners and asynchronous operations.
- Prevent updates after component unmount.
- Avoid unnecessary API requests.

Do not overengineer simple features.

---

## 8. API Integration and Loaders

The portfolio includes live GitHub statistics and a contact API.

### API Rules

- Handle network failures gracefully.
- Never display fabricated statistics.
- Preserve previously successful data when appropriate.
- Provide useful error messages.
- Prevent unnecessary duplicate requests.
- Handle rate limits.
- Avoid exposing sensitive API credentials.

### Loader Rules

Use the existing `SpinnerLoader` and loading styles.

- Show loaders only when an actual asynchronous task is pending.
- Do not introduce artificial delays.
- Do not display loaders for static content unnecessarily.
- Keep loading indicators accessible.
- Avoid layout shifts.
- Provide Retry actions for recoverable errors.
- Respect reduced-motion preferences.

If existing code contains artificial delays, do not extend that pattern. Replace it only when relevant to the requested task.

---

## 9. Contact Form and Backend Security

The contact form uses backend email delivery.

### Requirements

- Validate input on both client and server.
- Sanitize or safely handle untrusted input.
- Preserve rate limiting.
- Keep CORS restrictions.
- Maintain Helmet security headers.
- Prevent duplicate submissions.
- Disable submission while a request is pending.
- Preserve entered values when submission fails.
- Display success only after the API confirms success.

### Environment Variables

Keep sensitive values in environment configuration.

Relevant variables include:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `MAIL_FROM`
- `MAIL_TO`
- `CLIENT_ORIGIN`
- `VITE_API_BASE_URL`

Never expose SMTP credentials to frontend code or commit real `.env` files.

---

## 10. Search Engine Optimization

SEO is an important long-term project requirement.

### Target Keywords

Primary:
- Full stack developer portfolio

Secondary:
- Web developer portfolio
- Software developer portfolio
- React developer portfolio

Supporting:
- Subhrajeet Biswas
- React development
- Web development projects
- JavaScript
- PHP and MySQL
- Software development

### SEO Rules

- Preserve meaningful page titles and meta descriptions.
- Keep metadata consistent with actual page content.
- Use a verified production URL for canonical tags.
- Maintain Open Graph and social sharing metadata.
- Use valid structured data where appropriate.
- Preserve semantic heading hierarchy.
- Maintain accessible image descriptions.
- Keep sitemap and robots.txt accurate.
- Avoid keyword stuffing.
- Do not use misleading metadata.
- Do not add obsolete meta keywords tags.
- Do not invent SEO scores or search rankings.

### Important

Do not modify visible homepage content solely to insert keywords unless explicitly requested.

For React SPA SEO changes, verify whether metadata and meaningful content are accessible to crawlers.

Never assume successful Google indexing without verification.

---

## 11. Accessibility

Every change should preserve or improve accessibility.

Requirements:

- Use semantic HTML.
- Maintain logical heading hierarchy.
- Provide accessible labels.
- Preserve keyboard navigation.
- Maintain visible focus indicators.
- Use appropriate ARIA attributes.
- Ensure adequate text contrast.
- Provide descriptive image alternatives.
- Support reduced-motion settings.
- Avoid inaccessible interactive elements.

Accessibility must not be sacrificed for visual appearance.

---

## 12. Responsive Development

Support all major screen sizes.

### Requirements

- Mobile-first responsive behavior where practical.
- No horizontal overflow.
- Readable typography.
- Proper card alignment.
- Responsive navigation.
- Accessible form controls.
- Consistent spacing.
- Stable image dimensions.

Test layouts at approximately 320px, 375px, 768px, 1024px and desktop widths.

Do not make desktop-only changes.

---

## 13. Project and Blog Content

Project details and blog links must remain accurate.

### Rules

- Use existing project data sources.
- Do not invent project descriptions or repositories.
- Do not create broken external links.
- Do not change blog URLs without verification.
- Do not replace genuine screenshots with fake images.
- Preserve existing project categories and labels.
- Keep project cards responsive.

Use verified URLs whenever adding external resources.

---

## 14. Testing and Quality Assurance

Before considering a task complete, run:

```bash
npm run lint
npm run build
```

When relevant, also verify application behavior using:

```bash
npm run dev
npm run server
```

### Validation Checklist

- Application builds successfully.
- ESLint reports no new errors.
- Existing routes work correctly.
- Navigation remains functional.
- Responsive layout remains intact.
- No new console errors.
- APIs handle errors correctly.
- Contact form behavior remains functional.
- SEO metadata remains valid.
- No sensitive data is exposed.

If tests cannot be run, clearly state that they were not executed.

Never claim tests passed without actually executing them.

---

## 15. Git and Version Control

The `main` branch represents the stable application.

### Git Rules

- Keep changes focused on the requested task.
- Avoid unrelated formatting changes.
- Do not force-push.
- Do not rewrite Git history.
- Do not commit credentials or generated build files.
- Do not alter repository settings without authorization.
- Do not create unnecessary branches.
- Do not automatically merge pull requests.

### Commit Message Convention

Use concise conventional commit messages when a commit is requested.

Examples:

```text
feat: add new portfolio feature
fix: resolve navigation issue
style: improve responsive layout
seo: optimize homepage metadata
perf: improve asset loading
refactor: simplify component logic
docs: update project documentation
```

---

## 16. Dependency Management

- Prefer installed dependencies.
- Do not add packages for simple tasks.
- Inspect `package.json` before installation.
- Use npm consistently.
- Preserve compatibility with existing React and Vite versions.
- Avoid unnecessary major dependency upgrades.
- Update the lockfile when dependencies change.
- Do not introduce deprecated or unsupported APIs.

Prioritize stability over unnecessary modernization.

---

## 17. Documentation

Update `README.md` only when a change affects setup, architecture, configuration, deployment or significant functionality.

Keep documentation:

- Accurate
- Concise
- Understandable
- Consistent with the implementation

Do not document features that have not been implemented.

---

## 18. AI Agent Working Procedure

For each development request, follow this workflow.

### Step 1 — Inspect

Read relevant source files and identify existing implementations.

### Step 2 — Plan

Choose the smallest practical implementation that satisfies the requirement.

### Step 3 — Implement

Modify only the necessary files.

### Step 4 — Verify

Run applicable checks and inspect for regressions.

### Step 5 — Report

Provide a short summary containing:

1. Changes implemented.
2. Files modified.
3. Tests performed and results.
4. Any unresolved issues.

Do not claim completion for unimplemented work.

---

## 19. Priority Order

When deciding between different implementation approaches, prioritize:

1. Correct functionality
2. Security and privacy
3. Preservation of existing features
4. Code maintainability
5. Accessibility
6. Performance
7. SEO
8. Visual consistency
9. Minimal dependency footprint

Do not compromise higher-priority requirements solely to improve lower-priority ones.

---

## 20. Final Instructions

This repository is an actively maintained personal portfolio.

**Core principle: Improve without breaking.**

All AI coding agents must:

- Respect the existing architecture.
- Preserve approved content and design.
- Implement requested changes accurately.
- Avoid unnecessary complexity.
- Write secure and maintainable code.
- Verify their work before reporting completion.
- Clearly distinguish completed work from recommendations.

The user’s explicit task instructions take precedence over ordinary project preferences, provided security and correctness are maintained.

**End of AGENTS.md**