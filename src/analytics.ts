import { GOATCOUNTER_CODE } from './siteConfig';

// GoatCounter: privacy-friendly visitor stats (no cookies).
// The site uses hash URLs (#research, #projects), which GoatCounter ignores by default,
// so we turn off its automatic count and count each page change ourselves.

declare global {
  interface Window {
    goatcounter?: {
      no_onload?: boolean;
      count?: (opts: { path: string }) => void;
    };
  }
}

function countCurrentPage() {
  const page = window.location.hash.slice(1) || 'home';
  window.goatcounter?.count?.({ path: `/${page}` });
}

export function startAnalytics() {
  if (!GOATCOUNTER_CODE) return;
  // Don't count your own visits while editing with `npm run dev`.
  if (import.meta.env.DEV) return;

  window.goatcounter = { no_onload: true };

  const script = document.createElement('script');
  script.async = true;
  script.src = '//gc.zgo.at/count.js';
  script.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  script.addEventListener('load', () => {
    countCurrentPage();
    window.addEventListener('hashchange', countCurrentPage);
  });
  document.body.appendChild(script);
}
