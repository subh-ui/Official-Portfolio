# Frontend Development

## Project Discovery

Before editing:

1. Read project-specific instructions such as `AGENTS.md`.
2. Read `README.md`, package scripts and dependencies.
3. Inspect routing, relevant components, global CSS and design tokens.
4. Identify existing state, API and asset patterns.
5. Determine available validation scripts.

Support HTML5, CSS3, JavaScript, React, JSX and Tailwind CSS, plus existing project-specific frameworks. Do not migrate architecture without authorization.

## Development Rules

- Reuse existing components and utilities.
- Preserve naming conventions and folder structure.
- Use semantic HTML.
- Prefer reusable components over duplicated markup.
- Keep logic and styles readable and maintainable.
- Avoid duplicate styles and business logic.
- Respect existing routing and API integrations.
- Avoid unnecessary dependencies and package changes.
- Preserve unrelated behavior.

## Responsive Design

Support:

- Small mobile devices
- Standard mobile devices
- Tablets
- Laptops
- Desktops

Use fluid containers, flexible grids, appropriate breakpoints, responsive typography and fluid spacing. Test that content reflows, controls remain usable and no horizontal overflow, overlap or clipping appears.

Prefer container-aware layouts where appropriate. Use viewport units cautiously and account for dynamic mobile toolbars and fixed elements.

## React Guidelines

- Use functional components.
- Follow Hooks rules.
- Keep state local unless shared behavior requires lifting it.
- Avoid redundant derived state.
- Handle asynchronous operations with cancellation or stale-response guards.
- Clean up subscriptions, timers and event listeners.
- Use stable keys based on identities, not array indexes.
- Preserve existing behavior and avoid broad rewrites.
- Memoize or optimize only when justified by measured or evident cost.

Handle loading, success, empty, error and stale-data states intentionally. Prevent duplicate submissions and updates after unmount.

## Tailwind CSS

- Detect the installed Tailwind major and minor version.
- Use syntax compatible with the project configuration.
- Reuse existing utility patterns and design tokens.
- Avoid arbitrary values and long utility chains when project conventions favor components or CSS variables.
- Preserve existing custom CSS and global layers.
- Do not migrate Tailwind or remove custom CSS without authorization.

In Tailwind 4 projects, verify whether CSS-first configuration or plugin configuration applies before changing the setup.

## HTML and CSS

- Use headings, lists, buttons, links and form controls according to their meaning.
- Keep document landmarks clear.
- Minimize specificity and avoid `!important` unless required to resolve an existing system constraint.
- Use logical properties when they improve internationalization.
- Use transforms and opacity for motion when possible.
- Prevent layout shift for images, fonts and dynamic content.
- Keep z-index values semantically managed.

## Performance

- Measure before optimizing.
- Avoid oversized assets and unnecessary libraries.
- Use lazy loading only for content outside the likely first interaction.
- Preserve existing image and code-splitting conventions.
- Prevent excessive re-renders from global state or unstable effects.
- Keep animations on the compositor when appropriate and remove continuous decorative motion.

## Validation

Inspect package scripts and run applicable checks. React/Vite projects commonly use:

```bash
npm run lint
npm run build
```

Use the project's package manager and existing lockfile. Do not install packages unless they are necessary and authorized by the request or project instructions.

