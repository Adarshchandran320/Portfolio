# Pre-Deploy Checklist: Adarsh Chandran Developer Portfolio

Before deploying this portfolio to Vercel or any production hosting provider, complete and verify every item on this checklist.

---

## 1. Environment Variables
Configure these variables in your deployment dashboard (e.g. Vercel Project Settings > Environment Variables):

- [ ] **`VITE_FORMSPREE_ID`**
  - **Required for contact submissions.** Set this to your actual Formspree form ID (e.g., `mqkeqxyz`).
  - *Note:* In production, if this variable is missing or empty, the contact form will show an informative error banner with a direct `mailto:` fallback—it will never fake success.
- [ ] **`VITE_SITE_URL`**
  - Set to your canonical production URL: `https://adarshchandran.dev` (or your custom domain).
  - Used for canonical URLs, Open Graph tags, and Twitter Cards.

---

## 2. Static Assets Replacement
Replace the following placeholder assets in `/public` with your final production files:

- [ ] **`public/resume.pdf`**
  - Replace the placeholder PDF with your real resume document (`Adarsh_Chandran_Resume.pdf`).
  - Verify that clicking "Download Resume" in the header and hero triggers a clean download.
- [ ] **`public/og-image.png`**
  - *Current Status:* An initial 1200x630 branded placeholder graphic has been generated.
  - *Action:* Replace with your final 1200x630 custom Open Graph social card preview image before launch.
- [ ] **Project Screenshots (`public/projects/<slug>/`)**
  - When real screenshots are captured, place them under `public/projects/<slug>/` and update the `screens` array in `src/data/projects.js`.
  - The UI currently hides the screenshot gallery if `screens` is `null` or empty.
- [ ] **Design Poster Graphics (`public/design/`)**
  - Confirm the 4 posters (`poster-01-typography.png`, `poster-02-cyberpunk.png`, `poster-03-editorial.png`, `poster-04-geometric.png`) are finalized.

---

## 3. Data & Privacy Verification
Check `src/data/profile.js` and `src/data/projects.js`:

- [ ] **Privacy Guardrails (STRICT)**
  - Confirm **NO** Date of Birth (DOB) appears anywhere in the codebase or public assets.
  - Confirm **NO** CGPA appears anywhere in the codebase or public assets.
  - Confirm no personal phone numbers or home addresses are listed.
- [ ] **Project Data & URLs**
  - Fill in `liveUrl` and `githubUrl` when repositories and live instances become public.
  - Any URL left as `null` will have its button automatically hidden—no dead links or "TODO" labels will appear in the UI.
  - Keep role descriptions faithful to your brief ("Python Full Stack Developer building AI-powered apps").
- [x] **Social & Contact Links (Configured & Verified in `src/data/profile.js`)**
  - Verified active contact email: `profile.email` (`adarshchandran320@gmail.com`).
  - Verified active GitHub profile: `profile.githubUrl` (`https://github.com/Adarshchandran320`).
  - Verified active LinkedIn profile: `profile.linkedinUrl` (`https://www.linkedin.com/in/adarsh--chandran`).
  - Click both links on the deployed site to verify they open your live profiles in a new tab without redirection issues.

---

## 4. Local Build & Quality Verification
Run these commands from the project root:

```bash
# 1. Check code quality and formatting
npm run lint

# 2. Compile production build
npm run build

# 3. Test the built production bundle locally
npm run preview
```

- [ ] `npm run lint` passes with 0 errors and 0 warnings.
- [ ] `npm run build` completes cleanly and outputs optimized chunks in `dist/`.
- [ ] `npm run preview` launches successfully at `http://localhost:4173/`.
- [ ] In preview mode, navigate through all routes:
  - `/` (Home)
  - `/projects` (Projects Index)
  - `/projects/smart-tech-support-system` (Case Study)
  - `/projects/healthcare-management-solution` (Case Study)
  - `/projects/real-estate-price-prediction` (Case Study)
  - `/projects/sports-arena-platform` (Case Study)
  - `/about` (About & Experience)
  - `/contact` (Contact Form)
  - `/any-unknown-route` (Accessible 404 page with `noindex`)
- [ ] Test the "Skip to main content" link with the `Tab` key.
- [ ] Test keyboard navigation and verify the electric cobalt focus rings (`focus-visible:ring-accent`).
- [ ] Test with system setting "Reduce motion" enabled: confirm all transitions switch to instant or subtle opacity fades.

---

## 5. Deployment Step (Vercel)
Once the above checks pass:
- [ ] Connect repository to Vercel.
- [ ] Set Framework Preset to **Vite**.
- [ ] Add `VITE_FORMSPREE_ID` and `VITE_SITE_URL` to Environment Variables.
- [ ] Deploy and verify live site.
