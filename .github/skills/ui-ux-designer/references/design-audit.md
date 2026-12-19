# Design Audit

## Audit Scope

Audit only the user-requested page, component or experience unless a surrounding dependency is necessary to explain the issue.

Use evidence from:

- Source inspection
- Available browser testing
- Existing automated tooling
- Reproducible interaction tests

Clearly label each finding as source-code, browser-tested or both. Do not present automated checks as complete accessibility or UX compliance.

## Category Model

Use category scores only when sufficient evidence exists:

| Category | Weight |
|---|---:|
| Visual design | 20% |
| Usability | 20% |
| Responsive design | 15% |
| Accessibility | 20% |
| Design consistency | 10% |
| Interaction and animation | 5% |
| Frontend performance | 10% |

Define a score basis before reporting, such as 0-100 or not measured. Omit or mark scores unavailable if evidence is too narrow.

## Audit Method

1. Identify the intended user and task.
2. Inspect relevant source and existing design tokens.
3. Test visible states and representative breakpoints.
4. Review keyboard and focus behavior.
5. Inspect content hierarchy and navigation.
6. Review performance-sensitive assets and operations.
7. Compare findings to project conventions.

Do not fabricate screenshots or test results.

## Finding Format

For every issue:

- **Issue title**
- **Affected page or component**
- **Severity**
- **Evidence**
- **User impact**
- **Recommended solution**
- **Relevant source file**
- **Validation method**
- **Evidence type:** Source-code, browser-tested or both

## Severity

- **Critical:** Prevents essential functionality or access.
- **High:** Significantly affects usability or accessibility.
- **Medium:** Reduces consistency or experience.
- **Low:** Minor visual or interaction improvement.

## Priority Rules

Fix critical and high issues first. Then address medium issues that affect repeated tasks or consistency. Treat low issues as polish only after core behavior is sound.

## Browser Checks

Where browser testing is available, verify:

- Desktop layout
- Mobile layout
- Tablet layout
- Keyboard navigation
- Focus states
- Text resizing and reflow
- Color contrast
- Loading, empty and error behavior
- Reduced-motion behavior
- Console errors
- Existing routes and functionality

Use automated tools as one input, not a substitute for manual review.

## Source Checks

Inspect:

- Semantic HTML
- Interactive control type
- Images and accessible names
- Form labels and errors
- Dialog focus management
- Responsive CSS
- Fixed widths and overflow risks
- State handling
- Animation and event cleanup
- Bundle and asset use

## Fix Requests

For fix requests, implement prioritized findings while preserving unrelated functionality. Do not silently expand an audit into a redesign.

## Audit-Only Requests

When the user asks for an audit only:

- Do not modify source files.
- Report evidence and limitations.
- Recommend fixes without applying them.

