---
name: design-system-builder
description: Build a systematic foundational design system from subjective visual preferences. Use when starting or reskinning a product or brand UI; exploring color and typography directions; defining canonical tokens; creating Figma variables, styles, and starter components; creating Tailwind theme tokens and starter components; or keeping Figma and code synchronized.
---

# Design System Builder

Turn a product mood into a reusable, accessible visual foundation. Begin with preference discovery, present three complete visual directions, obtain approval, and only then formalize tool-independent tokens and platform outputs.

## Core rules

- Treat canonical tokens as the source of truth. Figma variables and code themes are adapters.
- Start each run from the current project's brief, evidence, and approved inputs. Never reuse palettes, fonts, values, examples, assets, or decisions from another project unless the user explicitly supplies and approves them for the current project.
- Do not begin by auditing an existing product unless the user asks for migration, reconciliation, or reskinning.
- Do not formalize tokens before the user selects a visual direction.
- Present exactly three meaningfully different directions by default: **Most Appropriate**, **Most Distinctive**, and **Most Unexpected**. Each must combine color, typography, density, shape, cultural references, and representative UI.
- Make the first direction comparison visual. A prose-only palette and typography list is insufficient for choosing a design language.
- Keep the scenario and information consistent across directions, but allow composition, hierarchy, geometry, and typography to change. Do not force all three into the same layout.
- Separate primitives, semantic roles, and component-specific tokens. Semantic tokens alias primitives; components consume semantic tokens.
- Validate contrast and status differentiation; do not use a favorite color blindly.
- When the user names a color without an exact locked value, calibrate 3–5 visibly different candidates before deriving the palette. Build scales perceptually; do not create tints by opacity alone.
- Keep the first release focused: foundations plus Button, Field, Card, and one representative UI composition.
- Pause for approval after the brief, after visual directions, and before converting explorations into formal components.
- Ask no more than three compact question groups at once. Offer sensible defaults when the user is unsure.
- Capture decisions in a small state record so a multi-turn run can resume without rediscovering approvals.
- Never modify Figma or code when the user asks only to discuss, assess, or plan.

## Choose the output path

Confirm one target before implementation:

1. **Token specification only** — canonical JSON plus human-readable documentation.
2. **Figma** — canonical JSON plus Figma variables, styles, components, and documentation.
3. **Tailwind** — canonical JSON plus CSS/theme mapping and starter components.
4. **Both** — one canonical source feeding both adapters; report any unavoidable platform differences.

When integrating with an existing repository, inspect its framework and Tailwind version only after the visual direction is approved. For Figma writes, load and follow the `figma-use` and `figma-generate-library` skills. If either skill or a compatible Figma write tool is unavailable, do not pretend to modify Figma. Complete the canonical tokens and provide a Figma-ready implementation plan that names the collections, variables, styles, components, bindings, and remaining manual steps.

## Workflow

### Phase 1 — Define the visual language

1. Run the guided brief in [creative-brief.md](references/creative-brief.md).
2. Explicitly confirm color hierarchy: required and avoided colors, and whether each preferred color should act as a foundation, primary action, strong accent, or subtle wash.
3. If a preferred color is named but not precisely locked, run [color-exploration.md](references/color-exploration.md). Show 3–5 anchor candidates in swatches and small UI contexts; record the preferred candidate or keep the candidates as deliberate differences between creative territories.
4. Summarize the brief as design principles and explicit avoidances, then ask the user to approve or correct it. When the task has an authorized writable deliverable folder, create `design-system-state.json` from `assets/decision-record-template.json`; otherwise keep the same fields in the conversation until artifact creation is approved.
5. Build three creative territories using [visual-directions.md](references/visual-directions.md): the most appropriate answer to the brief, a more ownable/distinctive answer, and a credible unexpected answer that challenges safe assumptions.
6. Render them side by side through the same product scenario. Include button, field, card, badge/status, and navigation or a small page slice.
7. Include a compact comparison, accessibility notes, and tradeoffs in plain language.
8. Ask the user to select one direction or deliberately combine named parts. Restate and record the final approved direction before generating tokens.

Typography belongs in this phase. Define font families, weights, H1–H5, body, and small text alongside colors, then validate them in UI examples rather than as isolated specimens.

### Phase 2 — Create canonical foundations

1. Read [canonical-tokens.md](references/canonical-tokens.md).
2. Copy `assets/token-template.json` into the target project or deliverable location.
3. Declare a scope profile before filling values. Default to **Lean v0**: one required theme, essential color roles, the approved type hierarchy, spacing, radius, border, elevation, layout, and minimum control sizes. Add dark mode, motion, or icon foundations only when the brief or requested deliverable requires them.
4. Fill primitives first, then semantic aliases. Add component tokens only after component exploration shows a stable need.
5. Preserve aliases. Do not replace semantic references with duplicated raw values.
6. Report the proposed token inventory by category before creating a large set. Remove speculative scales and roles.
7. Run:
   - `node scripts/validate_tokens.mjs <tokens.json>`
   - `node scripts/check_contrast.mjs <tokens.json>`
8. Resolve errors before generating adapters. Document warnings that are intentional and update the state record.

### Phase 3 — Generate platform adapters

- For Figma, follow [figma-output.md](references/figma-output.md).
- For Tailwind, follow [tailwind-output.md](references/tailwind-output.md).
- For CSS variables, run `node scripts/generate_css_variables.mjs <tokens.json> [output.css]`.
- For both platforms, compare generated names and values against the same canonical token paths.

### Phase 4 — Explore and formalize starter components

Follow [component-workflow.md](references/component-workflow.md):

1. Explore Button, Field, and Card in context.
2. Review visual character, interaction states, content fit, and accessibility.
3. Pause for approval.
4. Convert approved explorations into formal components with restrained variants and token bindings.
5. Assemble one representative screen to expose missing roles and dependency problems.

Treat Status as a semantic color pattern during v0. Formalize it as a component only when the representative flow needs repeated badges or messages.

### Phase 5 — Document, QA, and hand off

1. Run [qa-checklist.md](references/qa-checklist.md).
2. Correct canonical tokens first, then propagate changes to adapters and components.
3. Deliver a concise decision log, token inventory, adapter status, accessibility exceptions, and next recommended components.
4. Explain how future contributors should change the system: edit canonical tokens, regenerate or update adapters, then recheck dependent components.

## Definition of done for v0

- Approved visual brief and one selected direction.
- A decision-state record contains the approved brief, direction, scope profile, output path, and outstanding approvals.
- Canonical tokens with no broken aliases or duplicate paths.
- Color and typography foundations tested in representative UI.
- Spacing, radius, borders, elevation, and layout documented.
- Button, Field, and Card use semantic tokens and cover required states.
- One sample composition demonstrates the system.
- Contrast, focus visibility, minimum target sizes, naming, and hardcoded-value checks are complete.
- Requested Figma and/or Tailwind adapters match the canonical source.

## Resources

- `assets/token-template.json` — canonical starter schema.
- `assets/decision-record-template.json` — resumable approval and scope state.
- `scripts/validate_tokens.mjs` — validates structure, aliases, and naming.
- `scripts/check_contrast.mjs` — checks declared foreground/background pairs.
- `scripts/generate_css_variables.mjs` — emits CSS custom properties from canonical tokens.
- `references/color-exploration.md` — anchor-color calibration and coherent palette derivation.
- `references/` — phase-specific guidance; open only the files required by the selected output path.
