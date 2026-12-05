import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './components/pages/Home';
import { Research } from './components/pages/Research';
import { Work } from './components/pages/Work';
import { Projects } from './components/pages/Projects';

const PAGES = ['home', 'research', 'work', 'projects'];

// Old page links (from before the Dec 2026 restructure) go to the page that has that content now.
const OLD_PAGES: Record<string, string> = {
  about: 'home',
  education: 'home',
  blog: 'home',
  'ewha-activities': 'home',
  'research-portfolio': 'research',
  'work-portfolio': 'work',
};

function pageFromHash() {
  const hash = window.location.hash.slice(1);
  if (PAGES.includes(hash)) return hash;
  return OLD_PAGES[hash] ?? 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(pageFromHash);

  // Hash-based routing (#research, #work, #projects)
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(pageFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: string) => {
    window.location.hash = page;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 pt-28 pb-12">
        {currentPage === 'home' && <Home onNavigate={handleNavigate} />}
        {currentPage === 'research' && <Research />}
        {currentPage === 'work' && <Work />}
        {currentPage === 'projects' && <Projects />}
      </main>
      <Footer />
    </div>
  );
}
