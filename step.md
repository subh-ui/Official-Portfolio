# Project Setup and Change Workflow

## 1. Install dependencies

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
```

## 2. Configure local services

Create a local `.env` file if it does not exist and configure the Express API.
This repository currently defines the supported values in [README.md](README.md).

```sh
copy NUL .env
```

Minimum local configuration:

```dotenv
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
MAIL_FROM=
MAIL_TO=
```

Keep real credentials only in `.env`. Never commit SMTP passwords, API secrets or
frontend `VITE_` variables containing backend credentials.

## 3. Start development

Run the frontend and backend in separate terminals:

```sh
npm run server
npm run dev
```

- The Vite frontend uses `http://localhost:5173`.
- The Express API uses `http://localhost:5000`.
- Vite proxies `/api` requests to the Express server.
- The API can start without SMTP credentials, but contact submissions return a
  configuration error until valid values are provided.

Available commands:

```sh
npm run dev       # Start the Vite development server
npm run server    # Start the Express API
npm run build     # Create the production frontend build
npm run preview   # Preview the production frontend build
npm run lint      # Run ESLint
```

## 4. Make repository changes

1. Read the relevant source files and [AGENTS.md](agents/AGENTS.md).
2. Keep changes focused and preserve the existing React, Vite, and Express architecture.
3. Reuse existing components, styles, data sources, and utilities.
4. Preserve responsive behavior, accessibility, routing, and SEO metadata.
5. Preserve current route names and public behavior:
   `/`, `/about`, `/skills`, `/projects`, `/blog`, `/contact`.
6. Do not invent project data, repositories, achievements, statistics or external links.
7. Do not add dependencies for a simple change already supported by existing code.
8. Do not commit secrets, environment files, `node_modules`, or generated build output.

## 5. Validate changes

Run the smallest applicable checks, followed by the standard project checks:

```sh
npm run lint
npm run build
```

For UI changes, run the development servers and check the affected route at
approximately 320px, 375px, 768px, 1024px and desktop widths. Verify navigation,
keyboard focus, loading/error states and `prefers-reduced-motion` behavior.

For API or contact-form changes, verify:

- Input validation and sanitized error responses.
- CORS behavior for the configured `CLIENT_ORIGIN`.
- The five-message-per-15-minute contact rate limit.
- SMTP configuration failures and delivery failures.
- Successful delivery only after the configured recipient is accepted.

For production changes, verify the combined Express and Vite flow:

```sh
npm run build
npm run server
```

## 6. Review the worktree

Check exactly which files changed:

```sh
git --no-pager status --short
git --no-pager diff
git --no-pager diff --stat
```

Review unrelated or generated changes before staging.
Do not include `.env`, `.env.*` (except an explicitly approved `.env.example`),
`dist`, `node_modules`, editor settings or unrelated files.

## 7. Commit the changes

Stage only the intended files and create a concise conventional commit:

```sh
git add <file-paths>
git diff --cached
git commit -m "docs: update project workflow"
```

Examples of conventional commit prefixes include `feat`, `fix`, `style`, `seo`, `perf`, `refactor`, and `docs`.

## 8. Share the changes

Push the current branch only when sharing is required:

```sh
git push
```

Do not commit, force-push, merge pull requests or deploy unless the user explicitly
requests it.
