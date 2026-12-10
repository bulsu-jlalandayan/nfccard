# Midnight / Electric Blue / Sunset Orange Redesign Plan

## Goal

Restyle the complete Jhanna Alliyah Buenaventura portfolio around a midnight-black, electric-blue, and sunset-orange palette. Apply the theme consistently to page surfaces, typography, controls, navigation, loading states, and every interactive visual effect while keeping the existing portfolio content, mobile-first layout, and call/text/social actions intact.

## Palette and visual balance

Use the requested **60 / 30 / 10** split as an approximate share of the major visible surfaces and accents, not a literal pixel count:

| Share | Role | Starting token |
| --- | --- | --- |
| 60% | Midnight black: page shell, section bases, header/footer, navigation, dark effect canvases | `#080B12` |
| 30% | Electric blue: secondary surfaces, selected/interactive states, primary effect color | `#2F81F7` |
| 10% | Sunset orange: focal accents, small highlights, sparks, and selected CTA details | `#FF7A45` |

Use supporting neutrals only where needed for readability: near-white text (`#F3F6FC`), muted text (`#AAB4C5`), and restrained translucent borders. These are supporting UI neutrals, not additional theme colors. Check contrast and adjust token shades before applying them broadly.

## Project inventory and intended scope

| File or area | What the implementation must cover |
| --- | --- |
| `src/App.jsx` | Shared content, loader, header/brand, hero, biography, work carousel, contact actions, footer, and all explicit colors passed to effects. |
| `src/styles.css` | Global tokens and every section, responsive rule, hover/focus state, overlay, background, border, shadow, and navigation style. Consolidate the duplicate `:root` theme declarations so there is one source of truth. |
| `src/components/Ballpit.jsx` | Contact-section particle colors and contrast against the new dark surface. |
| `src/components/CrystalizedBall.jsx`, `src/components/CrystalizedBall.css` | Header crystal, all built-in color presets, derived rim/spark/haze palette, and any component styling. |
| `src/components/FlexCarousel.jsx`, `src/components/FlexCarousel.css` | Carousel controls, placeholders, shader surroundings, captions, selection indicators, and focus states. Preserve the natural colors in the project photographs. |
| `src/components/FoldText.jsx`, `src/components/FoldText.css` | Name animation and inherited text/accent colors. Keep its current typography and motion behavior. |
| `src/components/GlowCursor.jsx`, `src/components/GlowCursor.css` | Pointer-fluid color, secondary color, bloom, blending, and canvas placement. |
| `src/components/SplashCursor.jsx`, `src/components/SplashCursor.css` | Portrait-area fluid colors, trail, glow, and canvas behavior. |
| `src/components/StarBorder.jsx`, `src/components/StarBorder.css` | Loader border, trail, glow, text, and theme presets. |
| `src/components/SwipeRow.jsx`, `src/components/SwipeRow.css` | Contact row, revealed Call/Text actions, focus state, drawer, and commit color. Keep full-swipe calling disabled. |
| `index.html` | Browser theme-color metadata, title/description review, and font loading. |
| `public/favicon.svg` | Replace the existing brown/pink mark with the new palette and check it at small sizes. |
| `images/profile.jpg`, `images/flower1.jpg`, `images/flower2.jpg`, `images/flower3.jpg` | Keep the photographs themselves unchanged; adjust frames, overlays, and surrounding UI rather than tinting portfolio work. |
| `src/main.jsx` | Confirm the root mount and global stylesheet import remain unchanged. |
| `README.md` | Document the theme tokens and where to update colors/content after the redesign. |
| `package.json`, `package-lock.json`, `components.json`, `jsconfig.json`, `jsrepo.config.ts` | Review for impact; no changes or new dependencies are expected for a color-only redesign. |
| `dist/` | Regenerate with the production build only; never hand-edit generated output. |

Before removing styles, verify whether old mock-work selectors and earlier duplicate rules in `src/styles.css` are still used. Remove obsolete rules only after confirming they have no callers; do not let their old colors leak into active UI.

## Implementation phases

### 1. Establish a baseline

- Capture the current page at narrow mobile, standard mobile, and desktop-sized viewports.
- Record current section order, loader behavior, navigation, carousel controls, and contact links.
- Inventory all hard-coded color values in CSS, JSX props, shader palettes, built-in presets, and SVGs; classify each as active, derived, image content, or obsolete.
- Keep current fonts, copy, photographs, animation behavior, and contact destinations unless a contrast or layout issue requires a directly related adjustment.

### 2. Create one semantic theme

- Replace the competing root color declarations in `src/styles.css` with one token set for page/background, surface, elevated surface, primary text, muted text, border, electric-blue accent, and sunset-orange accent.
- Apply midnight to the majority of large surfaces, electric blue to the secondary visual layer, and sunset orange sparingly to important moments.
- Define readable text and translucent border variants from the three theme colors; do not use low-contrast orange for paragraph text.
- Remove active references to the old green, pink, burgundy, purple, and cream theme after each component has been migrated.

### 3. Restyle the page from shell to footer

- **Global shell:** body, portfolio frame, page background, section dividers, shadows, and browser theme color.
- **Header and brand:** header surface, brand initials/period, crystal behind the initials, social links, and hover/focus treatments.
- **Loader:** dark base, title/caption, StarBorder trail and glow, reveal transition, and reduced-motion behavior.
- **Hero:** eyebrow and dot, animated name accents, role/copy, portrait frame/caption, Explore link, and cursor effects.
- **About:** heading accent, copy, discipline chips, dividers, and decorative mark.
- **Work:** carousel frame/background, photo captions, metadata, count, arrows, dots, selected state, hover, and keyboard focus.
- **Contact:** dark section background, readable copy, decorative particles, full-width swipe CTA, revealed actions, and the paired social links.
- **Footer and bottom navigation:** surfaces, active state, icons, separators, safe-area spacing, and focus/hover feedback.
- Check the existing small-screen and `min-width: 600px` rules; preserve the centered phone-shaped desktop frame and mobile full-width layout.

### 4. Recolor every effect and component preset

- **Ballpit:** use electric-blue particles as the dominant color with a restrained number of sunset-orange particles; keep the effect visible but subordinate to contact copy.
- **CrystalizedBall:** make the active header preset blue-led on a midnight base, use orange only for occasional sparks/highlights, and review every built-in preset so future preset changes cannot restore the old palette.
- **FlexCarousel:** theme the carousel chrome and shader placeholder/ambient colors; do not recolor the actual flower photos or distort their displayed color.
- **FoldText:** inherit the semantic text/accent tokens so the animated name keeps contrast through every fold state.
- **GlowCursor:** use electric blue for the primary fluid and a lower-intensity orange secondary accent; tune bloom and blend so the cursor does not turn the page orange.
- **SplashCursor:** use a blue-dominant palette with limited orange accents; preserve the portrait and ensure cursor trails do not obscure the subject.
- **StarBorder:** update all theme presets and the loader's explicit colors; use blue for the trail with orange reserved for small highlights.
- **SwipeRow:** update row, drawer, and call-action colors to the new tokens while keeping both Call and Text legible and the call gesture behavior unchanged.
- Review component CSS files even when they contain no literal palette colors, to ensure focus, hover, and reduced-motion states match the new theme.

### 5. Accessibility and performance pass

- Verify text contrast (target WCAG AA: 4.5:1 for normal text and 3:1 for large text and meaningful controls).
- Keep visible keyboard focus; ensure active, selected, and disabled states are not communicated by color alone.
- Confirm touch targets, swipe affordance, carousel keyboard controls, and social/contact links remain usable.
- Honor `prefers-reduced-motion`; keep the loader, cursor, particle, crystal, and carousel effects non-blocking and avoid raising their existing performance budgets.
- Test that the dark effect canvases and overlays do not reduce text legibility or interfere with pointer/touch interaction.

### 6. Validate and document

- Run `npm run build` and `git diff --check`.
- Inspect the page in a browser at widths of 320px, 360-430px, and at least 600px; check for horizontal overflow, clipped controls, and awkward line wraps.
- Verify loader-to-page transition, all sections, carousel navigation, swipe-to-reveal Call/Text, social links, hover/focus states, and the favicon/browser theme color.
- Check every active CSS/JSX/shader/SVG color against the palette inventory; leave no unintended old-theme colors in active UI. Natural colors inside photography are intentionally preserved.
- Update `README.md` with the final token names and practical guidance for changing effect colors.

## Definition of done

- The complete active portfolio uses the midnight / electric blue / sunset orange theme, including all effects and interactive states.
- The main visual balance is approximately 60% midnight, 30% electric blue, and 10% sunset orange, with neutral text used only for legibility.
- No section, loader, nav item, CTA, effect, preset, or favicon remains accidentally styled in the former palette.
- Existing content, photo colors, mobile/desktop layout, and call/text/social behavior remain intact.
- Production build and responsive/accessibility checks pass, and the README reflects the final theme system.
