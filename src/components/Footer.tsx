import { ArrowUp } from 'lucide-react';
import { LAST_UPDATED, NAME } from '../siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-dust bg-dust-light">
      <div className="max-w-4xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {NAME} · Last updated {LAST_UPDATED}
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-1 text-hunter hover:text-fern transition-colors"
        >
          <ArrowUp size={16} />
          Back to top
        </button>
      </div>
    </footer>
  );
}
