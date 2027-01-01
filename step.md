# Project Setup and Change Workflow

## 1. Install dependencies

Use Node.js 20.19+ or 22.12+.

```sh
npm install
```

## 2. Configure local services

Copy the environment template if it exists and set the required SMTP values:

```sh
copy .env.example .env
```

Keep real credentials only in `.env`. Never commit SMTP passwords or API secrets.

## 3. Start development

Run the frontend and backend in separate terminals:

```sh
npm run dev
npm run server
```

- The Vite frontend uses `http://localhost:5173`.
- The Express API uses `http://localhost:5000`.
- Vite proxies local API requests to the Express server.

## 4. Make repository changes

1. Read the relevant source files and repository instructions.
2. Keep changes focused and preserve the existing React, Vite, and Express architecture.
3. Reuse existing components, styles, data sources, and utilities.
4. Preserve responsive behavior, accessibility, routing, and SEO metadata.
5. Do not commit secrets or generated build output.

## 5. Validate changes

Run the project checks before committing:

```sh
npm run lint
npm run build
```

For UI or API changes, also run the relevant development process and verify the affected behavior in the browser or with the API.

## 6. Review the worktree

Check exactly which files changed:

```sh
git --no-pager status --short
git --no-pager diff
git --no-pager diff --stat
```

Review unrelated or generated changes before staging.

## 7. Commit the changes

Stage the intended files and create a concise conventional commit:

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
