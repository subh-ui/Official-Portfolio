# Accessibility

## Primary Target

Use WCAG 2.2 Level AA as the primary target. Automated testing cannot establish full conformance.

## Semantic Structure

- Use semantic landmarks and real heading order.
- Use buttons for actions and links for navigation.
- Use lists for collections and tables for tabular data.
- Keep reading and DOM order meaningful.
- Preserve native control behavior before adding ARIA.

## Keyboard Navigation

- Every function must be available from the keyboard.
- Do not remove visible focus indicators.
- Keep logical tab order.
- Avoid keyboard traps.
- Ensure custom menus, tabs and dialogs implement the appropriate interaction model.
- Restore focus after dialogs, menus or content replacement where the user's context would otherwise be lost.

## Focus

Use a visible focus indicator with sufficient contrast. Do not hide focus by hiding the outline unless a visible, equally clear alternative is provided.

For route changes or dynamic content replacement, move focus intentionally only when the task context requires it.

## Forms

- Use persistent visible labels.
- Associate hints and errors with controls.
- Mark required fields accessibly.
- Use `autocomplete`, input types and name conventions appropriately.
- Prevent reliance on placeholder text as a label.
- Announce relevant validation errors and keep error text specific.
- Preserve values after failures.

## Images

Use meaningful alternative text for informative images. Use empty alternatives for decorative images. Avoid duplicating surrounding text in the alternative.

## ARIA

Use ARIA only to fill a native semantic gap. Do not add ARIA to elements that should be native controls. Keep names, roles and states accurate and synchronized.

## Dialogs

- Use an accessible dialog role or native dialog element.
- Name the dialog.
- Move focus into it.
- Contain or manage keyboard interaction.
- Make close behavior predictable.
- Restore focus on close.
- Ensure destructive confirmations are explicit.

## Announcements

Use live regions for status changes that assistive technology users need to know. Avoid excessive announcements, duplicated native feedback and live regions for every visual update.

## Color and Contrast

- Normal text: at least 4.5:1.
- Large text: at least 3:1.
- Applicable non-text UI components: at least 3:1.

Do not rely exclusively on color for status or meaning. Add text, shape or icon cues.

## Touch and Pointer

Provide usable target sizes and spacing. Do not require precise pointer movement or hover-only access for essential functionality.

## Text Resizing and Reflow

Support browser zoom and text resizing. Avoid fixed heights that clip enlarged text. Test 200% zoom and narrow content widths.

## Motion

Respect `prefers-reduced-motion`. Ensure essential status remains available without animation.

## Audit Limits

State that an audit is not full WCAG conformance. Combine automated checks with keyboard, screen reader, zoom and source review where possible.

