# UI Design

## Project and Asset Discovery

Before designing, inspect existing CSS variables, global styles, components, assets and documentation. Preserve an approved palette, typography, spacing and visual identity unless the user explicitly requests a change or a relevant defect requires one.

## Color Composition

Build from a primary color, one or more restrained supporting colors, and an accent used selectively. Use neutral scales for backgrounds, surfaces, borders and text.

Define semantic colors for success, warning, error and information. Reuse or adapt existing tokens instead of inventing a second palette.

Example CSS token structure:

```css
:root {
  --color-background: #090b10;
  --color-surface: #141a23;
  --color-primary: #c4f36b;
  --color-text: #f5f7fa;
  --color-text-muted: #9ba4b2;
  --color-border: #29313d;
  --color-success: #54d38a;
  --color-warning: #eabf70;
  --color-error: #ff8585;
  --color-info: #78aef7;
}

[data-theme="dark"] {
  color-scheme: dark;
}

[data-theme="light"] {
  color-scheme: light;
}
```

Adapt names and values to the project. Use semantic roles rather than hard-coded color names in components. Test contrast for text and interactive boundaries. 60-30-10 is an optional balance heuristic, not a mandatory rule.

For dark themes, avoid pure black and pure white when neutral levels already provide a better hierarchy. For light themes, retain clear separation between canvas, surface and elevated states.

## Typography

- Preserve the project's font pairings and loading strategy.
- Establish a clear heading hierarchy; do not use heading tags only for visual size.
- Use a restrained type scale with consistent heading, body, label and caption roles.
- Prefer responsive `clamp()` values or project breakpoints over abrupt excessive jumps.
- Use familiar, readable line heights: generally tighter for display text and more relaxed for body copy.
- Limit long line lengths so body text remains comfortable to read.
- Use letter spacing only where it improves emphasis or label clarity.
- Use font weight to establish hierarchy, not to compensate for insufficient contrast.
- Preload or optimize only the fonts actually used; avoid blocking layout and layout shift.

## Layout and Spacing

- Use one consistent spacing scale, such as 4 px or 8 px increments when compatible with the project.
- Define space at the component, section and page levels rather than using ad hoc offsets.
- Use CSS Grid or Flexbox for their appropriate structural roles.
- Preserve visual hierarchy with grouping, alignment and whitespace.
- Use bounded responsive containers and fluid gaps.
- Avoid crowding small screens or making desktop layouts artificially wide.
- Account for safe areas, sticky navigation, fixed controls and viewport height.
- Prevent horizontal overflow and avoid negative margins or fixed widths that break reflow.

## Component Design

### Navigation

Use clear labels, stable placement and a visible active state that is also available to assistive technology. Preserve routes and avoid ambiguous icons.

### Sidebars

Keep navigation sections recognizable and collapse or hide them predictably. Preserve state and provide a clear menu action on small screens.

### Buttons

Define hierarchy by label and emphasis: primary, secondary, tertiary and destructive. Keep touch targets usable, prevent duplicate submissions while pending and preserve visible focus.

### Cards

Use cards only when content needs grouping or independent interaction. Avoid nested cards, excessive radius and decorative elevation.

### Forms

Place labels outside fields, use persistent hints, show specific errors near fields and preserve input values after errors. Use appropriate input types and autocomplete tokens.

### Modals

Use only when a task is genuinely modal. Preserve focus, support Escape where appropriate, prevent background interaction and restore focus on close.

### Dropdowns

Prefer native selects for simple choices. For custom menus, provide keyboard operation, stable positioning and clear selected states.

### Tables

Use real table semantics, sticky headers only where useful and responsive alternatives when horizontal scrolling would hide data. Keep actions easy to discover.

### Tabs

Use tab semantics, roving keyboard behavior and stable panel state. Do not use tabs as decorative links.

### Tooltips

Use for supplementary labels, not essential instructions. Ensure hover and focus reveal content and that it remains accessible.

### Notifications

Use semantic tone, concise wording and appropriate persistence. Announce only messages that assistive technology users need to receive.

### Dashboards

Prioritize tasks and metrics. Keep dense data aligned and avoid dashboard decoration that competes with decision-making.

### Heroes

Keep the headline tied to user value, provide one clear primary action and avoid taking excessive space or hiding real content.

### Footers

Group links by meaning and preserve essential contacts or legal links. Avoid duplicate navigation when it adds noise.

### Empty States

Explain why there is no data and identify a clear next action. Do not show an error treatment for an intentional empty state.

### Error States

Explain the problem, preserve user data and offer a relevant recovery action. Avoid blame-oriented copy or excessive emphasis.

## Quality Checks

- Check visual hierarchy at every breakpoint.
- Compare text and controls against background contrast.
- Remove unnecessary radius, shadow and decoration.
- Ensure components share aligned baselines and spacing.
- Verify that hover and focus states do not rely on motion alone.

