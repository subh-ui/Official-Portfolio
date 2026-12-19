# UX Design

## Establish the User Goal

Every design decision must answer: "What should this person accomplish, and what prevents or slows that task?" Gather only the requirements needed for the decision.

## Users and Personas

Create lightweight personas or role summaries only when they clarify needs. Include:

- Primary goal
- Typical context
- Relevant experience level
- Constraints or accessibility needs
- Preferred task sequence

Avoid invented demographic detail or unsupported market assumptions.

## Journeys and Information Architecture

Map:

1. Entry point
2. User goal
3. Information required
4. Decisions or dependencies
5. Completion
6. Confirmation or next action

Use clear content hierarchy and navigation labels that match user language. Keep frequently used destinations close to the relevant task.

## Task Flows

- Start with the shortest viable path.
- Expose prerequisites before the user has invested effort.
- Preserve progress and entered data.
- Confirm consequential actions.
- Provide clear success, failure, empty and retry states.
- Avoid unnecessary clicks, modal detours and forced account steps.
- Do not use dark patterns, deceptive defaults or disguised advertisements.

## Cognitive Load

Apply:

- Chunking and progressive disclosure
- One primary action per immediate task
- Familiar patterns
- Consistent labels and symbols
- Immediate feedback
- Limited choices at decision points
- Stable layout between states

Hide advanced controls only when the default experience remains complete.

## Nielsen's Usability Heuristics

Use the heuristics as an audit lens:

- Visibility of system status
- Match between the system and the real world
- User control and freedom
- Consistency and standards
- Error prevention
- Recognition over recall
- Flexibility and efficiency of use
- Aesthetic and minimalist design
- Recognition and recovery from errors
- Help and documentation

## Feedback and Error Prevention

Use disabled states, inline validation and confirmation only when they help. Announce asynchronous updates and errors appropriately. Use plain, specific language:

- State what happened
- State why it matters
- State what the user can do next

Preserve successful work and avoid destructive behavior without a clear confirmation.

## Forms

- Use short, logical field order.
- Keep labels visible.
- Explain format and requiredness before submission.
- Mark required fields accessibly.
- Validate when it helps the task, but do not punish every keystroke.
- Keep input values after server or validation failures.
- Use appropriate keyboard types and autocomplete.
- Place the primary submit action where completion can be expected.

## Mobile and Responsive UX

- Prioritize essential content and actions.
- Use 44 px or project-compatible touch targets.
- Prevent accidental interaction between nearby controls.
- Keep navigation reachable and predictable.
- Preserve context during menus and dialogs.
- Avoid pinch-only or hover-only interactions.
- Test portrait and landscape layouts, text zoom and content reflow.

## Onboarding

Teach by completing a real task rather than by presenting a long tour. Use progressive disclosure, optional hints and dismissible guidance. Do not block repeated use for users who already understand the interface.

## Discoverability

Use familiar affordances and visible labels for important actions. Tooltips supplement, not replace, discoverability. Maintain icon consistency and establish hierarchy through layout rather than visual noise.

## Interaction Consistency

Standardize:

- Action placement
- Confirmation patterns
- State language
- Navigation behavior
- Validation treatment
- Dialog and drawer behavior
- Loading and success feedback

Document deviations when a project pattern is intentional or technically constrained.

