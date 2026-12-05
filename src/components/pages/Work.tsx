// ──────────────────────────────────────────────────────────────
// EDIT HERE: Industry work (Ipsos Korea)
// To add a case study, copy one entry in `caseStudies` and edit it.
// ──────────────────────────────────────────────────────────────
const industry = {
  company: 'Ipsos Korea',
  department: 'Customer Experience Department',
  dates: 'Mar 2021–May 2023',
  roles: [
    {
      title: 'Senior Research Executive',
      dates: 'Apr 2023–May 2023',
      description:
        'Led UX investigations for a global electronics company by analyzing user behavior across websites, apps, and chat channels to inform product decisions and guide design enhancements.',
    },
    {
      title: 'Research Executive',
      dates: 'Mar 2021–Apr 2023',
      description:
        'Conducted end-to-end customer experience research across electronics, automotive, and hospitality industries, designing surveys and interviews, analyzing multi-country data, and translating customer feedback into clear insights and UX or service improvement opportunities.',
    },
  ],
  caseStudies: [
    {
      title: 'Global Electronics Service Experience Study',
      role: 'Senior Research Executive',
      period: '2023',
      description:
        'Led a large scale global research across 50+ countries in the consumer electronics and home appliance sector, examining customer satisfaction with repair services through both qualitative and quantitative methods. Contributed to UX-focused in-person research in Europe by preparing moderator guidelines, outlining study framework, observing user sessions, and synthesizing insights into client-facing deliverables.',
      contributions: [
        'Designed and refined qualitative research guidelines used across multiple regions',
        'Conducted on-site UX observation sessions and produced behavioral insight summaries',
        'Delivered the final country-level presentation and strategic recommendations',
      ],
      methods: 'Excel, PowerPoint, qualitative & quantitative CX methodologies',
      outcome:
        'Generated actionable insights that informed service strategy and improvement priorities across global markets.',
    },
    {
      title: 'Hospitality Experience & Satisfaction Tracking',
      role: 'Research Executive',
      period: '2021–2023',
      description:
        'Supported multi-year customer satisfaction tracking research in the hospitality industry, focusing on hotel stay experiences, food & beverage services, and event services. Analyzed incoming survey data, identified shifts in user satisfaction patterns, and developed presentation materials for ongoing stakeholder updates. Participated in supplemental qualitative studies on dining experiences and wedding services in collaboration with senior researchers.',
      contributions: [
        'Transformed large survey datasets into clear, narrative-driven insight decks',
        'Contributed to qualitative analyses for supplemental studies and co-developed deliverables',
        'Helped refine recurring survey instruments used annually for customer insights',
      ],
      methods: 'Excel, PowerPoint, qualitative coding, survey analytics',
      outcome:
        'Provided continuous insights that guided service enhancements and informed annual business reviews for the client.',
    },
    {
      title: 'Telecommunications Service & Digital Product Research',
      role: 'Research Executive',
      period: '2021–2023',
      description:
        'Conducted a variety of ad-hoc research studies in the telecommunications sector, covering AI-based customer service agents, digital product adoption, new feature usability, and OTT service experience evaluation. Worked across mixed-method studies to investigate customer needs, satisfaction drivers, and product usability issues.',
      contributions: [
        'Analyzed user feedback on AI customer support tools to identify key pain points and opportunity areas',
        'Supported UX and satisfaction research for newly launched services and digital offerings',
        'Produced concise insight reports that informed product and service development teams',
      ],
      methods: 'Excel, PowerPoint, survey analysis, UX research methods',
      outcome:
        'Delivered timely insights that shaped feature planning, improved user experience, and supported decision-making across multiple service lines.',
    },
  ],
};

function IndustryWork() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-x-4">
          <h3 className="text-lg font-semibold">
            {industry.company} · <span className="font-normal">{industry.department}</span>
          </h3>
          <span className="text-muted text-sm flex-shrink-0">{industry.dates}</span>
        </div>
      </header>

      {/* Roles */}
      <ul className="space-y-5">
        {industry.roles.map((role) => (
          <li key={role.title} className="relative pl-6 border-l-2 border-dust">
            <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-sage" aria-hidden="true" />
            <p className="font-medium">
              {role.title} <span className="text-muted text-sm font-normal">· {role.dates}</span>
            </p>
            <p className="leading-relaxed">{role.description}</p>
          </li>
        ))}
      </ul>

      {/* Case studies */}
      <div className="space-y-6">
        <h4 className="font-semibold">Selected case studies</h4>
        {industry.caseStudies.map((study) => (
          <article key={study.title} className="bg-dust-light border border-dust rounded-lg p-6 space-y-4">
            <header>
              <h5 className="text-lg font-semibold">{study.title}</h5>
              <p className="text-muted text-sm">
                {study.role} · {study.period}
              </p>
            </header>
            <p className="leading-relaxed">{study.description}</p>
            <ul className="list-disc pl-5 space-y-0.5 marker:text-sage">
              {study.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              <span className="font-medium">Outcome:</span> {study.outcome}
            </p>
            <p className="text-muted text-sm">Methods & tools: {study.methods}</p>
          </article>
        ))}
      </div>
    </div>
  );
}


export function Work() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-semibold">Work</h1>
      </header>

      <section>
        <h2 className="section-title">Industry experience</h2>
        <IndustryWork />
      </section>
    </div>
  );
}
