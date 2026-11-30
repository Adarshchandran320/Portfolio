# Technical Specification: Adarsh Chandran Portfolio

## 1. Architecture Overview
- **Type**: Single Page Application (SPA) deployed statically (Vercel SPA compatible).
- **Core Framework**: React 18 / 19 + Vite.
- **Routing**: `react-router-dom` (`BrowserRouter`) with `vercel.json` rewrite (`"source": "/(.*)", "destination": "/index.html"`).
- **Styling**: Tailwind CSS with custom theme tokens mapped directly to the Stitch design specifications.
- **Animations**: `framer-motion` for fluid page transitions, staggered section reveals, and micro-interactions respecting `prefers-reduced-motion`.
- **Icons**: Inline SVG / Material Symbols Outlined styled via Tailwind utility classes.
- **Form Handling**: Asynchronous fetch dispatch to Formspree (`https://formspree.io/f/{VITE_FORMSPREE_ID}`).
- **SEO & Metadata Strategy**:
  - `index.html` holds production-ready default Open Graph, Twitter Cards, viewport, and base meta tags.
  - Per-route dynamic title and description are managed cleanly using `react-helmet-async`.
  - *Why `react-helmet-async` over manual `document.title` manipulation*: It guarantees asynchronous thread safety, eliminates memory leaks / DOM race conditions during rapid route transitions, supports nested meta tag overrides, and is the established standard for React SPAs.

---

## 2. Routes & Page Specifications

| Route | View Component | Description |
|---|---|---|
| `/` | `Home` | Hero with drafting bounding-box markers, sliding logo marquee capabilities strip (the one approved exception to the Phase 5 'no looping animation' rule), featured projects grid (4 apps), about teaser, visual work showcase, and redesigned site footer with snake pixel illustration (replacing separate contact CTA band). |
| `/projects` | `ProjectsPage` | Full project catalog listing every project where `caseStudy !== false` OR has links (`liveUrl`/`githubUrl`), sorted by date (newest first; null dates placed last in file order). Automated stack filter chips rendered when >6 projects. |
| `/projects/:slug` | `ProjectDetail` | Case study view driven by slug matching in `src/data/projects.js`. Fallback renders `NotFound` if slug is unrecognized or `caseStudy: false`. Optional sections (summary, metrics, problem, architecture, screens with fallback placeholder tiles, challenges, outcome) render **only** when corresponding non-null, non-TODO data is present. External live/source buttons hidden if URLs are null. |
| `/about` | `About` | Pinned hero section ("photo stays, text scrolls sideways" with transparent cutout portrait and 3 scroll-linked decorative typography tracks), followed by engineering trajectory, Technopark internship details, Computer Science education (strictly no DOB/CGPA), and interactive skills matrix. |
| `/contact` | `Contact` | One-line availability status from `profile.js` (`availabilityStatus`), Formspree contact form with honeypot, validation, dev mock vs prod error mailto fallback, direct channels (GitHub, LinkedIn, location), accessible copyable email (visible focus ring & aria-live "Copied" message). No availability stats numbers, no interactive Python terminal card. |
| `*` | `NotFound` | Cohesive 404 page with technical error display and links back to Home and `/projects`. |

---

## 3. Design Tokens & Theme Configuration (`tailwind.config.js`)

### Colors
- `canvas`: `#F7F7F7` (Base page background)
- `ink`: `#111111` (Primary text, dark borders, inverted buttons)
- `muted`: `#5F5F5F` (Secondary text, metadata, subtle borders - WCAG AA compliant 5.96:1 on canvas)
- `accent`: `#255DE0` (Electric Cobalt Blue: interactive links, hover states, active indicators - WCAG AA compliant 5.27:1 on canvas, 5.64:1 on surface)
- `surface`: `#FFFFFF` (Card surfaces, inputs, modal containers)
- `pill`: `#C9C9C9` (Tag fill background)
- `grid-line`: `#E5E5E5` (1px background grid line stroke)
- `border-dark`: `#111111` (High contrast borders & handles)
- `border-light`: `#E5E5E5` (Subtle card and section dividers)

### Typography
- Headline Family: `'Space Grotesk', sans-serif`
  - Display Hero: `76px` (Desktop) / `40px` (Mobile), weight `800`, letter-spacing `-0.035em`, line-height `1.03`
  - Headline XL: `52px` (Desktop) / `32px` (Mobile), weight `800`, letter-spacing `-0.03em`
  - Headline MD: `24px` to `32px`, weight `700`, letter-spacing `-0.01em`
  - Title SM: `18px`, weight `600`
- Body Family: `'Inter', sans-serif`
  - Body LG: `18px`, line-height `28px`
  - Body MD: `15px`, line-height `24px`
  - Body SM: `13px`, line-height `20px`
- Monospace / Label Family: `'JetBrains Mono', monospace`
  - Label Caps: `11px`, tracking `0.12em`, uppercase, weight `700`
  - Label Code: `12px` to `13px`, tracking `0.02em` to `0.04em`, weight `500`

### Hero Motion Effects Rule
The Home Hero contains exactly two performance-optimized motion effects:
1. `HeroGridField`: Canvas-based interactive grid distortion effect that responds to pointer proximity with a 4-second decaying spring physics model (lazy-loaded via `requestIdleCallback`).
2. `LanyardBadge`: An interactive hanging vertical student ID badge single-image rigid pendulum system in the top right of the hero:
   - Single Flattened Asset:
     - `src/assets/badge/badge-long.webp` (520x1749 px rendered at 260x874.5 CSS px display size, transparent). ONE flattened image containing long strap, ring, hook, and card.
     - Stop importing `strap.webp`, `card-clip.webp`, and `badge.webp`; retained in the repository but unused.
   - Rigid Pendulum Geometry:
     - Pivot at 50% horizontally and 200px (CSS) from the image's top edge. Positioned so the pivot sits exactly on the hero's top edge (`top: 0`).
     - The 200px above the pivot is hidden strap: clipped by hero overflow and positioned behind the navbar so it is never exposed at any angle or stretch.
     - At rest, visible height below pivot = 674.5 CSS px (`REST_HEIGHT`).
   - Reworked Physics Model & Constants:
     - `SPRING_ANGLE = { stiffness: 60, damping: 5, mass: 1 }`
     - `SPRING_Y = { stiffness: 180, damping: 8, mass: 1 }`
     - `MAX_ANGLE = 25` (degrees, clamped limit with asymptotic rubber-band beyond)
     - `MAX_DRAG_DOWN = 120`, `MAX_DRAG_UP = 60` (rubber-band limits along strap axis)
     - `PIVOT_Y_OFFSET = 200`, `BADGE_WIDTH = 260`, `BADGE_HEIGHT = 874.5`, `REST_HEIGHT = 674.5`
   - Interaction & Settlement:
     - Rigid pendulum drags toward pointer (pointer right swings card right; pointer left swings card left). In CSS `rotate()` clockwise convention: `angle = -atan2(pointerX - pivotX, pointerY - pivotY)`.
     - Vertical stretch/slack translates the whole image along its own rotated axis via nested `badge-axial` container.
     - On release, release velocities feed into `SPRING_ANGLE` and `SPRING_Y`. Pendulum swings decay naturally over 2-4 oscillations.
     - Viewport clamping via `clampAngleToViewport`: guarantees minimum 8px margin from left/right viewport boundaries at all times.
     - Scaling by `Math.min(heroHeight, window.innerHeight)`: rest height <= 88% of shorter height; renders null if scale < 0.7.
     - Visibility: Desktop `>= 1280px` with fine pointer (`(pointer: fine)`). Static fallback under `prefers-reduced-motion: reduce`. Hidden on mobile and touch screens.
     - One-time entrance drop-in on full page load with sideways swing; skipped under reduced motion; does not replay on client route changes back to Home.
     - Zero React state updates per frame: Driven directly by `useMotionValue` and Framer Motion's `animate()`. At rest, zero animation frames run.
- Canvas Grid: `48px x 48px` squares, `1px` lines in `#E5E5E5`
- Max Content Width: `1360px`
- Border Radii:
  - Pills / Buttons / Badges: `rounded-full` (`9999px`)
  - Content Cards / Containers: `rounded-2xl` (`16px`)
  - Sub-elements / Code boxes: `rounded-xl` (`12px`) or `rounded-lg` (`8px`)
- Selection Bounding Boxes: `6px` or `8px` square anchor handles at corner vertices with dashed `1px` ink lines.

---

## 4. Component Hierarchy

```text
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          # Header with logo, nav links, resume CTA, socials, mobile hamburger
│   │   ├── Footer.jsx          # Redesigned site footer with transparent grid, two columns (content + snake illustration), copyable email, resume CTA, navigation, credits, and back-to-top
│   │   ├── PageTransition.jsx  # Framer Motion wrapper for route views
│   │   └── ScrollToTop.jsx     # Route change scroll reset
│   ├── common/
│   │   ├── Button.jsx          # Primary (black/inverted), Secondary (pill gray), Ghost (underlined)
│   │   ├── CopyEmailButton.jsx # Accessible clipboard email button with aria-live confirmation and focus ring
│   │   ├── Tag.jsx             # Pill tags (gray fill with 1.5px ink border, accent active state)
│   │   ├── SectionHeading.jsx  # Numbered kicker (`// 01 • TITLE`), headline, description
│   │   └── BoundingBox.jsx     # Decorative drafting corner anchors & dashed outline container
│   ├── seo/
│   │   └── SEO.jsx             # Route-level title & meta description via react-helmet-async
│   ├── home/
│   │   ├── Hero.jsx            # Display headline, status badge, coordinates, primary/secondary CTAs
│   │   ├── CapabilitiesMarquee.jsx # Sliding logo marquee (the one approved exception to Phase 5 "no looping animation" rule)
│   │   ├── SkillsStrip.jsx     # Re-export wrapper for CapabilitiesMarquee
│   │   ├── FeaturedProjects.jsx# 4-project curated showcase cards
│   │   ├── AboutTeaser.jsx     # Engineering philosophy & Technopark internship highlight (no fabricated metrics)
│   │   └── DesignGallery.jsx   # Visual & poster work 3-column cards (followed directly by redesigned Footer)
│   ├── effects/
│   │   ├── HeroGridField.jsx   # Interactive canvas-based grid distortion field (lazy-loaded on idle)
│   │   └── LanyardBadge.jsx    # Interactive hanging ID badge with Framer Motion spring physics (lazy-loaded on idle)
│   ├── project/
│   │   ├── ProjectMetrics.jsx       # Measured impact statistics (conditional)
│   │   ├── ProjectProblem.jsx       # Challenge breakdown & pain points (conditional)
│   │   ├── ProjectArchitecture.jsx  # System components breakdown (conditional)
│   │   ├── ProjectScreens.jsx       # Screenshot gallery with fallback placeholder tiles
│   │   ├── ProjectChallenges.jsx    # Engineering trade-offs & solutions (conditional)
│   │   ├── ProjectOutcome.jsx       # Key takeaways & outcomes (conditional)
│   │   └── ProjectNav.jsx           # Previous & next case study navigation footer
│   ├── about/
│   │   ├── AboutPinnedHero.jsx # Pinned "photo stays, text scrolls sideways" scroll-linked section
│   │   ├── ExperienceCard.jsx  # Faith Infotech Academy internship details
│   │   ├── EducationCard.jsx   # Bachelor of Computer Science (strictly no CGPA, no DOB)
│   │   └── SkillsGrid.jsx      # Filterable skills matrix (Web, AI-Data, Tools)
│   └── contact/
│       ├── ContactForm.jsx     # Formspree form with honeypot, validation, dev mock vs prod error
│       └── ChannelCard.jsx     # Accessible email copy button (visible focus ring & aria-live "Copied" message), GitHub, LinkedIn, location
```

---

## 5. Data Model Specification (`src/data/`)

### `src/data/profile.js`
```javascript
export const profile = {
  name: "Adarsh Chandran",
  roleHeadline: "Python Full Stack Developer building AI-powered apps",
  bio: "Crafting end-to-end intelligent systems, scalable Django & React architectures, and agentic workflows that turn complex data into seamless user experiences.",
  availabilityStatus: "AVAILABLE FOR JUNIOR FULL-STACK & AI ROLES",
  location: "Trivandrum, Kerala, India",
  coordinates: "08.5241° N, 76.9366° E",
  email: "adarshchandran320@gmail.com",
  githubUrl: "https://github.com/Adarshchandran320",
  linkedinUrl: "https://www.linkedin.com/in/adarsh--chandran",
  resumePath: "/resume.pdf"
};
```

### `src/data/projects.js`
Faithful to user brief: No inflated roles, no invented numbers.
Optional fields: `metrics`, `challenges`, `architecture`, `timeline`, and `date`. If any are `null` or omitted, the UI skips rendering that section entirely.

```javascript
export const projects = [
  {
    slug: "smart-tech-support-system",
    title: "Smart Tech Support System (RAG + GPT API)",
    subtitle: "Enterprise knowledge-base search, automatic ticket queue assignment, customer/agent/admin interfaces, and real-time agent-customer chat.",
    tagline: "AI / Full Stack Architecture",
    date: null, // Optional, rendered only when provided
    featured: true,
    role: "Full Stack & AI Developer",
    timeline: null, // Optional
    stack: ["Python", "Django REST Framework", "React.js", "RAG", "LLM APIs"],
    liveUrl: null, // Hidden automatically when null
    githubUrl: null, // Hidden automatically when null
    summary: "Knowledge-base search, automatic ticket queue assignment, customer/agent/admin interfaces, and agent-customer chat powered by Django REST and React.",
    problem: {
      title: "Support Ticket Inefficiency & High MTTR",
      description: "Repetitive technical queries cause support bottlenecks and delayed resolution.",
      painPoints: [
        "Manual ticket queue triage wastes engineering bandwidth.",
        "Repetitive questions delay resolution times for critical issues."
      ]
    },
    whatIBuilt: [
      "Vector-based knowledge-base search with RAG and GPT API integration.",
      "Automatic ticket queue triage and specialist assignment engine.",
      "Three dedicated web interfaces: customer portal, support agent workspace, and admin console.",
      "Live agent-customer communication interface."
    ],
    architecture: null, // Optional, only rendered when populated
    metrics: null, // Optional, only rendered when populated
    challenges: null // Optional, only rendered when populated
  },
  {
    slug: "healthcare-management-solution",
    title: "Multi-specialty Healthcare Management Solution",
    subtitle: "Hospital operations covering digital patient registration, appointments, doctor scheduling, and unified invoicing workflows.",
    tagline: "Healthcare ERP / Full Stack",
    date: null,
    featured: true,
    role: "Python Full Stack Developer",
    timeline: null,
    stack: ["Python", "Django REST Framework", "React.js", "Bootstrap", "PostgreSQL"],
    liveUrl: null,
    githubUrl: null,
    summary: "Comprehensive hospital operations covering patient registration, appointments, doctor schedules, and billing workflows.",
    problem: {
      title: "Fragmented Hospital Administration",
      description: "Disjointed workflows between patient registration, consultation rosters, and billing desks."
    },
    whatIBuilt: [
      "Digital patient onboarding and electronic medical record management.",
      "Outpatient department (OPD) doctor scheduling and appointment booking.",
      "Centralized clinic billing and receipt generation workflows."
    ],
    architecture: null,
    metrics: null,
    challenges: null
  },
  {
    slug: "real-estate-price-prediction",
    title: "Real-Estate Price Prediction",
    subtitle: "Machine learning regression model trained on the King County housing dataset for valuation estimation.",
    tagline: "Machine Learning / Analytics",
    date: null,
    featured: true,
    role: "Python & ML Developer",
    timeline: null,
    stack: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "ML"],
    liveUrl: null,
    githubUrl: null,
    summary: "Machine learning model trained on the King County housing dataset to estimate residential property valuations.",
    problem: {
      title: "Real Estate Appraisal Uncertainty",
      description: "Accurately pricing residential properties based on multi-variate structural and geographical attributes."
    },
    whatIBuilt: [
      "Data preprocessing, cleaning, feature engineering, and exploratory data analysis (EDA) using Pandas and NumPy.",
      "Regression model training and evaluation using Scikit-learn.",
      "Visual performance evaluation and feature importance analysis using Matplotlib."
    ],
    architecture: null,
    metrics: null,
    challenges: null
  },
  {
    slug: "sports-arena-platform",
    title: "SportsArena Platform",
    subtitle: "Booking workflows, player authentication, and sports venue management platform.",
    tagline: "Full Stack / Booking Platform",
    date: null,
    featured: true,
    role: "Full Stack Developer",
    timeline: null,
    stack: ["Python", "Django", "React.js", "MySQL", "JavaScript"],
    liveUrl: null,
    githubUrl: null,
    summary: "Comprehensive sports venue platform featuring automated court booking workflows, user authentication, and scheduling.",
    problem: {
      title: "Manual Venue Booking Friction",
      description: "Overlapping reservations and manual phone-based slot management for sports facilities."
    },
    whatIBuilt: [
      "Secure user authentication and member profile management.",
      "Real-time court slot scheduling and automated conflict resolution.",
      "Relational database schema designed with MySQL and Django ORM."
    ],
    architecture: null,
    metrics: null,
    challenges: null
  }
];
```

### `src/data/skills.js`
**Strict adherence to user brief**: Contains only the exact skills requested (Docker and Linux removed).

```javascript
export const skills = {
  web: [
    "Python",
    "Django",
    "Django REST Framework",
    "Node.js",
    "HTML5",
    "CSS3",
    "JavaScript",
    "Bootstrap",
    "React.js",
    "MySQL",
    "MongoDB",
    "AWS EC2 & RDS"
  ],
  aiData: [
    "NumPy",
    "Pandas",
    "Scikit-learn",
    "Matplotlib",
    "ML",
    "DL",
    "NLP",
    "RAG",
    "LLM APIs",
    "Agentic AI"
  ],
  tools: [
    "Git",
    "GitHub",
    "Postman",
    "Jira"
  ]
};
```

---

## 6. Formspree Integration & Form Validation
1. **Endpoint**: `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`.
2. **Behavior on Missing ID**:
   - **In Development (`import.meta.env.DEV === true`)**: Formspree dispatch is simulated locally with a brief timeout and a development warning logged to console. Allows local UI testing of success states without network errors.
   - **In Production (`import.meta.env.DEV !== true`)**: If `VITE_FORMSPREE_ID` is missing, **never fake success**. The form immediately displays an error banner with a prominent direct `mailto:adarshchandran320@gmail.com` fallback link so user inquiries are never lost.
3. **Form Fields**:
   - `name`: string, required, minimum 2 characters.
   - `email`: string, required. Validated via HTML5 `type="email"` and regex check: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
   - `subject`: string, **optional free text** input (e.g., "Full-Stack Role Inquiry" or custom message).
   - `message`: string, required, minimum 10 characters.
   - `_gotcha`: honeypot hidden input (must remain empty; if populated by bots, submission is rejected).
4. **Button Visibility Rule**:
   - For case study cards and project detail pages: If `liveUrl` is `null` / empty, do **not** render the "Live Demo" button. If `githubUrl` is `null` / empty, do **not** render the "GitHub" button. Never show `TODO` badges or disabled buttons in the production build.

---

## 7. Accessibility, Performance, and SEO
- **Semantic HTML**: Proper `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` landmarks. Single `h1` per route.
- **Focus Rings & Trapping**: Electric cobalt `#255DE0` outline rings (`focus-visible:ring-2 focus-visible:ring-accent`). Mobile menu features complete keyboard focus trapping and `Escape` key dismissal returning focus to toggle trigger.
- **Accessible Email Copy Action**: The copyable email button has an electric cobalt focus ring (`focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`) and triggers an `aria-live="polite"` screen-reader announcement (`Email copied to clipboard`) when clicked.
- **Keyboard Navigation**: Accessible skip-to-content link targeting `<main id="main-content">` on all routes.
- **Motion Optimization**: Shared `useMotionPreference` hook built on `useReducedMotion()`. Under reduced motion, all animations switch to pure opacity fades or are disabled. No layout-triggering dimension changes (only `transform` and `opacity` animated). Hero headline word-by-word reveal completes within 0.8s and provides single `aria-label` for screen readers.
- **SplitText Heading Word Reveals**: `src/components/effects/SplitText.jsx` provides accessible word-by-word staggered entrance animations across all section H2s (Home, Projects, About, Contact). Each word is masked in an overflow-hidden span with compensating bottom padding (`pb-[0.14em] -mb-[0.14em]`) to prevent clipped descenders (g, j, p, q, y). For screen readers, the parent element carries `aria-label={text}` while inner animated tokens declare `aria-hidden="true"`, ensuring the sentence is voiced as a single natural phrase. Under `prefers-reduced-motion: reduce`, it immediately renders plain unmasked semantic text.
- **Hero Scroll Effect (Single Approved Parallax Exception)**: In accordance with the Phase 5 baseline ("no parallax, native scrolling stays untouched"), scroll-hijacking and arbitrary page parallax are strictly prohibited. The **single approved exception** is the Home hero scroll-linked transform (`useScroll` with offset `["start start", "end start"]`). As the hero scrolls out, the headline moves up slightly (max 60px: `useTransform(scrollYProgress, [0, 1], [0, -60])`), fades to 0.4 opacity, and scales to 0.97. Only `transform` and `opacity` are animated. It starts from the normal state (0, 1, 1) and is completely disabled under `prefers-reduced-motion` and on viewports narrower than 768px.
- **Motion & Cursor Effects (Single Approved Cursor Exception)**: In accordance with the Phase 5 baseline ("no cursor effects, no cursor follower, no parallax"), cursor-following elements remain strictly forbidden across the site. The **single approved exception** is the Home page hero pointer-reactive grid field (`HeroGridField.jsx`): a high-performance `<canvas>` layer positioned behind hero text with `pointer-events: none` and `aria-hidden="true"`. It utilizes supercover DDA (Amanatides-Woo) grid segment swept collision on pointer movement, decaying cell heat over ~700ms with quadratic ease-out via an event-driven rAF loop that terminates when idle (0 idle frames). It is completely disabled on mobile/touch (`pointer: coarse`), under `prefers-reduced-motion`, and on viewports narrower than 768px, and is lazy-loaded on idle (`requestIdleCallback`) to guarantee zero impact on LCP or interaction metrics.
- **Smooth Anchors & Back to Top Navigation**:
  - Global CSS: `html { scroll-behavior: smooth }` is scoped strictly inside `@media (prefers-reduced-motion: no-preference)`.
  - Anchored sections (`#featured-projects`, `#skills-matrix-heading`, `#trajectory-heading`, `#about-teaser`, `#visual-work`) declare `scroll-mt-24` ensuring the sticky `h-20` (80px) navbar never obscures headings.
  - `ScrollToTop.jsx` listens to hash routes and navigations, smoothly scrolling to the target element and transferring keyboard focus via `focus({ preventScroll: true })` (applying `tabindex="-1"` if needed). For route changes without a hash, it instantly resets window scroll to `(0, 0)`.
  - `Footer.jsx` provides an accessible, compact site footer with strict rendered height limits (<= 340px at 1440x900, <= 460px at 768px, <= 560px at 360px). Desktop two-column layout features left-side availability pill, heading (text-3xl to text-4xl without BoundingBox), supporting sentence, action row (copyable email + download resume), and right-side pixel-art snake illustration (`max-h-[190px]`, `w-auto`, bottom-aligned). Navigation, GitHub, LinkedIn, copyright, credit, and the electric-cobalt focused "Back to top" button are combined into ONE single-line bottom bar that wraps on mobile. Background is transparent showing the page grid with WCAG AA compliant contrast (>= 4.5:1).
- **Performance & Assets**: Lazy loading on all gallery and project images with explicit `width`, `height`, and `decoding="async"` attributes to guarantee 0 CLS. Dynamic route splitting with `React.lazy()` and minimal accessible `Suspense` fallback. Fonts preloaded with `font-display: swap`. Immutable asset caching configured in `vercel.json`.
- **SEO & Social Graph**: `react-helmet-async` for route-level title and description. Canonical URLs rendered dynamically via `VITE_SITE_URL`. Open Graph and Twitter Card tags. 404 page enforces `noindex`. Generated `public/robots.txt`, `public/sitemap.xml`, and `public/og-image.png` (1200x630 placeholder).
- **Capabilities Marquee (Single Approved Looping Animation Exception)**: In accordance with the Phase 5 baseline ("no looping animation"), automated infinite loops are strictly prohibited across the site. The **single approved exception** is the Home page Capabilities strip (`CapabilitiesMarquee.jsx`):
  - Modelled on a "Trusted by" sliding logo bar with a centered full-width continuous track and soft edge fades (no visible text label or pause button).
  - Smooth infinite linear marquee animating exclusively via GPU compositor `translate3d(0, 0, 0)` to `translate3d(-50%, 0, 0)` at ~40px/s (duration derived dynamically from measured content width).
  - Left and right edge fades implemented via pure CSS alpha mask (`mask-image: linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)`).
  - Pausing logic: `animation-play-state: paused` triggers on hover, on focus-within, and when scrolled off-screen via `IntersectionObserver`.
  - Under `prefers-reduced-motion: reduce`, the animation, duplicate copy, and edge mask are completely disabled, rendering a clean static wrapped flex layout.
  - Complete skills list provided once to screen readers via a visually hidden `<h2 className="sr-only">Capabilities</h2>` and `sr-only` list with semantic group hierarchy (`WEB`, `AI·DATA`, `TOOLS`).
- **About Pinned Hero ("Photo stays, text scrolls sideways")**:
  - Pinned scroll-linked section at the top of `/about` (`AboutPinnedHero.jsx`):
  - A tall wrapper (`250vh`, `-mt-20` to compensate for fixed navbar padding) contains a sticky frame (`position: sticky`, `top: 0`, `height: 100vh`).
  - The transparent portrait cutout (`src/assets/about-portrait.webp`, 900x900, 50.54 KB, all corner alphas 0) stays fixed in the middle of the frame, bottom-aligned (`max-h-[80vh]`, `object-contain object-bottom`), loaded with `fetchPriority="high"`, `loading="eager"`, and `decoding="async"` as the above-the-fold LCP element with 0 CLS.
  - Three large decorative text rows (`aria-hidden="true"`, `font-headline`, `font-extrabold`, `text-[clamp(56px,11vw,168px)]`, `text-ink/15`) are stacked behind the portrait cutout at head, shoulder, and chest heights, derived faithfully from `profile.headline` and `skills.js` with glyph separators (`✦`).
  - Motion: `useScroll` target on tall wrapper with `offset: ["start start", "end end"]`. Rows 1 and 3 translate LEFT (`["5%", "-45%"]` and `["0%", "-40%"]`), row 2 translates RIGHT (`["-45%", "5%"]`) strictly on the GPU compositor via `will-change: transform`.
  - Horizontal overflow is clipped with `overflow-x: clip` on the sticky frame itself (ancestors declare no `overflow: hidden`/`auto`), preserving sticky positioning across all viewports and page transitions.
  - Accessibility: Contains the page's single semantic `<h1>` tag (`profile.aboutHeading`, default "About me") rendered as a visible small mono label near the frame bottom with >= 4.5:1 contrast.
  - Under `prefers-reduced-motion: reduce`: All pinning and scroll-linked transforms are disabled; the wrapper drops to `height: auto` with a static centered portrait and clipped rows, scrolling naturally.
- **Pre-Deploy Safety**: All items in `docs/pre-deploy-checklist.md` must be satisfied before production release.
