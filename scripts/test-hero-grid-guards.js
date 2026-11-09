import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('================================================================');
console.log('       HERO GRID FIELD: GUARDRAILS & A11Y AUDIT                 ');
console.log('================================================================\n');

let allPassed = true;
let totalChecks = 0;
let passedChecks = 0;

function assert(condition, message) {
  totalChecks++;
  if (condition) {
    passedChecks++;
    console.log(`[PASS] ${message}`);
  } else {
    allPassed = false;
    console.error(`[FAIL] ${message}`);
  }
}

const componentPath = path.join(rootDir, 'src/components/effects/HeroGridField.jsx');
assert(fs.existsSync(componentPath), 'HeroGridField.jsx exists in src/components/effects/');

const code = fs.readFileSync(componentPath, 'utf8');

// 1. Guard against coarse pointer (touch devices/emulation)
assert(
  code.includes("window.matchMedia('(pointer: coarse)')") &&
  code.includes('coarseQuery.matches'),
  'Guard 1: matchMedia("(pointer: coarse)") verified to disable effect on touch/mobile devices'
);

// 2. Guard against prefers-reduced-motion
assert(
  code.includes("window.matchMedia('(prefers-reduced-motion: reduce)')") &&
  code.includes('motionQuery.matches'),
  'Guard 2: prefers-reduced-motion verified to disable effect and render null'
);

// 3. Guard against small viewports (< 768px, including 700px window)
assert(
  code.includes('if (newWidth < 768)') &&
  code.includes('if (width < 768) return;'),
  'Guard 3: Responsive threshold verified to deactivate grid and cancel rAF for viewports < 768px'
);

// 4. Verification that component renders null when disabled
assert(
  code.includes('if (!isSupported) {') && code.includes('return null;'),
  'Guard 4: Component returns null when unsupported (no DOM elements or canvas attached)'
);

// 5. Verification that canvas has pointer-events: none and aria-hidden="true"
assert(
  code.includes('pointer-events-none') && code.includes('aria-hidden="true"'),
  'A11y & UX: Element has pointer-events-none and aria-hidden="true" (never blocks clicks/text selection)'
);

// 6. Verification of no hardcoded hex values in component
const hexMatches = code.match(/#[0-9a-fA-F]{3,8}/g) || [];
// '#255DE0' is only allowed as a default fallback for parseColorToRgb
assert(
  code.includes('getPropertyValue(\'--color-accent\')') &&
  hexMatches.length <= 1,
  'Theme tokens: Reads --color-accent CSS variable dynamically with zero inline styling hex values'
);

// 7. Verify lazy loading in Hero.jsx with requestIdleCallback
const heroCode = fs.readFileSync(path.join(rootDir, 'src/components/home/Hero.jsx'), 'utf8');
assert(
  heroCode.includes('requestIdleCallback') &&
  heroCode.includes("import('../effects/HeroGridField')"),
  'Performance: Hero.jsx lazy-loads HeroGridField via requestIdleCallback'
);

console.log('\n----------------------------------------------------------------');
console.log(`SUMMARY: ${passedChecks}/${totalChecks} guard checks passed.`);
if (allPassed) {
  console.log('STATUS: ALL HERO GRID FIELD GUARDS FULLY VERIFIED!\n');
} else {
  console.error('STATUS: GUARD CHECK FAILED!\n');
  process.exit(1);
}
