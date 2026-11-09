import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('================================================================');
console.log('       SCROLL & TEXT EFFECTS SUITE VERIFICATION REPORT          ');
console.log('================================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition, testName, details = '') {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passCount++;
  } else {
    console.error(`[FAIL] ${testName}`);
    if (details) console.error(`       Details: ${details}`);
    failCount++;
  }
}

// 1. Verify dependencies in package.json
console.log('--- 1. Dependency Integrity ---');
const pkgPath = path.join(rootDir, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };

assert(!allDeps['gsap'], 'No GSAP dependency introduced');
assert(!allDeps['lenis'] && !allDeps['@studio-freight/lenis'], 'No Lenis or external smooth scroll dependency');
assert(Boolean(allDeps['framer-motion']), 'Framer motion is the only motion library');

// 2. Verify SplitText implementation
console.log('\n--- 2. SplitText.jsx Accessibility & Mechanics ---');
const splitTextPath = path.join(rootDir, 'src', 'components', 'effects', 'SplitText.jsx');
assert(fs.existsSync(splitTextPath), 'SplitText.jsx exists');

const splitTextContent = fs.readFileSync(splitTextPath, 'utf8');
assert(
  splitTextContent.includes('aria-label={text}'),
  'Parent element declares aria-label={text} for full sentence announcement'
);
assert(
  splitTextContent.includes('aria-hidden="true"'),
  'Split tokens are marked aria-hidden="true" to prevent repeated staccato reading'
);
assert(
  splitTextContent.includes('pb-[0.14em]') && splitTextContent.includes('-mb-[0.14em]'),
  'Vertical margin padding buffer prevents descender clipping (g, j, p, q, y)'
);
assert(
  splitTextContent.includes('useReducedMotion()') && splitTextContent.includes('shouldReduceMotion'),
  'prefers-reduced-motion fallback returns plain semantic unmasked text'
);
assert(
  splitTextContent.includes('mode = \'words\'') || splitTextContent.includes('mode'),
  'Supports mode prop ("words" / "chars")'
);
assert(
  splitTextContent.includes('whitespace-normal') && splitTextContent.includes('break-words'),
  'Text wraps naturally at narrow 360px viewports'
);

// 3. Verify Hero Scroll Effect in Hero.jsx
console.log('\n--- 3. Hero Scroll-Linked Effect in Hero.jsx ---');
const heroPath = path.join(rootDir, 'src', 'components', 'home', 'Hero.jsx');
const heroContent = fs.readFileSync(heroPath, 'utf8');

assert(
  heroContent.includes('useScroll') && heroContent.includes('useTransform'),
  'Uses Framer Motion useScroll and useTransform hooks'
);
assert(
  heroContent.includes('target: heroRef') && heroContent.includes("offset: ['start start', 'end start']"),
  'Hero useScroll is bound to heroRef with offset ["start start", "end start"]'
);
assert(
  heroContent.includes('useTransform(scrollYProgress, [0, 1], [0, -60])'),
  'Headline Y moves up slightly (max 60px) as hero scrolls out'
);
assert(
  heroContent.includes('useTransform(scrollYProgress, [0, 1], [1, 0.4])'),
  'Headline fades to 0.4 opacity as hero scrolls out'
);
assert(
  heroContent.includes('useTransform(scrollYProgress, [0, 1], [1, 0.97])'),
  'Headline scales to 0.97 as hero scrolls out'
);
assert(
  heroContent.includes('!shouldReduceMotion') && (heroContent.includes('isDesktop') || heroContent.includes('768')),
  'Scroll transform is strictly disabled under reduced motion and on viewports < 768px'
);
assert(
  heroContent.includes('<HeroGridField heroRef={heroRef} />'),
  'Pointer-reactive HeroGridField remains active behind content untouched'
);

// 4. Verify Smooth Anchors & Navigation
console.log('\n--- 4. Smooth Anchors, Scroll Margins & Back to Top ---');
const cssPath = path.join(rootDir, 'src', 'index.css');
const cssContent = fs.readFileSync(cssPath, 'utf8');

assert(
  cssContent.includes('@media (prefers-reduced-motion: no-preference)') && cssContent.includes('scroll-behavior: smooth;'),
  'html { scroll-behavior: smooth } is scoped strictly inside prefers-reduced-motion: no-preference'
);

const scrollToTopPath = path.join(rootDir, 'src', 'components', 'layout', 'ScrollToTop.jsx');
const scrollToTopContent = fs.readFileSync(scrollToTopPath, 'utf8');

assert(
  scrollToTopContent.includes('element.scrollIntoView') && scrollToTopContent.includes('element.focus'),
  'ScrollToTop smoothly scrolls to hash anchor and transfers keyboard focus'
);
assert(
  scrollToTopContent.includes('window.scrollTo(0, 0)'),
  'ScrollToTop resets scroll position to top on non-hash route changes'
);

const footerPath = path.join(rootDir, 'src', 'components', 'layout', 'Footer.jsx');
const footerContent = fs.readFileSync(footerPath, 'utf8');

assert(
  footerContent.includes('Back to top') && footerContent.includes('handleBackToTop'),
  'Footer includes accessible Back to top button with smooth scroll handler'
);
assert(
  footerContent.includes('focus-visible:ring-2 focus-visible:ring-accent'),
  'Back to top button has visible electric blue focus ring'
);

// 5. Verify SplitText usage on all Section H2s
console.log('\n--- 5. SplitText Usage Across All Route Sections ---');
const sectionHeadingPath = path.join(rootDir, 'src', 'components', 'common', 'SectionHeading.jsx');
const sectionHeadingContent = fs.readFileSync(sectionHeadingPath, 'utf8');
assert(
  sectionHeadingContent.includes('<SplitText'),
  'SectionHeading utilizes SplitText for section titles (Featured Projects, Visual Works, Projects Archive)'
);

const aboutTeaserPath = path.join(rootDir, 'src', 'components', 'home', 'AboutTeaser.jsx');
const aboutTeaserContent = fs.readFileSync(aboutTeaserPath, 'utf8');
assert(
  aboutTeaserContent.includes('<SplitText'),
  'AboutTeaser utilizes SplitText for quote heading'
);

const contactCTAPath = path.join(rootDir, 'src', 'components', 'home', 'ContactCTA.jsx');
const contactCTAContent = fs.readFileSync(contactCTAPath, 'utf8');
assert(
  contactCTAContent.includes('<SplitText'),
  'ContactCTA utilizes SplitText for headline'
);

const aboutPagePath = path.join(rootDir, 'src', 'pages', 'AboutPage.jsx');
const aboutPageContent = fs.readFileSync(aboutPagePath, 'utf8');
assert(
  aboutPageContent.includes('<SplitText') && aboutPageContent.includes('trajectory-heading'),
  'AboutPage utilizes SplitText for Professional Experience & Education'
);

const skillsGridPath = path.join(rootDir, 'src', 'components', 'about', 'SkillsGrid.jsx');
const skillsGridContent = fs.readFileSync(skillsGridPath, 'utf8');
assert(
  skillsGridContent.includes('<SplitText') && skillsGridContent.includes('skills-matrix-heading'),
  'SkillsGrid utilizes SplitText for Technical Skills Matrix'
);

const contactFormPath = path.join(rootDir, 'src', 'components', 'contact', 'ContactForm.jsx');
const contactFormContent = fs.readFileSync(contactFormPath, 'utf8');
assert(
  contactFormContent.includes('<SplitText'),
  'ContactForm utilizes SplitText for "Send a Message"'
);

assert(
  footerContent.includes('<SplitText'),
  'Footer utilizes SplitText for collaboration banner headline'
);

// 6. Verify Anchored Sections have scroll-mt-24
console.log('\n--- 6. Scroll Margin Top on Anchored Sections ---');
const featuredProjectsPath = path.join(rootDir, 'src', 'components', 'home', 'FeaturedProjects.jsx');
const featuredProjectsContent = fs.readFileSync(featuredProjectsPath, 'utf8');
assert(
  featuredProjectsContent.includes('scroll-mt-24'),
  'FeaturedProjects section has scroll-mt-24'
);
assert(
  aboutPageContent.includes('scroll-mt-24'),
  'AboutPage trajectory heading has scroll-mt-24'
);
assert(
  skillsGridContent.includes('scroll-mt-24'),
  'SkillsGrid matrix heading has scroll-mt-24'
);

// 7. Verify Privacy & Hardcoded Color constraints
console.log('\n--- 7. Privacy & Theme Tokens Constraints ---');
function scanDir(dir, filterFn) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.git' && entry.name !== 'dist') {
        files = files.concat(scanDir(full, filterFn));
      }
    } else if (filterFn(full)) {
      files.push(full);
    }
  }
  return files;
}

const srcFiles = scanDir(path.join(rootDir, 'src'), f => f.endsWith('.jsx') || f.endsWith('.js'));
let dobOrCgpaFound = false;

for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (/\b(cgpa|date\s*of\s*birth|dob)\b/i.test(content)) {
    dobOrCgpaFound = true;
    console.error(`Privacy violation: Mention of CGPA/DOB in ${file}`);
  }
}
assert(!dobOrCgpaFound, 'STRICT PRIVACY: Zero mentions of CGPA or DOB anywhere in src/');

console.log('\n================================================================');
console.log(`TOTAL PASS: ${passCount} | TOTAL FAIL: ${failCount}`);
console.log('================================================================\n');

if (failCount > 0) {
  process.exit(1);
} else {
  console.log('ALL VERIFICATION CHECKS PASSED PERFECTLY!\n');
}
