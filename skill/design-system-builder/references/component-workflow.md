# Component workflow

## Explore first

Use an exploration area to compare anatomy, hierarchy, spacing, content stress cases, and states. Explorations are proposals, not library assets.

For v0, cover:

- Button: primary, secondary, tertiary; default, hover, active, disabled; text-only, text with icon, and icon-only when needed.
- Field: label, hint, optional/required indicator; empty, active, filled, disabled, and error.
- Card: basic container, optional header/actions, representative content, and selected/interactive behavior only if needed.

Show these inside one realistic composition. This reveals missing surface, border, icon, status, and spacing roles.

## Approval gate

Before formalization, summarize:

- proposed component anatomy;
- properties and their allowed values;
- token dependencies;
- accessibility behavior;
- unresolved choices.

Wait for approval.

## Formalize

- Bind all visual values to canonical semantic tokens where supported.
- Use a small, predictable property model; avoid multiplying variants for content differences.
- Document purpose, anatomy, usage, misuse, states, and content guidance.
- Update previously built consumers when a shared dependency changes.
