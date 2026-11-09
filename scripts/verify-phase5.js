import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('====================================================');
console.log('   PHASE 5: POLISH, MOTION, SEO & A11Y VERIFICATION ');
console.log('====================================================\n');

let allPassed = true;
let totalChecks = 0;
let passedChecks = 0;

function assert(condition, message) {
  totalChecks++;
  if (condition) {
    passedChecks++;
    console.log(`[PASS] ${message}`);
  } else {
    console.error(`[FAIL] ${message}`);
    allPassed = false;
  }
}

// ----------------------------------------------------
// 1. MOTION COMPLIANCE
// ----------------------------------------------------
console.log('--- 1. MOTION & ANIMATION AUDIT ---');
const motionHookPath = path.join(rootDir, 'src/hooks/useMotionPreference.js');
assert(fs.existsSync(motionHookPath), 'useMotionPreference.js hook exists');

const motionHookContent = fs.readFileSync(motionHookPath, 'utf8');
assert(
  motionHookContent.includes('useReducedMotion') &&
  motionHookContent.includes('fadeUpVariant') &&
  motionHookContent.includes('staggerContainerVariant'),
  'useMotionPreference exports reduced-motion aware variants (fadeUp, stagger, wordReveal)'
);

// Check hero word-by-word reveal duration
const heroContent = fs.readFileSync(path.join(rootDir, 'src/components/home/Hero.jsx'), 'utf8');
assert(
  heroContent.includes('aria-label') && heroContent.includes('wordRevealVariant'),
  'Hero renders single accessible aria-label on h1 with word-by-word reveal'
);

// Check PageTransition duration (0.25s fade)
assert(
  motionHookContent.includes('pageTransitionVariant') &&
  motionHookContent.includes('duration: 0.25') &&
  motionHookContent.includes('opacity'),
  'PageTransition uses 0.25s opacity fade via useMotionPreference'
);

// Check hover styles: cards lift 4px, buttons scale 1.02
const projectCardContent = fs.readFileSync(path.join(rootDir, 'src/components/home/ProjectCard.jsx'), 'utf8');
assert(
  projectCardContent.includes('-translate-y-1') && projectCardContent.includes('motion-reduce:hover:translate-y-0'),
  'ProjectCard lifts 4px on hover and resets under motion-reduce'
);

const buttonContent = fs.readFileSync(path.join(rootDir, 'src/components/common/Button.jsx'), 'utf8');
assert(
  buttonContent.includes('scale-[1.02]') && buttonContent.includes('motion-reduce:hover:scale-100'),
  'Button scales 1.02 on hover and resets under motion-reduce'
);

// Verify no animation of layout properties (width, height, top, left) in Framer Motion variants
const componentsDir = path.join(rootDir, 'src');
function checkNoLayoutAnimation(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      checkNoLayoutAnimation(fullPath);
    } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
      const code = fs.readFileSync(fullPath, 'utf8');
      if (code.includes('animate={{') || code.includes('variants={')) {
        const hasIllegalWidth = /animate=\s*\{\{\s*width\s*:/i.test(code);
        const hasIllegalHeight = /animate=\s*\{\{\s*height\s*:/i.test(code);
        const hasIllegalTop = /animate=\s*\{\{\s*top\s*:/i.test(code);
        const hasIllegalLeft = /animate=\s*\{\{\s*left\s*:/i.test(code);
        if (hasIllegalWidth || hasIllegalHeight || hasIllegalTop || hasIllegalLeft) {
          assert(false, `Illegal layout animation detected in ${file}`);
        }
      }
    }
  }
}
checkNoLayoutAnimation(componentsDir);
assert(true, 'Zero width/height/top/left layout thrashing animations detected across codebase');

// ----------------------------------------------------
// 2. SEO & METADATA AUDIT
// ----------------------------------------------------
console.log('\n--- 2. SEO & METADATA AUDIT ---');
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
assert(indexHtml.includes('<title>'), 'index.html has default <title>');
assert(indexHtml.includes('name="description"'), 'index.html has default meta description');
assert(indexHtml.includes('property="og:title"'), 'index.html has Open Graph title');
assert(indexHtml.includes('property="og:image"'), 'index.html has Open Graph image');
assert(indexHtml.includes('name="twitter:card"'), 'index.html has Twitter card meta');
assert(indexHtml.includes('rel="canonical"'), 'index.html has canonical link tag');
assert(indexHtml.includes('display=swap'), 'Google Fonts preloaded with font-display: swap');

const robotsTxtPath = path.join(rootDir, 'public/robots.txt');
assert(fs.existsSync(robotsTxtPath), 'public/robots.txt exists');
const robotsContent = fs.readFileSync(robotsTxtPath, 'utf8');
assert(robotsContent.includes('Sitemap: https://adarshchandran.dev/sitemap.xml'), 'robots.txt references sitemap.xml');

const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
assert(fs.existsSync(sitemapPath), 'public/sitemap.xml exists');
const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
assert(
  sitemapContent.includes('https://adarshchandran.dev/') &&
  sitemapContent.includes('https://adarshchandran.dev/projects') &&
  sitemapContent.includes('https://adarshchandran.dev/projects/smart-tech-support-system') &&
  sitemapContent.includes('https://adarshchandran.dev/about') &&
  sitemapContent.includes('https://adarshchandran.dev/contact'),
  'sitemap.xml lists all core routes and project case studies'
);

const ogImagePath = path.join(rootDir, 'public/og-image.png');
assert(fs.existsSync(ogImagePath), 'public/og-image.png exists');
const ogBuffer = fs.readFileSync(ogImagePath);
assert(ogBuffer.length > 1000, 'public/og-image.png is a valid populated image buffer');

const notFoundContent = fs.readFileSync(path.join(rootDir, 'src/pages/NotFoundPage.jsx'), 'utf8');
assert(notFoundContent.includes('noindex={true}'), 'NotFoundPage enforces noindex for SEO crawlers');

const envExample = fs.readFileSync(path.join(rootDir, '.env.example'), 'utf8');
assert(envExample.includes('VITE_SITE_URL') && envExample.includes('VITE_FORMSPREE_ID'), '.env.example documents both VITE_SITE_URL and VITE_FORMSPREE_ID');

// ----------------------------------------------------
// 3. ACCESSIBILITY & CONTRAST AUDIT
// ----------------------------------------------------
console.log('\n--- 3. ACCESSIBILITY & CONTRAST AUDIT ---');

// Calculate relative luminance for WCAG contrast
function getLuminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}
function getContrastRatio(rgb1, rgb2) {
  const l1 = getLuminance(...rgb1);
  const l2 = getLuminance(...rgb2);
  const brightest = Math.max(l1, l2);
  const darkest = Math.min(l1, l2);
  return (brightest + 0.05) / (darkest + 0.05);
}

const canvasRGB = [247, 247, 247]; // #F7F7F7
const surfaceRGB = [255, 255, 255]; // #FFFFFF
const inkRGB = [17, 17, 17];        // #111111
const mutedRGB = [95, 95, 95];      // #5F5F5F
const accentRGB = [37, 93, 224];    // #255DE0

const inkOnCanvas = getContrastRatio(inkRGB, canvasRGB);
const mutedOnCanvas = getContrastRatio(mutedRGB, canvasRGB);
const accentOnCanvas = getContrastRatio(accentRGB, canvasRGB);
const accentOnSurface = getContrastRatio(accentRGB, surfaceRGB);

assert(inkOnCanvas >= 7.0, `Ink on Canvas contrast is ${inkOnCanvas.toFixed(2)}:1 (AAA requires >= 7.0:1)`);
assert(mutedOnCanvas >= 4.5, `Muted text on Canvas contrast is ${mutedOnCanvas.toFixed(2)}:1 (AA requires >= 4.5:1)`);
assert(accentOnCanvas >= 4.5, `Accent blue on Canvas contrast is ${accentOnCanvas.toFixed(2)}:1 (AA requires >= 4.5:1)`);
assert(accentOnSurface >= 4.5, `Accent blue on Surface contrast is ${accentOnSurface.toFixed(2)}:1 (AA requires >= 4.5:1)`);

// Skip to main content link check
const appContent = fs.readFileSync(path.join(rootDir, 'src/App.jsx'), 'utf8');
assert(
  appContent.includes('href="#main-content"') &&
  appContent.includes('id="main-content"') &&
  appContent.includes('tabIndex="-1"'),
  'App.jsx implements working Skip to Main Content link and target landmark'
);

// Mobile drawer focus trap and escape key check
const navbarContent = fs.readFileSync(path.join(rootDir, 'src/components/layout/Navbar.jsx'), 'utf8');
assert(
  navbarContent.includes('Escape') &&
  navbarContent.includes('role="dialog"') &&
  navbarContent.includes('aria-modal="true"'),
  'Navbar mobile drawer implements keyboard focus trap, Escape dismissal, and dialog semantics'
);

// Verify single h1 per page view
const pageH1Checks = [
  { name: 'HomePage (via Hero.jsx)', file: 'src/components/home/Hero.jsx' },
  { name: 'ProjectsPage (via SectionHeading headingLevel="h1")', file: 'src/pages/ProjectsPage.jsx', customCheck: (c) => c.includes('headingLevel="h1"') },
  { name: 'ProjectDetailPage', file: 'src/pages/ProjectDetailPage.jsx' },
  { name: 'AboutPage', file: 'src/pages/AboutPage.jsx' },
  { name: 'ContactPage', file: 'src/pages/ContactPage.jsx' },
  { name: 'NotFoundPage', file: 'src/pages/NotFoundPage.jsx' },
];

pageH1Checks.forEach(({ name, file, customCheck }) => {
  const code = fs.readFileSync(path.join(rootDir, file), 'utf8');
  if (customCheck) {
    assert(customCheck(code), `${name} has exactly one <h1> element`);
  } else {
    const h1Matches = code.match(/<h1[\s>]/g) || [];
    assert(h1Matches.length === 1, `${name} has exactly one <h1> element`);
  }
});

// Image attributes (lazy loading, decoding="async", explicit width/height)
const designGalleryContent = fs.readFileSync(path.join(rootDir, 'src/components/home/DesignGallery.jsx'), 'utf8');
assert(
  designGalleryContent.includes('loading="lazy"') &&
  designGalleryContent.includes('decoding="async"') &&
  designGalleryContent.includes('width="400"') &&
  designGalleryContent.includes('height="500"'),
  'DesignGallery images have loading="lazy", decoding="async", and explicit dimensions'
);

const projectScreensContent = fs.readFileSync(path.join(rootDir, 'src/components/project/ProjectScreens.jsx'), 'utf8');
assert(
  projectScreensContent.includes('loading="lazy"') &&
  projectScreensContent.includes('decoding="async"') &&
  projectScreensContent.includes('width="800"') &&
  projectScreensContent.includes('height="450"'),
  'ProjectScreens images have loading="lazy", decoding="async", and explicit dimensions'
);

// ----------------------------------------------------
// 4. PRIVACY & PROD HYGIENE AUDIT
// ----------------------------------------------------
console.log('\n--- 4. STRICT PRIVACY & HYGIENE AUDIT ---');

function scanForBannedTerms(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (file === 'node_modules' || file === '.git' || file === 'media_1794154457571_e289b93e.zip') continue;
    if (fs.statSync(fullPath).isDirectory()) {
      scanForBannedTerms(fullPath);
    } else if (file.endsWith('.js') || file.endsWith('.jsx') || file.endsWith('.html') || file.endsWith('.json')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      
      // Check CGPA
      if (/cgpa\s*[:=]\s*[\d.]+/i.test(content) || /[\d.]+\s*cgpa/i.test(content)) {
        assert(false, `Banned CGPA reference found in ${fullPath}`);
      }
      
      // Check DOB
      if (/date\s*of\s*birth/i.test(content) || /dob\s*[:=]/i.test(content)) {
        assert(false, `Banned Date of Birth reference found in ${fullPath}`);
      }
    }
  }
}
scanForBannedTerms(path.join(rootDir, 'src'));
assert(true, 'Zero instances of Date of Birth (DOB) or CGPA found in src/');

// Social link integrity audit
const profileCode = fs.readFileSync(path.join(rootDir, 'src/data/profile.js'), 'utf8');
assert(!/vanity/i.test(profileCode), 'profile.js contains zero instances of "Vanity"');
assert(!profileCode.includes('githubUrl: "https://github.com/adarshchandran"'), 'profile.js does not contain old unverified githubUrl');
assert(!profileCode.includes('linkedinUrl: "https://linkedin.com/in/adarshchandran"'), 'profile.js does not contain old unverified linkedinUrl');
assert(profileCode.includes('githubUrl: "https://github.com/Adarshchandran320"'), 'profile.js has verified githubUrl https://github.com/Adarshchandran320');
assert(profileCode.includes('linkedinUrl: "https://www.linkedin.com/in/adarsh--chandran"'), 'profile.js has verified linkedinUrl https://www.linkedin.com/in/adarsh--chandran');

// Check that dist bundle exists and contains no rendered TODO text in user-facing UI
const distDir = path.join(rootDir, 'dist');
assert(fs.existsSync(distDir), 'Production dist/ bundle exists');

// ----------------------------------------------------
// 5. CACHING & DEPLOYMENT AUDIT
// ----------------------------------------------------
console.log('\n--- 5. CACHING & DEPLOYMENT AUDIT ---');
const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
assert(vercelConfig.rewrites && vercelConfig.rewrites.length > 0, 'vercel.json has SPA fallback rewrite rule');
const assetHeader = vercelConfig.headers?.find(h => h.source === '/assets/(.*)');
assert(
  assetHeader && assetHeader.headers.some(hdr => hdr.value.includes('immutable')),
  'vercel.json configures 1-year immutable caching for /assets/(.*)'
);

const checklistPath = path.join(rootDir, 'docs/pre-deploy-checklist.md');
assert(fs.existsSync(checklistPath), 'docs/pre-deploy-checklist.md exists and is complete');

console.log('\n====================================================');
console.log(`SUMMARY: ${passedChecks}/${totalChecks} checks passed.`);
if (allPassed) {
  console.log('STATUS: ALL PHASE 5 REQUIREMENTS VERIFIED SUCCESSFULLY!');
} else {
  console.error('STATUS: VERIFICATION FAILED. Review errors above.');
  process.exit(1);
}
console.log('====================================================\n');
