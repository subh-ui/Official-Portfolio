# UI/UX Designer Agent Skill

## Purpose

`ui-ux-designer` provides reusable instructions for professional UI/UX design, frontend implementation, accessibility review, design auditing, design systems and purposeful animation.

The skill is project-independent. It adapts to existing architecture, conventions and approved design language.

## Supported Capabilities

1. UI design
2. UX design
3. Frontend development
4. Design audits
5. Design systems
6. Animation and motion
7. Accessibility

Supported technologies include HTML5, CSS3, JavaScript, React, JSX, Tailwind CSS and existing project-specific frontend frameworks.

## Installation

Place the skill at:

```text
.github/skills/ui-ux-designer/
```

GitHub Copilot loads instructions from `SKILL.md` and the supporting files in this directory.

## Folder Structure

```text
.github/skills/ui-ux-designer/
├── SKILL.md
├── references/
│   ├── ui-design.md
│   ├── ux-design.md
│   ├── frontend-development.md
│   ├── design-audit.md
│   ├── design-system.md
│   ├── animations.md
│   └── accessibility.md
├── templates/
│   ├── design-audit-template.md
│   ├── design-system-template.md
│   └── implementation-plan-template.md
└── README.md
```

## Activation

Activate the skill by referring to `ui-ux-designer` or by asking for a matching UI/UX task. The skill loads only relevant reference files.

Example prompts:

```text
Use ui-ux-designer to audit my homepage without changing its content.
```

```text
Use ui-ux-designer to improve the responsiveness of my dashboard.
```

```text
Use ui-ux-designer to create a consistent design system.
```

```text
Use ui-ux-designer to identify and fix accessibility issues.
```

```text
Use ui-ux-designer to create professional loading animations.
```

## Reference Files

- `references/ui-design.md` covers visual composition and components.
- `references/ux-design.md` covers goals, journeys, navigation and usability.
- `references/frontend-development.md` covers implementation and framework rules.
- `references/design-audit.md` covers evidence-based audits and severity.
- `references/design-system.md` covers tokens and component states.
- `references/animations.md` covers loaders and motion.
- `references/accessibility.md` covers WCAG 2.2 Level AA practices.

## Known Limitations

- Browser or assistive technology testing depends on available tools.
- Automated accessibility scans do not prove full WCAG conformance.
- Audit scores require sufficient measurable evidence.
- Project behavior and approved design intent take priority over generic recommendations.
- The skill does not include project credentials or deploy or modify external services.
