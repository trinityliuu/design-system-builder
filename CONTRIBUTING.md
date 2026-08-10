# Contributing

Thank you for helping improve Design System Builder.

## Before opening a change

1. Keep the skill focused on turning visual preferences into a foundational design system.
2. Preserve the approval gates before tokens and formal components are created.
3. Put essential workflow instructions in `SKILL.md` and detailed guidance in `references/`.
4. Avoid project-specific palettes, fonts, assets, client information, and hardcoded examples that could leak between users.
5. Keep scripts deterministic and dependency-free when practical.

## Propose a change

1. Fork the repository and create a focused branch.
2. Update the skill and any directly affected references or tests.
3. Run `npm test` with Node.js 20 or newer.
4. Test at least one realistic prompt that exercises the changed behavior.
5. Open a pull request describing the user problem, the change, and how you tested it.

By contributing, you agree that your contribution is licensed under the repository's MIT License.
