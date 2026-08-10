# QA checklist

## Foundations

- Token names follow one convention and aliases resolve.
- Semantic roles cover canvas, surface, strong/selected surfaces, text hierarchy, icons, borders, actions, and statuses.
- Brand and danger are distinguishable in context.
- Typography has no redundant roles and works in representative UI.
- Spacing, radius, border, elevation, layout, icon, and minimum-size rules are documented.

## Accessibility

- Essential text and control contrast meets the declared target.
- Status is not communicated by color alone.
- Keyboard focus remains visible without requiring a new brand color.
- Interactive targets meet the selected platform minimum.
- Error text, border, icon, and message relationships are clear.

## Components

- No unexplained hardcoded color, spacing, radius, type, or effect values remain.
- Variant names and property values are consistent.
- Instances resize and handle realistic content.
- Icon components, rather than copied vectors, are used where available.
- Shared component changes propagate to Page Shell and examples.

## Cross-platform

- Figma and code map to the same canonical token paths.
- Light/dark or brand modes contain the same token inventory.
- Generated CSS and Tailwind aliases do not duplicate conflicting sources of truth.
- Documentation identifies intentional exceptions and the owner of each decision.
