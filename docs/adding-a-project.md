# Guide: Adding a Project to the Portfolio

This guide explains how to add a new project to Adarsh Chandran's portfolio website while preserving the architecture, design token system, and quality gates.

---

## 1. Quick Workflow Summary
1. Open [`src/data/projects.js`](file:///e:/Adarsh/portfolio/src/data/projects.js).
2. Copy the commented template block located at the top of the file.
3. Paste it into the `projects` export array.
4. Fill in the required and optional fields with authentic data (no fabricated metrics or inflated titles).
5. (Optional) Place project screenshot images in `public/projects/<slug>/`.
6. Run `npm run lint` and `npm run build` locally to verify zero errors.

---

## 2. Field Reference (Required vs. Optional)

| Field | Type | Status | Description |
|---|---|---|---|
| `slug` | `string` | **Required** | URL-safe identifier (e.g. `smart-tech-support`). Used for routing (`/projects/:slug`). |
| `title` | `string` | **Required** | The primary headline of the project. |
| `subtitle` | `string` | **Required** | A 1-2 sentence overview shown on project cards and page headers. |
| `tagline` | `string` | **Required** | Category chip text (e.g. `AI / Full Stack Architecture`). |
| `featured` | `boolean` | **Required** | Set `true` to highlight this project on the Home page (max 4 shown, sorted by date). |
| `caseStudy` | `boolean` | **Optional** | Defaults to `true`. If set to `false`, `/projects/:slug` renders 404, and the card shows only external links (Live/GitHub) without a case study link. |
| `role` | `string` | **Required** | Your exact role title on the project (e.g. `Python Full Stack Developer`). |
| `date` | `string \| null` | **Optional** | Format `YYYY-MM` (e.g. `"2024-11"`). Used to sort projects newest first. If `null`, project sorts last in file order. |
| `timeline` | `string \| null` | **Optional** | Duration of project (e.g. `"3 Months"`). Rendered in the metadata bento only if non-null. |
| `stack` | `string[]` | **Required** | Array of technology tags (e.g. `["Django REST", "React", "PostgreSQL"]`). Also powers automated filter chips on `/projects` when there are >6 projects. |
| `liveUrl` | `string \| null` | **Optional** | Public demo URL. If `null`, the "Live Demo" button is hidden. |
| `githubUrl` | `string \| null` | **Optional** | Repository URL. If `null`, the "GitHub" button is hidden. |
| `summary` | `string \| null` | **Optional** | Extended descriptive overview paragraph. |
| `whatIBuilt` | `string[] \| null` | **Optional** | Bulleted list of tangible engineering deliverables. |
| `metrics` | `Array \| null` | **Optional** | Array of `{ value: "...", label: "...", description: "..." }`. Rendered only when populated with non-TODO data. |
| `problem` | `Object \| null` | **Optional** | `{ title: "...", description: "...", painPoints: ["..."] }`. Section renders only if populated. |
| `architecture`| `Array \| null` | **Optional** | Array of `{ title: "...", description: "...", tags: [...], icon: "..." }`. |
| `screens` | `Array \| null` | **Optional** | Array of `{ image: "filename.png", title: "...", caption: "..." }`. Images must reside in `public/projects/<slug>/`. If an image is missing, a stylized placeholder tile with the caption renders safely. |
| `challenges` | `Array \| null` | **Optional** | Array of `{ title: "...", description: "...", solutionTitle: "...", solution: "..." }`. |
| `outcome` | `Object \| null` | **Optional** | `{ title: "...", keyTakeaways: [{ kicker: "...", title: "...", description: "..." }] }`. |

---

## 3. How to Set `featured` and `caseStudy`

- **Featured projects on Home Page**:
  Set `featured: true` to include the project in the home page showcase. The top 4 featured projects sorted by date are displayed automatically.
- **Full Case Study vs. Direct External Link**:
  - `caseStudy: true` (or omitted): Creates a dedicated `/projects/:slug` case study page. Cards link to the case study.
  - `caseStudy: false`: Omits the case study page. The project card links directly to `liveUrl` and `githubUrl`. Navigating to `/projects/:slug` renders a 404 page.

---

## 4. Screenshot Asset Placement
Store screenshots in:
```text
public/
└── projects/
    └── <slug>/
        ├── dashboard.png
        └── mobile-preview.png
```
In your data entry:
```javascript
screens: [
  {
    image: "dashboard.png",
    title: "Analytics Workspace",
    caption: "Real-time query visualizer and filter controls."
  }
]
```
If an image is not yet available, the UI renders an accessible placeholder tile with the caption.

---

## 5. Local Verification Steps Before Committing
Run these verification commands in the terminal:
```bash
# 1. Verify code formatting and linting
npm run lint

# 2. Verify production build bundling
npm run build

# 3. Test locally in the browser
npm run preview
```
Visit `http://localhost:4173/projects` and `http://localhost:4173/projects/<slug>` to confirm layout, typography, tags, and responsive behavior.
