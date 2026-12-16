# Subhrajeet Biswas | Developer Portfolio

A responsive personal portfolio built with the existing React and Vite application. It presents Subhrajeet's background, skills and selected projects, displays live public GitHub statistics, and provides a contact form backed by a Node.js SMTP service.

## Features

- Responsive home, about, skills, projects and contact pages with a working not-found route.
- Accessible mobile navigation, route-aware page titles, keyboard focus styles and reduced-motion support.
- Live GitHub profile statistics, including public commits and stars across all public repositories; refreshed every five minutes.
- Verified project links only. Cards without a verified public project repository do not show an active repository button.
- Contact form with client/server validation, rate limiting, and SMTP delivery through Nodemailer.
- Helmet security headers, origin-restricted CORS, bounded JSON requests and server-side secret configuration.
- Production Express server can serve the built Vite application and the contact API together.

## Technology

- React 19, React Router DOM, Vite 7 and Tailwind CSS 4
- Phosphor Icons
- Express 5, Helmet, express-rate-limit, Nodemailer and dotenv
- Google Fonts: Space Grotesk and DM Sans

## Project structure

```text
.
├── public/                 # Static assets and favicon
├── server/
│   └── index.js            # Express API and production static-file server
├── src/
│   ├── assets/             # Existing profile and project images
│   ├── components/         # Navbar, footer, project card and GitHub stats
│   ├── data/               # Project and skills data
│   ├── pages/              # Home, About, Skills, Projects and Contact
│   ├── App.css             # Shared component and page styles
│   ├── App.jsx             # Routes, route titles and scroll handling
│   ├── index.css           # Global design tokens and base styles
│   └── main.jsx            # React entry point
├── .env.example            # Backend SMTP configuration template
├── index.html              # SEO and social metadata
├── package.json
└── vite.config.js          # Local API proxy
```

## Installation

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
```

## Local development

Copy `.env.example` to `.env` and configure the SMTP values described below. Start the API and frontend in separate terminals:

```sh
npm run server
npm run dev
```

Vite runs at `http://localhost:5173` and proxies `/api` requests to the Express server at `http://localhost:5000`. The API starts without SMTP credentials, but valid form submissions receive a configuration error until credentials are set.

Available commands:

```sh
npm run dev       # Vite development server
npm run server    # Express API
npm run build     # Production frontend build
npm run preview   # Preview the Vite build
npm run lint      # ESLint
```

## SMTP configuration

The Express server reads these values from `.env`. Never add real credentials to source control or frontend variables.

| Variable | Purpose |
| --- | --- |
| `PORT` | Express listening port (default: `5000`) |
| `CLIENT_ORIGIN` | Exact browser origin allowed to call the API |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP server port; Gmail commonly uses `587` |
| `SMTP_SECURE` | `true` for implicit TLS, `false` for STARTTLS |
| `SMTP_USER` | SMTP account username |
| `SMTP_PASS` | SMTP password or provider app password |
| `MAIL_FROM` | Sender address accepted by the SMTP provider |
| `MAIL_TO` | Receiving address for portfolio messages |

For Gmail, use an app password when required by the account's security settings. Keep the sender address consistent with the authenticated SMTP account. The API returns success only after Nodemailer reports that the configured recipient was accepted by the SMTP server; successful SMTP acceptance does not guarantee final inbox placement.

## Production and deployment

For local or self-hosted production, build the frontend and run the Express server to serve both the static site and contact endpoint from one origin:

```sh
npm run build
npm run server
```

Set `NODE_ENV=production` in the deployment environment and provide the SMTP variables securely through the host's environment configuration. Set `CLIENT_ORIGIN` to the exact public frontend origin. The production server serves `dist/` when it exists; deploy the Node.js server alongside that build.

### Deploying the frontend and contact API to Vercel

Vercel deploys `api/contact.js` as the `/api/contact` Function. It reuses the Express app and email handling in `server/index.js`; local development can continue using `npm run server`. The SPA rewrite excludes `/api/` so API requests reach the Function instead of `index.html`.

In the Vercel project's environment-variable settings, configure the SMTP variables from the table above and set `CLIENT_ORIGIN` to the exact production site origin. Do not add SMTP credentials to `VITE_` variables. Since the frontend and API share the Vercel origin, `VITE_API_BASE_URL` can remain unset. Redeploy after changing environment variables.

For a separately hosted frontend and API, set `VITE_API_BASE_URL` to the API's HTTPS origin at frontend build time, and set the API's `CLIENT_ORIGIN` to the frontend origin. The API allows only that configured origin. Do not put SMTP variables in any `VITE_` variable.

Static-only hosts such as GitHub Pages cannot run this Node.js SMTP backend. Deploy the Express service to a Node.js-capable host for email delivery.

## Search engine configuration

The homepage metadata, canonical URL, JSON-LD, `public/robots.txt` and `public/sitemap.xml` use the verified production domain `https://subhuitech.xyz`. Keep the sitemap routes aligned with the public routes in `src/App.jsx` when those routes change.

The Vite build currently sends an empty `#root` in its initial HTML and renders page content in the browser. Metadata is available before JavaScript, but meaningful page content depends on client-side rendering. No prerendering is configured; route indexing therefore relies on crawlers executing the app's JavaScript.

For Google Search Console, verify the `subhuitech.xyz` property, submit `https://subhuitech.xyz/sitemap.xml`, and use URL Inspection for the homepage and public routes after deployment. Confirm that the deployed host serves the repository's robots and sitemap files.

## GitHub statistics

The home page fetches public data from the GitHub REST API without an access token. It uses commit search to count public commits attributed to the profile and follows the repositories endpoint's `Link` pagination header to total stars across every public repository. GitHub's unauthenticated API rate limit may temporarily prevent refreshes; the page retains its last successful statistics and shows a retry or stale-data message.
