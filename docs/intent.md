# Intent Document: Adarsh Chandran Portfolio

## 1. Goal
Build a production-ready, high-performance static portfolio website for **Adarsh Chandran**, a Python Full Stack Developer specializing in building AI-powered applications. The website serves as a primary professional showcase for recruiters, hiring managers, engineering leaders, and potential collaborators to evaluate Adarsh's full-stack craftsmanship, system architecture capabilities, and practical machine learning / applied AI expertise.

## 2. Target Audience
- **Technical Recruiters & Talent Acquisition Specialists**: Seeking junior-to-mid full-stack developers and AI engineers who can immediately deliver value in modern Python, Django, React, and generative AI environments.
- **Engineering Managers & Tech Leads**: Looking for candidates with strong architectural fundamentals, clean code practices, asynchronous backend experience, and production-minded AI integration skills (RAG, agentic workflows, embeddings).
- **Founders & Startup Teams**: Seeking versatile engineers who can execute end-to-end features across frontend, backend, database design, and intelligent automation.

## 3. Sections & Core Pages
- **Home Page (`/`)**:
  - Global navigation header with brand badge, desktop nav links, resume download CTA, social links, and mobile menu toggle.
  - Hero Section: High-contrast Swiss-poster styling, status pill ("AVAILABLE FOR JUNIOR FULL-STACK & AI ROLES"), drafting bounding-box coordinates, display headline ("Hi, I'm Adarsh Chandran. PYTHON FULL STACK DEVELOPER building AI-powered apps."), 1-line intro, primary CTA ("View Projects"), secondary CTA ("Download Resume"), and quick tech highlight chips.
  - Skills Strip / Capabilities Ticker: Horizontal badges showcasing core technologies.
  - Featured Projects Grid: Detailed cards for the 4 core applications:
    1. *Smart Tech Support System (RAG + GPT API)* [Flagship card with interactive terminal & RAG copilot preview]
    2. *Multi-specialty Healthcare Management Solution* [Healthcare ERP with OPD roster mockup]
    3. *Real-Estate Price Prediction Engine* [ML analytics with interactive sparkline regression visual]
    4. *SportsArena Platform* [Sports tech scheduling & tournament system]
  - About Teaser & Engineering Philosophy: Quote, 6-month Technopark internship highlight, core statistics (600+ hours, 10+ projects).
  - Design & Visual Work Gallery: 3-column poster layout previewing visual versatility (Canva, Affinity, Figma).
  - Ready-to-Hire Call to Action: Direct invitation for junior full-stack / AI roles with contact CTAs.
  - Global Footer: High-impact collaboration card, copyright, and quick route links.

- **Project Case Study Template (`/projects/:slug`)**:
  - Breadcrumbs & category tags.
  - Typographic headline, role, timeline, and complete stack chips.
  - Measured production impact metrics (Bento grid).
  - "The Challenge & Problem" breakdown with comparative flowchart (Traditional vs. Autonomous).
  - "What I Built / System Architecture" three-pillar breakdown (Semantic Vector Engine, Ticket Queue Router, Tri-Modal UX).
  - Interactive UI mockups & walkthroughs (Agent Split-View Workspace, Ingestion Pipeline Inspector, Customer Portal).
  - Technical challenges, trade-offs, and lessons learned.
  - Live Demo and GitHub repository CTAs.
  - Next/Previous project navigation.

- **About & Skills Page (`/about`)**:
  - About narrative: trajectory from Computer Science fundamentals to full-stack & applied AI engineering.
  - Professional Experience: 6-month intensive training and internship at Faith Infotech Academy, Technopark.
  - Academic Foundation: Bachelor of Computer Science (2022–2025). Explicitly no date of birth or CGPA.
  - Technical Skills Matrix: Grouped into Web & Systems, AI & Data Science, and Tools & Workflows with interactive category filtering.

- **Contact Page (`/contact`)**:
  - Availability banner and response time pill ("< 4 Hours", "IST UTC+5:30").
  - Formspree Contact Form: Full name, email address, inquiry type, message, client-side validation, honeypot field (`_gotcha`) for spam prevention, pending state, and accessible success/error feedback.
  - Interactive Python developer terminal snippet (`AdarshEngine`).
  - Direct communication cards: Copyable email button, direct mailto link, GitHub link, LinkedIn link, and location card (Trivandrum, Kerala, India).

- **404 Not Found Page (`*`)**:
  - Cohesive minimalist grid poster styling, system error diagnostics code (`ERR_404_ROUTE_NOT_FOUND`), and one-click return to home.

## 4. Constraints & Non-Negotiables
- **Light Theme Only**: Strict light aesthetic matching the Stitch source of truth (`#F7F7F7` canvas, 48px square `#E5E5E5` grid, `#111111` ink, `#6B6B6B` muted, `#C9C9C9` pills with 1.5px `#111111` border, `#2F6BFF` electric cobalt accent). No dark mode.
- **Zero Hardcoded Colors**: All theme colors, typography scales, borders, and spacings must strictly use Tailwind tokens configured in `tailwind.config.js`.
- **Static Architecture**: Zero backend, zero database. Built with React + Vite, React Router (`BrowserRouter`), Framer Motion, and Tailwind CSS.
- **Formspree Integration**: Contact form posts asynchronously to Formspree endpoint using `VITE_FORMSPREE_ID` environment variable. Never hardcode the ID; `.env.example` must be supplied.
- **Single Source of Truth for Data**: All profile details, projects, skills, visual works, and experience must live strictly in `src/data/` (`profile.js`, `projects.js`, `skills.js`).
- **Data Integrity**: Never invent metrics, links, or credentials. Use exact projects and skills specified. Any missing external links/screenshots must be explicitly tagged with a clear `TODO` placeholder. No date of birth or CGPA anywhere.
- **Accessibility & Quality**: Semantic HTML5 tags, descriptive alt text, keyboard focus outlines (`#2F6BFF`), `prefers-reduced-motion` compliance, mobile responsive down to 360px up to 1440px+, and target 90+ Lighthouse score across all categories.
