# Design System Builder

Give your idea an intentional visual identity before you start assembling the interface.

Design System Builder is a free, open-source agent skill for people building apps, websites, landing pages, dashboards, and digital products. Bring an idea and your visual preferences; the skill helps you turn them into a distinctive, accessible design foundation you can use in Figma, Tailwind, or both.

No generic template. No borrowed brand look. No need to arrive with a finished palette or typography system.

## Who it is for

Use Design System Builder when you:

- Have an app or page idea but do not yet know how it should look.
- Want your product to feel intentional instead of assembled from a generic UI kit.
- Can describe a mood, audience, reference, or color preference more easily than a token system.
- Need a visual foundation that can grow beyond the first screen.
- Want design decisions to stay consistent between Figma and code.

You can start with thoughts like “calm but not clinical,” “editorial and expressive,” or “playful without feeling childish.” The skill turns that subjective direction into concrete design choices.

## How it works

1. **Describe the idea** — Define the product, audience, mood, references, preferences, and visual boundaries.
2. **Compare directions** — Review multiple visual directions built around the same product scenario.
3. **Choose intentionally** — Select one direction or combine specific elements before the system is formalized.
4. **Build the foundation** — Create canonical color, typography, spacing, radius, border, elevation, and layout tokens.
5. **Apply it** — Carry the system into Figma, Tailwind, or both, starting with Button, Field, Card, and a representative composition.
6. **Keep building** — Extend the approved foundation into additional pages and components without losing its visual character.

The skill pauses for approval at the important moments. It does not generate a large token set or formal component library before you choose the visual direction.

## What you get

- Clear design principles and explicit visual avoidances
- Multiple meaningfully different visual directions
- An accessible color and typography foundation
- Canonical, tool-independent design tokens
- Figma variables, styles, and starter components when compatible Figma tools are available
- Tailwind theme mapping and starter components
- Button, Field, Card, and one representative product composition
- Validation for token structure, aliases, naming, and color contrast
- A foundation that can continue growing with the product

## Install

Ask the Codex skill installer to install the skill from this repository:

```text
Use $skill-installer to install the design-system-builder skill from
https://github.com/trinityliuu/design-system-builder/tree/main/skill/design-system-builder
```

You can also copy `skill/design-system-builder` into a supported local skills directory.

## Try it

Start with an idea, not a design specification:

```text
Use $design-system-builder to create an intentional visual foundation for a personal finance app for young adults managing their first budget.
```

```text
Use $design-system-builder to explore a distinctive design direction for a landing page that helps independent chefs sell private dining experiences.
```

```text
Use $design-system-builder to reskin this Tailwind product so it feels calm, premium, and human. Help me choose a visual direction before changing code.
```

If you only need the foundation:

```text
Use $design-system-builder to produce canonical design tokens only. Do not modify code or Figma.
```

## Output paths

Choose one implementation path during the workflow:

1. Canonical JSON tokens and human-readable documentation
2. Canonical tokens plus Figma variables, styles, and starter components
3. Canonical tokens plus Tailwind theme mapping and starter components
4. One canonical source feeding both Figma and Tailwind

Direct Figma writing requires compatible Figma tools and the supporting `figma-use` and `figma-generate-library` skills. When those tools are unavailable, the skill still creates the canonical foundation and a clear Figma implementation plan.

## Requirements

- ChatGPT or Codex with agent skill support
- Node.js 20 or newer to run the bundled token utilities
- Optional Figma integration for direct Figma output

The runtime utilities use only Node.js built-in modules. There are no package dependencies.

## Validate

From the repository root, run:

```sh
npm test
```

This validates the skill package, checks the starter token template and contrast pairs, and confirms CSS variable generation.

## Repository structure

```text
skill/design-system-builder/
├── SKILL.md
├── agents/openai.yaml
├── assets/
├── references/
└── scripts/
```

Public documentation and project governance live at the repository root so the installable skill stays focused.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request. For security concerns, follow [SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).
