# Design System

## Purpose

Create or maintain a design system that improves reuse and consistency without replacing established project tokens or forcing unrelated projects into one visual style.

## Discovery

Inspect existing CSS variables, utility themes, component APIs and documentation before proposing changes. Identify current defaults and usage rates. Preserve working tokens and add semantic aliases when helpful.

## Design Tokens

Use semantic tokens for:

- Colors
- Typography
- Spacing
- Border radius
- Shadows
- Borders
- Z-index
- Breakpoints
- Animation duration
- Easing functions
- Component states

Illustrative CSS:

```css
:root {
  --color-background: ...;
  --color-surface: ...;
  --color-primary: ...;
  --color-text: ...;
  --color-text-muted: ...;
  --color-border: ...;
  --color-success: ...;
  --color-warning: ...;
  --color-error: ...;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --radius-md: 0.5rem;
  --duration-fast: 120ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
}
```

Adapt values and names to the project. Avoid duplicating raw and semantic tokens without a migration purpose.

## Color Tokens

Separate palette primitives from semantic roles. Components should generally consume semantic roles such as `--color-primary` or `--color-text-muted`, not raw hex values.

Maintain sufficient contrast for text and meaningful interface boundaries.

## Typography Tokens

Define:

- Font families
- Display and body scales
- Heading levels
- Weight roles
- Line heights
- Letter spacing
- Responsive overrides

Avoid making every style a unique token. Document only roles that are reused.

## Spacing and Layout

Use a bounded scale and named layout containers or content widths. Keep component internal spacing distinct from section and page spacing.

## Component States

Define consistent states:

- Default
- Hover
- Focus
- Active
- Disabled
- Loading
- Error
- Success

Use focus that remains visible against the component and parent. Disabled controls must communicate inactivity while not becoming unreadable.

## Component API

For each reusable component, document:

- Purpose
- Variants
- Props or utilities
- Required content
- State behavior
- Keyboard behavior
- Responsive behavior
- Accessibility notes

Do not make components predictively clever. Prefer explicit APIs and small variations.

## Responsive Breakpoints

Use project breakpoints. Avoid adding many one-off breakpoints. Verify content at boundaries, not only at named sizes.

## Motion Tokens

Define duration and easing roles for:

- Micro-interactions
- Entrances
- Exits
- Page transitions
- Loading feedback

Pair motion tokens with reduced-motion fallbacks.

## Consistency

Require shared typography, spacing, borders, colors and interaction behavior across variants. Test new components in both common and constrained content states.

