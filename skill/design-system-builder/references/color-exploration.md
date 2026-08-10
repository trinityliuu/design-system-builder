# Color exploration

Calibrate a user's named or approximate color before building a full system. “Red,” “black,” or “blue-green” expresses preference, not a production-ready anchor.

## Respect the input

- Treat an exact hex as locked only when the user says it is locked. Otherwise treat it as a starting point.
- Do not alter a locked brand value silently. If it cannot support a required accessible role, preserve it as the brand/display color and propose a related functional color for that role.
- When several colors are named, confirm which is foundation, primary action, accent, wash, or inspiration.

## Explore the anchor

Generate 3–5 perceptually distinct candidates using an available color exploration tool or a deterministic perceptual color workflow. Vary meaningful character rather than producing tiny hex differences:

- warm versus cool hue bias;
- earthy/muted versus clear/vivid chroma;
- lightness and visual authority;
- emotional character and cultural associations;
- compatibility with the intended neutral foundation;
- accessible foreground options.

Describe candidates with specific character labels, such as vermilion, crimson, brick, or signal red, rather than “Option A.” Show each as a swatch plus the same small UI examples: primary action, text or icon use where relevant, selected surface, and wash. Compute essential contrast; do not estimate ratios.

If choosing among anchor colors is itself the main strategic question, distribute the strongest candidates across the three creative territories instead of adding a separate approval gate.

## Derive the palette after selection

Prefer a perceptual color space such as OKLCH when the toolchain supports it.

- Preserve the selected anchor's recognizable hue character through the scale; allow small hue or chroma corrections when needed for visual consistency.
- Create tint and shade steps by controlling perceived lightness and chroma, not by overlaying opacity on white or black.
- Use enough steps for approved roles, not an automatic oversized scale.
- Choose the relationship strategy deliberately: tonal/monochromatic for restraint, analogous for cohesion, or complementary/split-complementary for stronger energy.
- Derive wash colors as real surface colors that remain stable across backgrounds, not translucent approximations.
- Tune neutrals toward a compatible temperature without visibly tinting every neutral.
- Build black as an ink family when appropriate: true neutral, warm charcoal, cool ink, or chromatic near-black.

## Validate the system

- Test text, icon, border, primary action, hover/active, selected surface, and wash roles.
- Check contrast using the final opaque colors and intended foregrounds.
- Ensure brand colors remain distinguishable from success, warning, and danger.
- When the brand anchor is red, keep error distinct through hue, lightness, supporting iconography, wording, or a combination of these.
- Review the full scale together. Remove steps that look muddy, neon, abruptly shifted, or redundant.

Record the candidates, selected anchor, relationship strategy, necessary accessibility adjustments, and rejected alternatives in the decision state.
