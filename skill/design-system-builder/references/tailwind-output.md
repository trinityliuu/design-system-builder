# Tailwind output

Inspect `package.json`, installed packages, CSS entry files, and existing configuration before choosing an adapter. Preserve the project's conventions.

## Version routing

- For Tailwind CSS v4 projects, prefer the CSS-first theme-variable workflow and map canonical CSS custom properties into the project's theme namespace.
- For Tailwind CSS v3 projects, extend the JavaScript/TypeScript configuration and point theme values to canonical CSS custom properties where practical.
- If Tailwind is absent, ask whether to produce framework-neutral CSS variables or add Tailwind; installation expands scope and requires approval.

## Output principles

- Generate stable CSS custom properties from canonical paths.
- Keep semantic roles easy to use in application code; do not force component authors to choose primitive scale values.
- Preserve existing class naming and component architecture.
- Build only Button, Field, Card, and one representative composition for v0 unless more is requested.
- Include all required states, keyboard behavior, visible focus treatment, disabled semantics, and minimum targets.
- Prefer CSS variables for theming and future brand changes.

After generation, run the repository's formatter, type checks, tests, and local visual preview when available. Compare the preview with the approved direction and report gaps.
