# Project Rules & Architectural Guidelines: Adarsh Chandran Portfolio

## Commands
- **Install**: `npm install`
- **Development Server**: `npm run dev`
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Preview**: `npm run preview`

## Core Architectural Rules
1. **Content Centralization**:
   - **All content lives in `src/data/`** (`profile.js`, `projects.js`, `skills.js`, `visualWork.js`).
   - Never hardcode project descriptions, bio text, credentials, or lists directly inside JSX components.
2. **Theme Tokens Only**:
   - **Use theme tokens only**. No hardcoded hex values (`#F7F7F7`, `#111111`, etc.) in components.
   - All colors (`canvas`, `ink`, `muted`, `accent`, `surface`, `pill`, `border-dark`, `border-light`), typography families, and spacing presets must reference Tailwind classes defined in `tailwind.config.js`.
3. **No Backend / Database**:
   - Pure static Single Page Application (SPA).
   - Contact form dispatches directly to Formspree using `VITE_FORMSPREE_ID`.
   - In development mode (`import.meta.env.DEV`), mock submission is allowed.
   - In production mode, if `VITE_FORMSPREE_ID` is missing, show the error state with mailto fallback—**never fake success**.
4. **Keep Components Small**:
   - Break UI into modular, single-responsibility components under `src/components/`.
   - Prefer composing smaller subcomponents (e.g. `BentoMetrics`, `Tag`, `Button`, `BoundingBox`) over giant monolithic page files.
5. **Faithful Data & Privacy**:
   - Projects, skills, experience, and education must match the user's brief faithfully.
   - No inflated titles or fabricated numbers/metrics.
   - Metrics, challenges, architecture, timeline, and date are optional; render sections **only** when data exists.
   - Hide live demo and GitHub buttons when URLs are `null`; never display `TODO` labels in the production build.
   - **STRICT PRIVACY**: Do NOT include date of birth or CGPA anywhere.
6. **Accessibility & Responsive Standards**:
   - Semantic HTML tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
   - Respect `prefers-reduced-motion`.
   - Responsive breakpoints: 360px (mobile), 768px (tablet), 1280px+ (desktop).
   - Focus rings in electric cobalt blue token (`focus-visible:ring-2 focus-visible:ring-accent`).
7. **Pinned Scroll & Sticky Standards**:
   - In pinned / sticky scroll-linked sections (e.g. `AboutPinnedHero`), ancestors must never declare `overflow: hidden` or `overflow: auto` (which breaks sticky positioning). Horizontal overflow clipping must strictly use `overflow-x: clip` on the frame itself.
   - All scrolling rows are purely decorative (`aria-hidden="true"`). The page maintains exactly one visible `<h1>` (`profile.aboutHeading`, default "About me").
   - Scroll-linked transforms animate strictly on the GPU compositor via `will-change: transform`. Under `prefers-reduced-motion: reduce`, all pinning and scroll motion collapse to a clean static layout.
