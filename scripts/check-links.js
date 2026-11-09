import { profile } from '../src/data/profile.js';

/**
 * Build-time validation script for social profile URLs in src/data/profile.js.
 * Fails npm run build if githubUrl or linkedinUrl is invalid, non-https, not on expected domains,
 * or contains placeholder terms like "TODO" or "Vanity".
 */
console.log('>>> Running social links validation check (scripts/check-links.js)...');

const errors = [];

function validateUrl(val, fieldName, expectedDomain) {
  if (!val || typeof val !== 'string' || val.trim().length === 0) {
    errors.push(`[FAIL] ${fieldName} is missing, null, or empty in src/data/profile.js.`);
    return;
  }

  const trimmed = val.trim();

  // Banned placeholder check
  if (/todo/i.test(trimmed)) {
    errors.push(`[FAIL] ${fieldName} contains unpopulated placeholder 'TODO': "${trimmed}".`);
  }
  if (/vanity/i.test(trimmed)) {
    errors.push(`[FAIL] ${fieldName} contains invalid placeholder 'Vanity': "${trimmed}".`);
  }
  if (trimmed.startsWith('<') || trimmed.endsWith('>')) {
    errors.push(`[FAIL] ${fieldName} contains invalid literal angle brackets: "${trimmed}". Must be a valid https URL.`);
  }

  // URL parsing & protocol/host verification
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      errors.push(`[FAIL] ${fieldName} protocol must be 'https:', received '${parsed.protocol}'.`);
    }
    const host = parsed.hostname.toLowerCase();
    const matchesDomain = host === expectedDomain || host === `www.${expectedDomain}` || host.endsWith(`.${expectedDomain}`);
    if (!matchesDomain) {
      errors.push(`[FAIL] ${fieldName} host must be on ${expectedDomain}, received '${parsed.hostname}'.`);
    }
  } catch {
    errors.push(`[FAIL] ${fieldName} is not a valid parseable URL: "${trimmed}".`);
  }
}

// 1. Validate GitHub URL
validateUrl(profile.githubUrl, 'githubUrl', 'github.com');

// 2. Validate LinkedIn URL
validateUrl(profile.linkedinUrl, 'linkedinUrl', 'linkedin.com');

if (errors.length > 0) {
  console.error('\n============================================================');
  console.error('BUILD CHECK FAILED: Invalid social profile link(s) detected:');
  errors.forEach(err => console.error(`  - ${err}`));
  console.error('============================================================\n');
  process.exit(1);
}

console.log(`[PASS] GitHub URL verified: ${profile.githubUrl}`);
console.log(`[PASS] LinkedIn URL verified: ${profile.linkedinUrl}`);
console.log('>>> Social links check passed successfully.\n');
