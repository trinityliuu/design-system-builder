# Creative brief

Gather enough preference information to generate distinct directions without turning discovery into a questionnaire marathon.

## Ask in three groups

### 1. Product and audience

- What is being built, for whom, and on which platforms?
- What should users feel while using it?
- Name two or three products, brands, spaces, or cultural references that capture the desired feeling.

### 2. Visual preference

- Choose three to five personality words: friendly, professional, serious, playful, calm, bold, premium, technical, editorial, approachable, minimal, energetic.
- Name favorite, required, and avoided colors. For each preferred color, ask whether it should be the quiet foundation, the main action color, a strong accent, or a subtle wash. If the user names several colors, confirm their hierarchy rather than assigning it silently.
- Ask whether any provided hex value is locked, approximate, or merely inspirational. Preserve locked colors; explore approximate or named colors before selecting an anchor.
- Ask what the preferred color should feel like in context: warm or cool, earthy or electric, soft or assertive, familiar or unusual. Translate “red” or “black” into character rather than treating the color name as sufficient.
- Choose warm/cool, muted/vivid, soft/crisp contrast, compact/comfortable/spacious density, and sharp/soft/playful shapes.

### 3. Constraints

- Required fonts, brand assets, licensing constraints, accessibility target, supported languages, and light/dark mode needs.
- Output target: token spec, Figma, Tailwind, or both.

If the user is unsure, propose defaults and make them editable. Do not ask them to understand token architecture.

Do not omit the color-role question merely because the user already named a palette family. “I like blue-green” does not reveal whether a later favorite such as red should be primary, accent, status-only, or excluded.

When the user provides only named colors, do not jump directly to one hex value. Follow [color-exploration.md](color-exploration.md) after the brief questions.

## Summarize before designing

Return:

- a one-sentence design intent;
- three to five design principles;
- explicit avoidances;
- known constraints and assumptions;
- preferred color hierarchy and intensity;
- locked colors, approximate preferences, selected anchor candidates, and unresolved color choices;
- the selected output path.

Ask for approval before generating directions.

When artifact creation is authorized, write the approved summary and unresolved choices into `design-system-state.json` and update it after every later gate. Before that, retain the same fields in the conversation without creating files.
