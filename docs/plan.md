# Implementation Plan: Adarsh Chandran Portfolio

## 1. Project Directory & File Creation Plan

```text
portfolio/
├── .env.example                     # Sample environment variable template (VITE_FORMSPREE_ID)
├── .gitignore                       # Git ignore for node_modules, dist, .env, etc.
├── vercel.json                      # Vercel SPA routing rewrite configuration
├── package.json                     # Dependencies, scripts (dev, build, lint, preview)
├── vite.config.js                   # Vite configuration
├── tailwind.config.js               # Theme tokens matching Stitch reference exactly
├── postcss.config.js                # PostCSS configuration
├── index.html                       # Base HTML shell with Google Fonts & default SEO Open Graph meta tags
├── public/
│   ├── favicon.svg                  # High-contrast geometric favicon
│   ├── resume.pdf                   # Placeholder downloadable resume
│   └── og-image.png                 # Default social share preview image
├── docs/
│   ├── intent.md                    # Project intent & objectives
│   ├── spec.md                      # Technical specifications (updated with user requirements)
│   └── plan.md                      # Implementation plan & phase verification
├── src/
│   ├── main.jsx                     # Application entry point with BrowserRouter & HelmetProvider
│   ├── App.jsx                      # Route layout wrapper & scroll restoration
│   ├── index.css                    # Base Tailwind directives, grid background utility
│   ├── data/
│   │   ├── profile.js               # Personal info, contact details, coordinates, bio
│   │   ├── projects.js              # Faithful project data (optional fields: metrics, challenges, etc.)
│   │   ├── skills.js                # Strict taxonomy matching brief (no Docker/Linux)
│   │   └── visualWork.js            # Visual/poster work cards metadata
│   ├── utils/
│   │   ├── projects.js              # Project query and sorting helpers (getFeaturedProjects, etc.)
│   │   └── lanyardPhysics.js        # Pure rubber-band, clamping, and angle calculations for LanyardBadge
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx           # Global header with mobile slide-out menu
│   │   │   ├── Footer.jsx           # High-impact CTA banner and footer links
│   │   │   ├── PageTransition.jsx   # Framer motion fade & slide wrapper
│   │   │   └── ScrollToTop.jsx      # Scroll position reset on route change
│   │   ├── common/
│   │   │   ├── Button.jsx           # Reusable button with primary/secondary/ghost variants
│   │   │   ├── Tag.jsx              # Pill tags with borders & active states
│   │   │   ├── SectionHeading.jsx   # Kicker + title + description header
│   │   │   └── BoundingBox.jsx      # Drafting handles corner decoration
│   │   ├── seo/
│   │   │   └── SEO.jsx              # Route-level title & meta description via react-helmet-async
│   │   ├── home/
│   │   │   ├── Hero.jsx             # Hero section with headline and CTAs
│   │   │   ├── SkillsStrip.jsx      # Static skills strip (no looping animation)
│   │   │   ├── FeaturedProjects.jsx # 4 project cards showcase
│   │   │   ├── ProjectCard.jsx      # Individual project card with conditional links & mockups
│   │   │   ├── AboutTeaser.jsx      # Philosophy quote & Technopark internship highlight (no fabricated metrics)
│   │   │   ├── DesignGallery.jsx    # Visual poster work grid
│   │   │   └── ContactCTA.jsx       # Immediate hiring banner with direct mailto & contact button
│   │   ├── effects/
│   │   │   ├── HeroGridField.jsx    # Reactive canvas grid field (idle-loaded)
│   │   │   └── LanyardBadge.jsx     # Interactive hanging ID badge with Framer Motion spring physics (idle-loaded)
│   │   ├── project/
│   │   │   ├── ProjectMetrics.jsx       # Measured impact statistics (conditional)
│   │   │   ├── ProjectProblem.jsx       # Challenge breakdown & pain points (conditional)
│   │   │   ├── ProjectArchitecture.jsx  # System components & engine decomposition (conditional)
│   │   │   ├── ProjectScreens.jsx       # Screenshot gallery with fallback placeholder tiles
│   │   │   ├── ProjectChallenges.jsx    # Deep engineering trade-offs & solutions (conditional)
│   │   │   ├── ProjectOutcome.jsx       # Key takeaways & outcomes (conditional)
│   │   │   └── ProjectNav.jsx           # Previous & next case study navigation footer
│   │   ├── about/
│   │   │   ├── ExperienceCard.jsx   # Faith Infotech Academy internship details
│   │   │   ├── EducationCard.jsx    # Bachelor of CS details (strictly no DOB/CGPA)
│   │   │   └── SkillsGrid.jsx       # Category-filtered skill tags
│   │   └── contact/
│   │       ├── ContactForm.jsx      # Formspree form with honeypot, validation, dev mock vs prod error
│   │       └── ChannelCard.jsx      # Accessible copy email (visible focus ring & aria-live "Copied" message), GitHub, LinkedIn, location
│   └── pages/
│       ├── HomePage.jsx             # Route: `/`
│       ├── ProjectsPage.jsx         # Route: `/projects`
│       ├── ProjectDetailPage.jsx    # Route: `/projects/:slug`
│       ├── AboutPage.jsx            # Route: `/about`
│       ├── ContactPage.jsx          # Route: `/contact`
│       └── NotFoundPage.jsx         # Route: `*`
```

---

## 2. Order of Work & Phases

### Step 3: Project Rules File
Create `GEMINI.md` / `CLAUDE.md` with:
- Build and lint commands (`npm run build`, `npm run lint`).
- "all content lives in src/data/".
- "use theme tokens only" (zero hardcoded hex values in components).
- "no backend" (static SPA, Formspree for forms).
- "keep components small".
- Strict privacy rules (no DOB, no CGPA).
- Conditional rendering rules (never show TODO labels; hide buttons when URL is null).

### Phase 1: Setup & Design System Foundation (COMPLETED)
1. Initialize Vite project with React template.
2. Install dependencies: `react`, `react-dom`, `react-router-dom`, `framer-motion`, `react-helmet-async`, `clsx`, `tailwind-merge`.
3. Configure `tailwind.config.js` with exact tokens from Stitch (`grid_poster_minimalist/DESIGN.md`):
   - Background `#F7F7F7`, grid lines `#E5E5E5` 48px square cells.
   - Text `#111111`, muted `#6B6B6B`, accent `#2F6BFF`, pill fill `#C9C9C9`, borders `#111111`.
   - Fonts: Space Grotesk, Inter, JetBrains Mono.
4. Setup `index.html` with Google Fonts, favicon, and default Open Graph / Twitter meta tags.
5. Setup `vercel.json` with SPA rewrite rule (`/* -> /index.html`).
6. Setup `.env.example` (`VITE_FORMSPREE_ID=your_formspree_id_here`).
7. Setup `src/data/` (`profile.js`, `projects.js`, `skills.js`, `visualWork.js`).
8. Setup base layout & routing shell (`main.jsx`, `App.jsx`, `Navbar`, `Footer`, `ScrollToTop`, `PageTransition`, `SEO`).
9. Build placeholder page components for `/`, `/projects/:slug`, `/about`, `/contact`, and `*`.
10. Run `npm run build` and `npm run lint`.

### Phase 2: Home Page Implementation (COMPLETED)
- Hero with corner drafting handles, availability status pill, headline, and CTAs.
- Static skills strip grouped strictly into Web, AI-Data, and Tools (no looping animation).
- 4 featured project cards with interactive visual mockups using theme tokens.
- About teaser with philosophy quote, story, and Technopark internship highlight (no fabricated metrics).
- Visual poster work gallery with SVG placeholders in `public/design/`.
- Ready-to-hire conversion CTA with direct mailto link and contact button.
- Build/lint run and verified against `design/home_adarsh_chandran_portfolio/screen.png`.

### Phase 3: Project Detail Case Study & 404 Page (COMPLETED)
- `/projects` index catalog listing visible projects sorted by date with automated stack filters (>6 projects).
- `/projects/:slug` dynamic case studies with conditional rendering of optional sections (summary, metrics, problem, architecture, screens with fallback placeholder tiles, challenges, outcome).
- Hide live demo and GitHub buttons when URLs are null; never show TODO text in production build.
- Previous/Next case study navigation footer.
- Cohesive 404 page linking to Home and `/projects`.
- Created `docs/adding-a-project.md` and added commented template entry to `src/data/projects.js`.
- Run automated verification test suite.

### Phase 4: About & Contact Pages (COMPLETED)
- `/about` with 6-month Technopark internship experience, Computer Science education (strictly no DOB, no CGPA), and client-side filterable skills matrix (Web, AI-Data, Tools).
- `/contact` with one-line availability status from `profile.js` (`availabilityStatus`), Formspree form (dev mock vs prod error fallback with mailto), accessible copyable email (visible focus ring & aria-live "Copied" announcement), and direct channels (GitHub, LinkedIn, location).
- Explicitly excluded: no availability stats numbers, no interactive Python terminal card.

### Phase 5: Polish, Accessibility, SEO & Performance (COMPLETED)
- **Motion (Framer Motion)**:
  - Created shared `useMotionPreference` hook wrapping `useReducedMotion()`.
  - Staggered reveals (0.08s), 24px fade up, 0.25s page transition fade, card lift 4px, button scale 1.02.
  - Hero headline word-by-word reveal in <0.8s with screen reader single `aria-label`.
  - Zero layout-thrashing animations (only `transform` and `opacity`).
- **Single Approved Cursor Effect Exception**:
  - `HeroGridField.jsx`: Pointer-reactive grid lighting cells on sweep via supercover DDA (Amanatides-Woo). Written from scratch using plain pointer events, canvas, and an on-demand rAF loop (0 idle frames).
  - Decays cell heat over ~700ms with quadratic ease-out.
  - Automatically disabled when `pointer: coarse`, `prefers-reduced-motion`, or viewport width < 768px.
  - Lazy-loaded during idle time (`requestIdleCallback`) to guarantee 0 impact on LCP and TBT.
- **Accessibility & Contrast**:
  - Theme tokens adjusted in `tailwind.config.js`: `accent` to `#255DE0` (5.27:1) and `muted` to `#5F5F5F` (5.96:1) for full WCAG AA compliance.
  - Mobile drawer keyboard focus trap, `Escape` key close listener, `aria-modal="true"`, `role="dialog"`.
  - Accessible skip-to-content link targeting `<main id="main-content">` on all routes.
  - Single `h1` per page, descriptive image alt text, and `aria-hidden` on decorative SVG icons.
- **Performance & Asset Delivery**:
  - Image lazy-loading with explicit `width`, `height`, and `decoding="async"`.
  - Dynamic route code-splitting via `React.lazy()` and `Suspense` (`RouteFallback`).
  - Google Fonts preloaded with `font-display: swap` in `index.html`.
  - Immutable asset caching and header directives in `vercel.json`.
- **SEO & Search Graph**:
  - Canonical URL dynamically generated with `VITE_SITE_URL` from `.env`.
  - Open Graph and Twitter Card tags per-route using `react-helmet-async`.
  - `NotFoundPage` sets `noindex`.
  - Static `public/sitemap.xml`, `public/robots.txt`, and generated 1200x630 placeholder `public/og-image.png`.
- **Deploy Readiness**:
  - Comprehensive pre-deploy checklist document created at `docs/pre-deploy-checklist.md`.
  - Social links centralized in `src/data/profile.js` (`githubUrl`, `linkedinUrl`) and verified across all views.
  - Automated build-time validation script `scripts/check-links.js` integrated into `npm run build` to enforce valid HTTPS URLs on `github.com` and `linkedin.com` with zero "TODO" or "Vanity" tokens.
- **Lanyard Badge Two-Body Kinematics Rework**:
  - Decoupled single-body model into a two-part system: woven texture strap (`strap.webp`, 97x725 natural scale, anchored at bottom of overflow-hidden box, extending 80px above top-center pivot) + card and clip group (`card-clip.webp`, 520x1029).
  - Strap bottom sits 4px below card top edge under card (`z-index: 1` strap, `z-index: 2` card). Card pivot at `50% 25px` (inside ring).
  - Exported physics constants: `LANYARD_REST_LENGTH = 160`, `STRAP_MAX_LENGTH = 340`, `MAX_DRAG_X = 180`, `MAX_DRAG_DOWN = 120`, `MAX_DRAG_UP = 60`, `CARD_FOLLOW = 0.6`, `SPRING_X = { stiffness: 90, damping: 7, mass: 1 }`, `SPRING_Y = { stiffness: 180, damping: 8, mass: 1 }`, `SPRING_CARD_ANGLE = { stiffness: 60, damping: 5, mass: 1 }`.
  - Pure physics unit tests in `tests/lanyardPhysics.test.js` (6 passing tests): horizontal rubber-band symmetry, vertical stretch & slack limits, exact geometry and angle calculations, `STRAP_MAX_LENGTH` clamp, and viewport boundary clamp (8px margin).
  - Replaced `src/assets/badge.webp` import; asset is preserved unimported in `src/assets/badge.webp`.
  - Added `ResizeObserver` scaling on hero container: enforces rest height <= 88% hero height, hides when scale < 0.7.
  - Zero React state per frame (`useMotionValue` + Framer Motion `animate()`). Frames stop at rest.
  - `SplitText.jsx` created using Framer Motion with word-level overflow-hidden masks, 0.04s stagger, 0.5s ease-out, `aria-label` accessibility on parent container, `aria-hidden` on split spans, `pb-[0.14em] -mb-[0.14em]` descender clipping protection, and reduced-motion static fallback.
  - Applied `SplitText` to section H2s across Home, Projects, About, and Contact (`SectionHeading`, `AboutTeaser`, `ContactCTA`, `AboutPage`, `SkillsGrid`, `ContactForm`, `Footer`).
  - Implemented the Hero scroll effect as the single approved exception to "no parallax": `useScroll` with `["start start", "end start"]`, moving headline up max 60px, fading to 0.4 opacity, and scaling to 0.97 (animating only `transform` and `opacity`; disabled on screens < 768px and under `prefers-reduced-motion`).
  - Scoped `html { scroll-behavior: smooth }` inside `@media (prefers-reduced-motion: no-preference)` in `src/index.css`.
  - Added `scroll-mt-24` across all anchored sections (`#featured-projects`, `#skills-matrix-heading`, `#trajectory-heading`, `#about-teaser`, `#visual-work`).
  - Updated `ScrollToTop.jsx` with hash scroll targeting, focus management (`focus({ preventScroll: true })`), and top scroll on non-hash route change.
  - Added accessible "Back to top" button in `Footer.jsx` with electric cobalt focus ring.
  - Verified 0 new dependencies (no GSAP, no Lenis), 0 lint errors/warnings, clean build, and 100% test pass rate in `scripts/test-scroll-text-effects.js`.

- **Redesigned Site Footer**:
  - Replaced legacy static collaboration banner and separate Home page `ContactCTA` band with unified two-column layout (`w-full` container, transparent background with continuous `grid-bg`).
  - Integrated `src/assets/footer/snake.webp` (972x880px, 52.51KB, ink pixel-art) positioned at right column (`clamp(280px, 36vw, 520px)`, bottom-aligned, `pointer-events: none`, no motion or hover effects, max 70% width on mobile/tablet, 0 horizontal scroll).
  - Left column features blue availability status badge from `profile.availabilityStatus`, `h2` heading wrapped in `BoundingBox` drafting frame (`profile.footerHeading`), supporting text (`profile.footerText`), action row with accessible `CopyEmailButton` and secondary resume download, semantic `<nav>` route links (`Projects`, `About`, `Contact`), and verified social links (`GitHub`, `LinkedIn`).
  - Conditional route rendering: on `/contact`, the secondary resume button and `Contact` route link are omitted.
  - Bottom bar displays current year copyright, Google Flow generation credit (`profile.footerCredit`), and keyboard-accessible "Back to top" button that shifts focus to `#main-content`.
  - Contrast ratios for all text tokens on grid canvas background verified at >= 4.5:1 (ink: 17.73:1, muted: 5.98:1, accent: 5.29:1).
  - Clean build and lint: 0 errors, 0 warnings, 0 new runtime dependencies.

- **Capabilities Sliding Logo Marquee (Approved Exception to Phase 5 "No Looping Animation")**:
  - Built `src/components/home/CapabilitiesMarquee.jsx` replacing static skills strip.
  - Sourced 17 monochrome vector brand icons from Simple Icons (CC0 license, recorded in `docs/credits.md`) into `src/assets/tech-icons/` as inline SVG components inheriting `fill="currentColor"`.
  - Non-brand concepts and skills without official logos (`ML`, `DL`, `NLP`, `RAG`, `LLM APIs`, `Agentic AI`, `Django REST Framework`, `AWS EC2 & RDS`, `Matplotlib`) render as clean text-only chips sharing exact vertical baseline alignment with logo items.
  - Pure GPU compositor animation translating `translate3d(0, 0, 0)` to `translate3d(-50%, 0, 0)` at ~40px/s across seamless duplicate track with zero layout shift.
  - Left and right edge alpha mask fades via CSS `mask-image: linear-gradient(...)`.
  - Strip cleanup: Removed visible "Capabilities:" label and manual pause button; pausing triggered by hover, focus-within, and off-screen (`IntersectionObserver`).
  - Accessible reduced-motion fallback: renders a static wrapped flex layout with no duplicates or edge masks.
  - Screen reader accessibility: full skills inventory voiced once via semantic hidden `<h2 className="sr-only">Capabilities</h2>` and `sr-only` list with group hierarchy (`WEB`, `AI·DATA`, `TOOLS`).

- **Single-Image Lanyard Pendulum (`badge-long.webp`)**:
  - Replaced two-layer strap + card-clip model with single flattened asset `src/assets/badge/badge-long.webp` (520x1749 px, display 260x874.5 CSS px).
  - Pivot at 50% horizontally and 200px (CSS) from image top edge, sitting at hero top edge (`top: 0`). Top 200px hidden strap is never exposed.
  - Rigid pendulum drags toward pointer (pointer right produces negative angle in CSS rotate convention). Clamped to 25 degrees with rubber-band beyond.
  - Vertical stretch/slack along rotated strap axis (down up to 120px, up to 60px). Springs back with `SPRING_ANGLE` and `SPRING_Y` over 2-4 decay oscillations.
  - Maintained viewport clamping (>= 8px margin), desktop 1280px+ with fine pointer only, static fallback under reduced motion, and entrance drop-in.
  - Unused assets: `strap.webp`, `card-clip.webp`, and `badge.webp` retained in repository without deletion.

- **Compact Footer Layout**:
  - Enforced strict rendered height limits: <= 340px at 1440x900, <= 460px at 768px, <= 560px at 360px.
  - Desktop two-column layout: Left column has status pill, heading (`text-3xl sm:text-4xl` without BoundingBox), supporting sentence, action row (copyable email + download resume). Right column has snake pixel art (`max-h-[190px]`, `w-auto`, bottom-aligned).
  - Navigation, GitHub, LinkedIn, copyright, credit, and Back to top button combined into ONE single-line bottom bar that wraps on mobile.
  - On `/contact`: omitted resume button and Contact route link.
  - Transparent background showing page grid; contrast >= 4.5:1.

- **About Page Pinned Hero Section ("Photo Stays, Text Scrolls Sideways")**:
  - Converted original transparent cutout artifact (`media_1795854831499_ee5cc46e.png`) to `src/assets/about-portrait.webp` (900x900 px, 50.54 KB, all corner alphas 0).
  - Built `src/components/about/AboutPinnedHero.jsx`:
    - Tall wrapper (`250vh`, `-mt-20` offset for navbar) with sticky frame (`top: 0`, `height: 100vh`).
    - Horizontal clipping via `overflow-x: clip` on frame (ancestors maintain 0 `overflow: hidden`/`auto` to preserve sticky pinning).
    - Portrait stays fixed in frame middle, bottom-aligned (`max-h-[80vh]`, `object-contain object-bottom`), loaded with `fetchPriority="high"`, `loading="eager"`, and `decoding="async"` as LCP element.
    - Three decorative text rows derived from `profile.headline` and `skills.js` (`font-headline`, `font-extrabold`, `text-[clamp(56px,11vw,168px)]`, `text-ink/15`, `aria-hidden="true"`).
    - Motion: `useScroll` with `offset: ["start start", "end end"]`; rows 1 and 3 move LEFT (`["5%", "-45%"]` and `["0%", "-40%"]`), row 2 moves RIGHT (`["-45%", "5%"]`).
    - Accessible page heading: exactly one visible `<h1>` (`profile.aboutHeading`, default "About me") positioned as a small mono pill near frame bottom (contrast >= 4.5:1).
    - Reduced motion fallback: wrapper drops to `h-auto` with static centered portrait and clipped rows, scrolling naturally.
    - Preserved all existing content below sticky frame (bio, resume, socials, trajectory, skills grid).

---

## 3. Pre-Deploy Checklist
Before final production deployment to Vercel or any hosting platform, execute the following mandatory verification steps:
1. [ ] **Replace `public/resume.pdf`**: Replace the placeholder file with Adarsh's actual resume PDF.
2. [ ] **Remove Resume Fallback Alert**: Ensure the resume download link points directly to the real PDF asset without any temporary warning alerts.
3. [ ] **Populate All `TODO` Fields in `src/data/`**: Provide real live demo URLs, repository links, or keep them `null` so buttons cleanly hide.
4. [ ] **Configure Vercel Environment Variables**: Set `VITE_FORMSPREE_ID` in the Vercel project dashboard under Settings > Environment Variables.
5. [ ] **Verify Formspree Form**: Perform a live test submission to confirm delivery to Adarsh's inbox.
6. [ ] **Confirm Privacy Constraints**: Double check that date of birth and CGPA are nowhere in code or metadata.
7. [ ] **Run Clean Build**: Execute `npm run build` and `npm run lint` with 0 warnings and 0 errors.

---

## 4. Risks & Mitigations

| Risk | Impact | Mitigation Strategy |
|---|---|---|
| Hardcoded styling leaking into components | Violates theme tokens rule | Strict Tailwind theme mapping; review every component against `tailwind.config.js`. |
| Formspree ID missing in production | Lost user inquiries | In production, show error banner with direct `mailto:` fallback; mock-submit *only* in `DEV` mode. |
| Leaking TODO labels in production build | Unprofessional appearance | Conditional rendering: hide buttons when `liveUrl` or `githubUrl` is `null`. |
| Inadvertent inclusion of CGPA or DOB | Privacy violation | Pre-commit and pre-deploy checks; strictly omit from data and views. |
| SPA routing 404s on refresh | Broken navigation on Vercel | Tested `vercel.json` SPA rewrite configuration. |
