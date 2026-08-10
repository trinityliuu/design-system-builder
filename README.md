# Design System Builder

Build a unique design system from your preferences—no generic templates. Create, customize, and share it for free.

Design System Builder is an open-source agent skill that turns subjective visual preferences into an accessible, reusable visual foundation. It guides ChatGPT and Codex through a creative brief, three visual directions, canonical design tokens, platform adapters, and a focused starter component set.

## What it does

- Translates a product mood and visual preferences into concrete design principles.
- Presents three meaningfully different visual directions before formalizing a system.
- Creates canonical, tool-independent design tokens as the source of truth.
- Produces token specifications, Tailwind output, Figma output, or both.
- Starts with Button, Field, Card, and one representative product composition.
- Checks token aliases, naming, color contrast, and platform consistency.

## Install

Ask the Codex skill installer to install the skill from this repository:

```text
Use $skill-installer to install the design-system-builder skill from
https://github.com/trinityliuu/design-system-builder/tree/main/skill/design-system-builder
```

You can also copy `skill/design-system-builder` into a supported local skills directory.

## Use

Invoke the skill explicitly:

```text
Use $design-system-builder to create a foundational design system for a calm healthcare scheduling product.
```

```text
Use $design-system-builder to reskin this Tailwind application. Help me choose a visual direction before changing code.
```

```text
Use $design-system-builder to produce canonical design tokens only. Do not modify code or Figma.
```

The skill pauses for approval after the brief, after the visual directions, and before exploratory components become formal components.

## Outputs

Choose one implementation path during the workflow:

1. Canonical JSON tokens and human-readable documentation
2. Canonical tokens plus Figma variables, styles, and starter components
3. Canonical tokens plus Tailwind theme mapping and starter components
4. One canonical source feeding both Figma and Tailwind

Direct Figma writing requires compatible Figma tools and the supporting `figma-use` and `figma-generate-library` skills. Without them, Design System Builder still produces canonical tokens and a Figma-ready implementation plan.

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

This validates the skill package, checks the starter token file and contrast pairs, and confirms CSS variable generation.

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
