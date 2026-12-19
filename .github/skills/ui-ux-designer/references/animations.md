# Animation and Motion

## Motion Purpose

Use animation only to:

- Communicate state
- Preserve context
- Improve perceived responsiveness
- Direct attention
- Clarify transitions

Avoid motion used only to appear impressive or to fill unnecessary waiting time.

## Preferred Techniques

- Prefer CSS transforms and opacity.
- Avoid animating layout dimensions, shadows or expensive filters where transform alternatives exist.
- Use project-native motion tools before adding dependencies.
- Keep duration short for direct manipulation and modest for larger transitions.
- Respect `prefers-reduced-motion`.

## Reduced Motion

Provide a fallback that removes movement without removing state information:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Prefer using component or project-specific reduced-motion styles where that rule would disrupt content.

## Loaders

Use loaders only for genuine asynchronous operations.

- Do not add artificial delay.
- Use existing project loaders before creating alternatives.
- Announce loading only when useful to assistive technology.
- Preserve relevant data during refresh failures.
- Prevent duplicate submissions.
- Provide retry options for recoverable failures.
- Resolve the final loading, success or error state reliably.

### Spinner

Use a spinner for short, indeterminate operations. Pair it with a label or context when the operation is not obvious.

### Skeleton

Use skeleton shapes for known content structures. Do not animate every skeleton continuously. Replace them once data is available.

### Shimmer

Use shimmer sparingly and disable it for reduced motion. It must not hide broken layout or data.

### Progress Indicators

Use determinate progress only when real progress is available. Indeterminate progress should communicate ongoing work without implying a percentage.

### Button Loading State

Disable only the relevant action, change the label or accessible state appropriately and prevent repeat submission.

## Page and Modal Transitions

- Preserve reading position and context.
- Avoid full-page motion for ordinary route changes unless it adds meaning.
- Respect focus transfer and dialog close behavior.
- Do not animate a route before accessibility state is established.

## Micro-Interactions

Keep hover, press and focus feedback immediate and restrained. Use state changes that remain visible after motion ends.

## Success and Error Feedback

Use short, clear confirmation. Success animation should not block progress. Errors should remain perceivable after motion ends and use text or icons in addition to color.

## Reveal Effects

Avoid content reveal that interferes with reading or can leave items invisible. Do not hide all initial content behind an entrance animation.

## Performance

- Remove unnecessary continuous loops.
- Avoid animated blur, backdrop filtering and repeated box shadows when they cause jank.
- Check on representative low-powered devices.
- Cancel or stop nonessential motion when the component leaves view.
- Prevent layout shifts.

