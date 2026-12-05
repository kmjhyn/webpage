import { FileText, Github, GraduationCap, Linkedin, Mail } from 'lucide-react';
import profilePic from '../../assets/profile.jpg';
import { ScrollList } from '../ScrollList';
import { CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, NAME, SCHOLAR_URL } from '../../siteConfig';

interface HomeProps {
  onNavigate: (page: string) => void;
}

// ──────────────────────────────────────────────────────────────
// EDIT HERE: News. Newest first. Add new items at the top; keep each to one sentence.
// The box shows the newest few and scrolls for older ones. How many show: NEWS_VISIBLE_* below.
// Professional updates only (new position, paper, talk, award, study…).
// ──────────────────────────────────────────────────────────────
const NEWS_VISIBLE_ON_LAPTOP = 3;
const NEWS_VISIBLE_ON_PHONE = 3;

const news = [
  { date: 'Aug 2026', text: 'Started my Ph.D. at the University of Virginia, advised by Prof. Subigya Nepal.' },
  {
    date: 'Jun 2026',
    text: (
      <>
        Attended the{' '}
        <a
          href="https://ubicomp.health/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-70"
        >
          UbiComp & Health Symposium 2026
        </a>{' '}
        at NYU Tandon.
      </>
    ),
  },
  { date: 'Jun 2026', text: 'Joined mSite Project with Prof. Subigya Nepal as a summer research assistant.' },
  { date: 'Jun 2026', text: 'Served as a reviewer for IMWUT 2026.' },
  { date: 'May 2026', text: 'Launched a field study of Social Walking App project.' },
  { date: 'Nov 2025', text: 'Led participatory design workshops for the Social Walking project.' },
  { date: 'Jul 2025', text: 'Continued in the Human-AI Technology Lab as a full-time Research Assistant.' },
  { date: 'May 2025', text: 'Completed my Master of Computer Science (M.C.S.) at the University of Virginia.' },
  { date: 'Jun 2024', text: 'Started working as a Student Researcher at the Human-AI Technology Lab.' },
];

// ──────────────────────────────────────────────────────────────
const education = [
  { degree: 'Ph.D., Computer Science', 
    school: 'University of Virginia', 
    years: 'Aug 2026–Present' },
  { degree: 'Master of Computer Science (M.C.S.)', 
    school: 'University of Virginia', 
    years: '2023–2025' },
  {
    degree: 'B.A., German Language & Literature and International Studies',
    school: 'Ewha Womans University',
    years: '2016–2021',
  },
];

const links = [
  { label: 'Email', href: `mailto:${EMAIL}`, icon: Mail },
  { label: 'CV', href: CV_URL, icon: FileText },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: Linkedin },
  { label: 'GitHub', href: GITHUB_URL, icon: Github },
  { label: 'Google Scholar', href: SCHOLAR_URL, icon: GraduationCap },
].filter((link) => link.href);

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="space-y-12">
      {/* Photo + bio */}
      <section className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
        <img
          src={profilePic}
          alt={NAME}
          className="w-40 h-40 rounded-full object-cover object-top border-4 border-dust flex-shrink-0"
        />

        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-semibold text-pine">{NAME}</h1>
            <p className="text-muted">Ph.D. student · SONDER Lab · University of Virginia</p>
          </div>

          <p className="leading-relaxed">
            I am a Ph.D. student in Computer Science at the University of Virginia, advised by Professor{' '}
            <a href="https://subigya.me/" target="_blank" rel="noopener noreferrer" className="link">
            Subigya Nepal</a>{' '} in SONDER Lab.
            I work in human-centered computing for mental health and well-being.
            I am interested in how everyday behaviors and digital traces can be translated into meaningful insights and 
            used to design technologies that support well-being.
          </p>
          <p className="leading-relaxed">
            Before computer science, worked as a marketing researcher at Ipsos Korea, 
            where I conducted consumer research and data analysis for various industries, 
            and studied German Language & Literature and International Studies at Ewha Womans
            University. Find more about my{' '}
            <button onClick={() => onNavigate('research')} className="link">
              research
            </button>
            ,{' '}
            <button onClick={() => onNavigate('work')} className="link">
              work
            </button>
            , and{' '}
            <button onClick={() => onNavigate('projects')} className="link">
              course projects
            </button>
            .
          </p>

          {/* Link row */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
            {links.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-hunter hover:text-fern transition-colors"
              >
                <Icon size={18} />
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section>
        <h2 className="section-title">News</h2>
        <ScrollList
          visibleOnLaptop={NEWS_VISIBLE_ON_LAPTOP}
          visibleOnPhone={NEWS_VISIBLE_ON_PHONE}
          label="News"
          hint="Scroll for older news"
          className="space-y-3"
        >
          {news.map((item) => (
            <li key={item.date + item.text} className="flex gap-4 sm:gap-6">
              <span className="text-muted text-sm sm:text-base w-20 sm:w-24 flex-shrink-0 pt-px sm:pt-0">
                {item.date}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ScrollList>
      </section>

      {/* Education */}
      <section>
        <h2 className="section-title">Education</h2>
        <ul className="space-y-3">
          {education.map((item) => (
            <li key={item.degree} className="flex flex-col sm:flex-row sm:justify-between gap-x-6">
              <span>
                <span className="font-medium">{item.degree}</span>
                <span className="text-muted"> · {item.school}</span>
              </span>
              <span className="text-muted text-sm sm:text-base flex-shrink-0">{item.years}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
