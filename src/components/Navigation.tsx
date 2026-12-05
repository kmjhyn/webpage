import { CV_URL, NAME } from '../siteConfig';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'research', label: 'Research' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
];

const itemClass = 'px-3 sm:px-4 py-1.5 rounded-md transition-colors';

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dust-light border-b border-dust">
      <div className="max-w-4xl mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => onNavigate('home')}
          className="text-lg font-semibold text-pine hover:text-hunter transition-colors"
        >
          {NAME}
        </button>

        <div className="flex items-center gap-1 text-sm sm:text-base">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-current={currentPage === item.id ? 'page' : undefined}
              className={`${itemClass} ${
                currentPage === item.id
                  ? 'bg-hunter text-white'
                  : 'text-pine hover:bg-dust'
              }`}
            >
              {item.label}
            </button>
          ))}
          {/* CV opens the PDF directly in a new tab */}
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${itemClass} text-pine hover:bg-dust`}
          >
            CV
          </a>
        </div>
      </div>
    </nav>
  );
}
