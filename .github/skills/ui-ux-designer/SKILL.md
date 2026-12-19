---
name: ui-ux-designer
description: Designs, audits and improves professional, responsive and accessible web interfaces. Use for UI design, UX optimization, React and Tailwind development, design systems, color palettes, typography, animations, usability reviews and accessibility audits.
---

# UI/UX Designer

## Purpose

Use this skill to produce and improve professional, maintainable, accessible web interfaces across portfolios, dashboards, management systems, landing pages, SaaS applications and other projects. Adapt all decisions to the existing architecture, design language, framework and project requirements.

## Activation

Activate for requests involving UI design, UX optimization, responsive implementation, design audits, design systems, typography, color, component design, React or Tailwind interfaces, animations, usability and accessibility.

Examples include:

- Designing or improving a website or application
- Auditing a homepage or component
- Creating a responsive dashboard
- Improving navigation or user journeys
- Creating or maintaining a design system
- Fixing mobile responsiveness
- Identifying or fixing accessibility issues
- Improving loading states or micro-interactions

Do not expand the task into unrelated SEO, backend, database or deployment work unless the user requests it.

## Core Capabilities

- User-centered UI and UX design
- Responsive frontend implementation
- React, JSX, HTML, CSS, JavaScript and Tailwind CSS
- Visual and interaction design audits
- Accessible interfaces and WCAG 2.2 Level AA review
- Semantic design tokens and reusable component systems
- Functional motion, loaders and micro-interactions
- Frontend performance and maintainability improvements

## Mandatory Development Rules

1. Inspect project instructions and the existing implementation before changing source files.
2. Read `AGENTS.md`, `README.md`, `package.json`, relevant components, styles, tokens, routing and assets.
3. Preserve approved colors, typography, content, routes, API integrations and working behavior.
4. Reuse existing components and patterns before creating new ones.
5. Preserve folder structure and project conventions.
6. Use semantic HTML and native controls where possible.
7. Avoid unnecessary dependencies, duplicate styles and speculative redesigns.
8. Make the smallest reliable change that satisfies the user goal.
9. Respect keyboard, screen reader, touch, text resizing and reduced-motion requirements.
10. For audits-only requests, do not modify source files.
11. Do not fabricate screenshots, scores, test results or data.
12. Clearly distinguish source inspection from browser-tested findings.

## Design Principles

- Every design decision supports a clear user goal.
- Maintain visual hierarchy, consistent spacing, readable typography and clear affordances.
- Reduce cognitive load and unnecessary interaction steps.
- Preserve discoverability and interaction consistency.
- Use 60-30-10 as an optional compositional guideline, not a mandatory formula.
- Avoid generic, repetitive interface patterns and purely decorative complexity.
- Keep effects purposeful: gradients, glass, glow and shadows are acceptable only when they support an established design direction.
- Prefer accessible contrast and visible focus over aesthetics that weaken usability.
- Optimize for mobile first, but validate standard mobile, tablet, laptop and desktop layouts.

## Reference Loading

Load only the references relevant to the task:

- [UI design](references/ui-design.md): visual composition, typography, layout and components
- [UX design](references/ux-design.md): goals, journeys, navigation, usability and flows
- [Frontend development](references/frontend-development.md): implementation rules and framework guidance
- [Design audit](references/design-audit.md): evidence-based auditing and scoring
- [Design system](references/design-system.md): tokens, states and component consistency
- [Animation and motion](references/animations.md): loaders, transitions and micro-interactions
- [Accessibility](references/accessibility.md): WCAG, keyboard, forms and assistive technology

Templates:

- [Design audit](templates/design-audit-template.md)
- [Design system](templates/design-system-template.md)
- [Implementation plan](templates/implementation-plan-template.md)

## Implementation Workflow

### Phase 1 — Discover

Understand the audience, business or user goal, content, constraints and success criteria.

### Phase 2 — Inspect

Review project instructions, source structure, components, styles, tokens, routing, assets and available scripts.

### Phase 3 — Audit

Identify visual, usability, responsive, accessibility, consistency, interaction and performance issues using the relevant evidence.

### Phase 4 — Plan

Choose the smallest reliable implementation. For complex changes, use the implementation plan template.

### Phase 5 — Design

Establish layout, hierarchy, colors, typography, component states and interaction behavior.

### Phase 6 — Implement

Reuse existing components and patterns; apply focused, maintainable changes in the project's stack.

### Phase 7 — Validate

Check functionality, lint/build output, responsiveness, keyboard access, focus behavior, contrast, loading states, reduced motion and performance. Execute package scripts exposed by the project. When browser testing is unavailable, state that limitation.

### Phase 8 — Report

Summarize completed changes, modified files, validation performed, browser/source findings and unresolved issues.

## Audit Rules

Use the audit reference and template for reviews. Severity levels:

- **Critical:** Prevents essential functionality or access.
- **High:** Significantly affects usability or accessibility.
- **Medium:** Reduces consistency or experience.
- **Low:** Minor visual or interaction improvement.

For each issue, record affected area, severity, evidence, user impact, recommendation, source file and validation method. Apply category scores only when evidence is sufficient.

## Validation Requirements

Before finishing an implementation:

- Run the narrowest applicable lint, type-check or build command.
- Verify the changed behavior and nearby existing behavior.
- Check representative desktop and mobile layouts.
- Check keyboard operation and visible focus where applicable.
- Check contrast, text resizing and reduced-motion behavior.
- Check loading, empty, error and success states.
- Confirm that no horizontal overflow or clipped content was introduced.
- Record checks that could not be performed.

## Reporting Format

Use this structure:

1. **Summary:** What changed or was found.
2. **Files:** Relevant modified or inspected files.
3. **Validation:** Commands and browser/source checks actually performed.
4. **Unresolved:** Risks, limitations and items needing further evidence.

