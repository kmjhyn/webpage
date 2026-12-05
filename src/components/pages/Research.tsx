import { NAME } from '../../siteConfig';
import { ScrollList } from '../ScrollList';

interface ResearchProject {
  name: string;
  summary: string; // the concept: what the project is about (no unpublished findings)
  role: string[]; // what you did
}

interface Position {
  lab: string; // leave '' to show only the university
  labUrl?: string;
  university: string;
  role: string;
  dates: string;
  advisor?: string;
  description?: string;
  projects: ResearchProject[];
}

interface Paper {
  authors: string; // your name is bolded automatically
  title: string;
  venue: string;
  year: string;
  url?: string;
}

// ──────────────────────────────────────────────────────────────
// EDIT HERE: Research interests (one short line)
// ──────────────────────────────────────────────────────────────
const interests =
  'Personal health informatics and self-tracking · Human-centered computing for health and well-being · Mobile sensing';

// ──────────────────────────────────────────────────────────────
// EDIT HERE: Current research
//   - lab / advisor: fill in once you have them ('' = hidden)
//   - projects: add current projects in the same
//     shape as the Social Walking entry further down. Nothing shows while the list is empty.
// ──────────────────────────────────────────────────────────────
const current: Position[] = [
  {
    lab: 'SONDER Lab',
    // labUrl: 'PASTE-LINK-HERE',
    advisor: 'Prof. Subigya Nepal',
    university: 'University of Virginia',
    role: 'Ph.D. Student',
    dates: 'Aug 2026–Present',
    description: '',
    projects: [
      // Add projects here once they can be public. Drafts: PRIVATE_NOTES.md (local only).
    ],
  },
];

// ──────────────────────────────────────────────────────────────
// EDIT HERE: Previous research
// Concept, project name and role only. No analysis or findings (unpublished).
// ──────────────────────────────────────────────────────────────
const previous: Position[] = [
  {
    lab: 'Human-AI Technology Lab',
    labUrl: 'https://hai-lab-uva.github.io/',
    university: 'University of Virginia',
    role: 'M.C.S. Student Researcher → Research Assistant',
    dates: 'Jun 2024–Summer 2026',
    advisor: 'Prof. Afsaneh Doryab',
    description:
      'The lab works on human-centered computing, personal health informatics, and mobile sensing: understanding everyday behaviors and using digital traces to design technologies that support well-being.',
    projects: [
      {
        name: 'Social Walking',
        summary:
          'How paired walking can encourage physical activity and social connection among young adults, and what a co-walking mobile app should offer to support it.',
        role: [
          'Designed multi-phase, mixed-methods user studies',
          'Led a two-phase participatory design workshop and an online survey to identify user needs and co-create app features',
          'Developed surveys and app-based measurement tools, and helped define the core app features',
        ],
      },
      {
        name: 'Digital Footprints',
        summary:
          "How people's personal digital history data can be connected with their self-reported emotional and physical states, and visualized to support reflection on daily routines, energy, and physical activity.",
        role: [
          'Ran a pilot study collecting personal digital history data alongside self-reports',
          'Explored data structures and parsing methods for the collected data',
          'Contributed to prototyping an interactive dashboard of temporal and spatial patterns',
        ],
      },
      {
        name: 'School Mental Health Re-entry App',
        summary:
          "A mobile app to support students' mental health and well-being during the transition back to school after emergency department visits.",
        role: [
          'Designed a prototype app to demonstrate and evaluate its usability and effectiveness on continuous mental health support for students',
          'Participated in running Focus group discussions with students, caregivers, ED clinicians, and school staff to identify user needs in app features',
        ],
      },
    ],
  },
];

// ──────────────────────────────────────────────────────────────
// EDIT HERE: Papers. The section appears once this list has an entry. Newest first.
// The box shows the newest few and scrolls for older ones. How many show: PAPERS_VISIBLE_* below.
// Example:
//   { authors: 'Ji Hyun Kim, A. Coauthor, B. Advisor', title: 'Paper title',
//     venue: 'Proceedings of CHI', year: '2027', url: 'https://doi.org/...' },
// ──────────────────────────────────────────────────────────────
const PAPERS_VISIBLE_ON_LAPTOP = 3;
const PAPERS_VISIBLE_ON_PHONE = 3;

const papers: Paper[] = [
  // Add papers here once they're published. Drafts: PRIVATE_NOTES.md (local only).
];

function PositionEntry({ position }: { position: Position }) {
  const title = position.lab ? `${position.lab}, ${position.university}` : position.university;

  return (
    <article className="bg-dust-light border border-dust rounded-lg p-6 space-y-4">
      <header>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-x-4">
          <h3 className="text-lg font-semibold">
            {position.labUrl ? (
              <a href={position.labUrl} target="_blank" rel="noopener noreferrer" className="link">
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          <span className="text-muted text-sm flex-shrink-0">{position.dates}</span>
        </div>
        <p className="text-muted">
          {position.role}
          {position.advisor && <> · Advisor: {position.advisor}</>}
        </p>
      </header>

      {position.description && <p className="leading-relaxed">{position.description}</p>}

      {position.projects.map((project) => (
        <div key={project.name} className="border-l-4 border-sage pl-4 space-y-1">
          <h4 className="font-semibold">{project.name}</h4>
          <p className="leading-relaxed">{project.summary}</p>
          {project.role.length > 0 && (
            <ul className="list-disc pl-5 space-y-0.5 marker:text-sage">
              {project.role.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </article>
  );
}

function Authors({ authors }: { authors: string }) {
  const parts = authors.split(NAME);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <strong>{NAME}</strong>}
        </span>
      ))}
    </>
  );
}

export function Research() {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Research</h1>
        <p className="text-muted">{interests}</p>
      </header>

      {papers.length > 0 && (
        <section>
          <h2 className="section-title">Papers</h2>
          <ScrollList
            visibleOnLaptop={PAPERS_VISIBLE_ON_LAPTOP}
            visibleOnPhone={PAPERS_VISIBLE_ON_PHONE}
            label="Papers"
            hint="Scroll for more papers"
            className="space-y-4"
          >
            {papers.map((paper) => (
              <li key={paper.title} className="leading-relaxed">
                <Authors authors={paper.authors} />. {paper.title}. <em>{paper.venue}</em>, {paper.year}.
                {paper.url && (
                  <>
                    {' '}
                    <a href={paper.url} target="_blank" rel="noopener noreferrer" className="link">
                      [link]
                    </a>
                  </>
                )}
              </li>
            ))}
          </ScrollList>
        </section>
      )}

      <section>
        <h2 className="section-title">Current</h2>
        <div className="space-y-6">
          {current.map((position) => (
            <PositionEntry key={position.role + position.dates} position={position} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Previous</h2>
        <div className="space-y-6">
          {previous.map((position) => (
            <PositionEntry key={position.role + position.dates} position={position} />
          ))}
        </div>
      </section>
    </div>
  );
}
