---
name: Grid Poster Minimalist
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#004fda'
  on-secondary: '#ffffff'
  secondary-container: '#2b69fd'
  on-secondary-container: '#fefbff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1c1c'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#dbe1ff'
  secondary-fixed-dim: '#b5c4ff'
  on-secondary-fixed: '#00174d'
  on-secondary-fixed-variant: '#003cac'
  tertiary-fixed: '#e4e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-hero:
    fontFamily: Space Grotesk
    fontSize: 88px
    fontWeight: '700'
    lineHeight: 92px
    letterSpacing: -0.04em
  display-hero-mobile:
    fontFamily: Space Grotesk
    fontSize: 44px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.03em
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.06em
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.12em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

This design system draws direct inspiration from modern graphic design exhibition posters, technical wireframe aesthetics, and high-impact editorial layouts. It balances mathematical precision with raw creative confidence. The experience communicates authority, craft, and intellectual rigor without cold detachment.

The visual style blends:
- **International Typographic Style / Swiss Poster:** Rigorous underlying structural grid, bold asymmetric hierarchy, stark contrast, and deliberate negative space.
- **Graphic Design Tool Metaphors:** Transform bounding boxes with corner anchor handles, wireframe vector orbs, coordinate-style typography, and precision crosshairs.
- **Controlled Neo-Minimalism:** High tactile clarity, stark black-and-white tonal backbone, and an unmistakable electric cobalt blue accent for functional interaction.

Target audiences include design directors, founders, design engineers, and creative agencies looking for bespoke execution that completely avoids generic modern SaaS homogenization.

## Colors

The palette is strictly calibrated for high visual contrast on a light canvas. Dark mode is intentionally omitted to preserve the graphic poster and physical paper identity.

### Palette Architecture
- **Primary (`#111111`):** Deep near-black. Applied to major typographic displays, primary solid CTA buttons, high-contrast borders, and bounding box lines.
- **Secondary (`#2F6BFF`):** Electric Cobalt Blue. Reserved exclusively for interactive elements, focus states, active tab chips, hover highlights, and dynamic link underlines.
- **Tertiary (`#6B6B6B`):** Neutral Mid Gray. Used for body supporting text, metadata timestamps, caption labels, and subtle inline iconography.
- **Neutral Canvas (`#F7F7F7`):** Off-white base canvas. Layered with a 48px square CSS grid pattern using 1px stroke lines in `#E5E5E5`.
- **Surface Pure White (`#FFFFFF`):** High-clarity foreground containers, modal planes, and card surfaces that sit atop the gridded canvas.
- **Muted Border & Pill Fill (`#E5E5E5` / `#C9C9C9`):** Neutral gray tones used for card structural boundaries, pill badge backgrounds, and secondary tag containers.

## Typography

The type system creates an intentional tension between technical brutalism and ergonomic readability.

- **Space Grotesk:** Drives all headline scales, navigation tags, stat numbers, and graphic badges. Applied with ultra-tight letter spacing at display scales (`-0.04em`) to recreate the high-impact graphic weight of print poster headlines.
- **Inter:** Grounds the interface for paragraph copy, case study prose, inputs, and multi-line descriptions. Maintains high legibility and neutral cadence against expressive geometric headings.
- **Vertical & Rotated Text Rules:** Metadata strings (e.g., copyright, year, coordinate codes) can be rotated 90 degrees counter-clockwise along outer margins on desktop screens, set in `label-caps` with high uppercase tracking.

## Layout & Spacing

### The Metric Canvas Grid
The background canvas features a repeating geometric pattern: 48px × 48px square cells rendered with 1px stroke lines in `#E5E5E5`. Major layout boundaries, card placements, and decorative markers align to this 48px spatial rhythm whenever possible.

### Responsive Grids & Layout Flow
- **Desktop (1280px+):** 12-column layout with 24px gutters and minimum 32px safe margins. Hero sections use asymmetric arrangements with ample whitespace and floating graphic annotations.
- **Tablet (768px - 1279px):** 8-column layout with 20px gutters and 24px margins. Two-column card decks collapse into staggered vertical stacks.
- **Mobile (< 768px):** 4-column layout with 16px gutters and 16px margins. Overlapping decorative marks tuck into inline vertical stacks. Vertical rotated text collapses into standard horizontal metadata rows.

## Elevation & Depth

This design system rejects deep blur drop shadows and diffuse skeuomorphic gradients in favor of **structural graphic plane depth**.

### Depth Techniques
1. **The Canvas Base:** `#F7F7F7` patterned surface forms the foundation layer.
2. **Elevated Card Plane:** Pure white (`#FFFFFF`) containers isolated by crisp 1px borders in `#E5E5E5` (default) or `#111111` (featured).
3. **Hover Response:** Cards and interactive modules react to hover with an offset translate (`transform: translateY(-4px)`) coupled with a razor-thin, crisp architectural shadow: `0 8px 0px 0px #111111`, or a soft micro-lift `0 12px 24px -6px rgba(17, 17, 17, 0.08)`.
4. **Graphic Transform Brackets:** Important hero titles and featured media blocks are framed by a simulated graphic software bounding box: a 1px `#111111` border with filled 6px × 6px black square handles at the corners, creating focal hierarchy through drafting metaphors rather than physical elevation.

## Shapes

The shape system pairs generous pill radiuses on interactive badges with disciplined rectangular curves on content containers.

- **Containers & Cards:** Calibrated to `1rem` (16px) radius, preventing corners from feeling sharp while maintaining architectural stability.
- **Buttons, Tags & Badges:** Full pill-shaped (`9999px`) rounded geometry. This stark contrast between rounded pill tags and 16px rectangular cards produces the signature poster-print aesthetic.
- **Vector Glyphs & Accents:** Geometric 4-point sparkle star vectors, wireframe globe spheres, and square bounding handles (`0px` radius) provide precise graphic punctuation.

## Components

### Buttons
- **Primary CTA:** Pill-shaped (`rounded-full`), solid near-black background (`#111111`), text in crisp white (`#FFFFFF`), `font-weight: 600`, tracking `0.02em`. Hover state: background shifts to electric cobalt blue (`#2F6BFF`) with micro-scale transform `scale(1.02)`.
- **Secondary / Action Pill:** Pill-shaped, light neutral background (`#C9C9C9` or `#F0F0F0`), distinct `1.5px solid #111111` outline, text in `#111111`. Hover state: outline and text transition to `#2F6BFF`.
- **Ghost / Text Link:** Space Grotesk font with a permanent 1.5px underline offset by 4px in electric cobalt `#2F6BFF`.

### Cards & Case Study Tiles
- Pure `#FFFFFF` fill, 16px corner radius, framed by a crisp 1px `#E5E5E5` outline (featured items use `1px solid #111111`).
- Padding: 24px mobile, 32px desktop.
- Hover transition: shifts up by 4px with a subtle `rgba(17, 17, 17, 0.08)` shadow and border color transitioning to `#111111`.

### Tags & Chips
- Pill-shaped badges (`rounded-full`) with 6px vertical and 14px horizontal padding.
- Light gray fill `#C9C9C9` or `#EAEAEA` with `1px solid #111111` border.
- Active or Selected State: Electric cobalt blue fill (`#2F6BFF`), crisp white text (`#FFFFFF`), border transparent.

### Inputs & Form Fields
- Surface `#FFFFFF` with 1.5px solid `#111111` border, 8px corner radius.
- Typography: Inter 15px.
- Focus State: Outline highlighted with 2px solid `#2F6BFF` and an offset micro-ring.
- Label: Uppercase Space Grotesk `label-caps` in `#111111`, placed directly above the field.

### Selection Handles & Decorative Elements
- **Bounding Box Headline Frame:** An absolute container surrounding focal hero typography with a 1px `#111111` perimeter line and four 6px × 6px solid black square anchor points positioned at the top-left, top-right, bottom-left, and bottom-right corners.
- **Graphic Accent Marks:** 4-point sparkle star icons (`18px` to `24px`) placed near headings to draw focus; thin line-weight wireframe globes (`32px` to `48px`) positioned as decorative section glyphs.