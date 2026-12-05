// Site-wide settings. Edit these by hand.

// Shown in the footer. Change it only for real content updates, not small fixes.
export const LAST_UPDATED = 'November 2026';

export const NAME = 'Ji Hyun Kim';
export const EMAIL = 'mqa4qu@virginia.edu';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/jihyunkim1620/';
export const GITHUB_URL = 'https://github.com/kmjhyn';
// Add when you have a profile, e.g. 'https://scholar.google.com/citations?user=XXXX'.
// The link appears on Home automatically once this is non-empty.
export const SCHOLAR_URL = '';

// The CV lives in public/, so it keeps this exact filename in the built site.
// To update it, replace public/JiHyun_Kim_CV.pdf with the new file (same name).
export const CV_URL = `${import.meta.env.BASE_URL}JiHyun_Kim_CV.pdf`;

// GoatCounter visitor stats. Leave empty to turn analytics off.
// Just the code, the part before .goatcounter.com (the script itself is added in src/analytics.ts).
// Stats dashboard: https://kmjhyn.goatcounter.com
export const GOATCOUNTER_CODE = 'kmjhyn';
