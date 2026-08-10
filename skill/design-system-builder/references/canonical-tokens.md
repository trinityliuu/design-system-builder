# Canonical tokens

Canonical tokens are the tool-independent source of truth. They describe decisions once so Figma, CSS, Tailwind, documentation, and future platforms can consume the same system.

## Layers

1. **Primitive** — raw scales and values, such as `color.primitive.brand.500` or `spacing.primitive.4`.
2. **Semantic** — purpose, such as `color.semantic.action.primary` or `color.semantic.text.muted`; values alias primitives.
3. **Component** — optional exceptions or stable component APIs, such as `component.button.primary.background.default`; values alias semantic roles.

Use component tokens only when a semantic role cannot express a durable need. Components should usually consume semantic tokens directly.

## Naming

- Use lowercase dot-separated paths in JSON.
- Name primitives by family and scale, not usage.
- Name semantics by purpose, not appearance: `text.secondary`, not `gray-text`.
- Use consistent state suffixes: `default`, `hover`, `active`, `disabled`, `selected`, `error`.
- Avoid synonyms such as `muted`, `subtle`, and `secondary` unless each has a documented distinction.

## Required categories

- Color: primitive scales; backgrounds, surfaces, text, icons, borders, actions, selection, and statuses.
- Typography: families, weights, sizes, line heights, letter spacing, and composed text roles.
- Spacing: a deliberate base rhythm with exceptions only when justified.
- Radius, border width, elevation, layout measurements, and minimum control sizes.
- Optional: motion and icon sizes/stroke guidance.

## Scope profiles

Use **Lean v0** unless the approved brief requires more:

- Build one theme first. Add dark mode only when requested or operationally required.
- Include only primitive values referenced by an approved semantic role.
- Include only semantic roles used by the representative UI or a required accessibility state.
- Define typography roles that will actually be applied; do not inflate the inventory with unused display or metadata roles.
- Defer motion and icon foundations unless the requested adapter or example uses them.
- Defer component tokens until approved exploration proves that semantic tokens are insufficient.

Before generating a large token file, show the category inventory and approximate count. A complete smaller system is preferable to a speculative exhaustive one. If the inventory grows substantially, state which requirement caused the growth and obtain approval.

The provided template adds `$extensions.contrastPairs`. Each pair names foreground and background token paths and a minimum ratio. The contrast script resolves aliases before checking.

## Change discipline

When a foundation changes, update the canonical primitive or semantic mapping, then propagate to platform adapters and recheck affected components. Never patch multiple downstream hardcoded values as the primary fix.
