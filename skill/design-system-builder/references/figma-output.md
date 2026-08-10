# Figma output

Load and follow the `figma-use` and `figma-generate-library` skills before writing to Figma.

If either supporting skill or a compatible Figma write tool is unavailable, do not claim that Figma was changed. Finish the canonical token specification, then provide a Figma-ready implementation plan covering collections, modes, variables, aliases, styles, components, bindings, and remaining manual steps. Treat direct Figma output as blocked while allowing the tool-independent deliverables to complete.

## Build order

1. Confirm the destination file and workspace before creating anything. If creating a new file and multiple workspaces exist, ask once before creation.
2. Inspect the target file and preserve user-owned work.
3. Inspect available libraries only when reuse is requested or likely to materially reduce work; do not let library discovery delay a from-scratch system.
4. Create primitive variable collections by category.
5. Create semantic variables that alias primitives; add light/dark modes only when required.
6. Apply useful scopes and code syntax so colors are discoverable in fill, stroke, and text contexts where appropriate.
7. Create text and effect styles from canonical roles.
8. Create foundation documentation with swatches, names, values, usage, and accessibility notes.
9. Create visual exploration frames before formal component sets.
10. After approval, build components and variants, bind variables, and document anatomy and usage.
11. Assemble a representative page and visually verify it.

For a new file, keep the Phase 0 report concise: destination, canonical source, intended collections/styles/components, platform differences, and unresolved blockers. Do not turn ordinary setup into a long checklist.

## Component discipline

- Prefer properties such as Type, State, Size, Icon, and Label only when users need them.
- Keep variant combinations manageable; use nested instances and instance swaps for icons.
- Use text properties for editable labels.
- Use Auto Layout and minimum target sizes.
- Avoid detached duplicates and raw values when a canonical token exists.
- After updating a dependency such as navigation or icons, revisit Page Shell and other consumers.

Report any Figma limitation that prevents a perfect mapping instead of silently diverging from canonical tokens.
