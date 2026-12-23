import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { Header } from './components/Header';
import { ProjectCardImage } from './components/ProjectCardImage';
import { ProjectModal } from './components/ProjectModal';
import { WritingModal } from './components/WritingModal';
import { DEFAULT_PORTFOLIO, STORAGE_KEY } from './data/defaultPortfolio';
import type { PortfolioData, ProjectCategory } from './types/portfolio';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Product',
  'Engineering',
  'Experiments',
];

function loadInitialPortfolio(): PortfolioData {
  if (typeof window === 'undefined') return DEFAULT_PORTFOLIO;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO,
      ...parsed,
      metrics: parsed.metrics?.length ? parsed.metrics : DEFAULT_PORTFOLIO.metrics,
      capabilities: parsed.capabilities?.length
        ? parsed.capabilities
        : DEFAULT_PORTFOLIO.capabilities,
      projects: Array.isArray(parsed.projects)
        ? parsed.projects
        : DEFAULT_PORTFOLIO.projects,
      experience: Array.isArray(parsed.experience)
        ? parsed.experience
        : DEFAULT_PORTFOLIO.experience,
      writing: Array.isArray(parsed.writing)
        ? parsed.writing
        : DEFAULT_PORTFOLIO.writing,
      socials: Array.isArray(parsed.socials)
        ? parsed.socials
        : DEFAULT_PORTFOLIO.socials,
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(loadInitialPortfolio);
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [aboutImgError, setAboutImgError] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors in restricted browser contexts.
    }
  }, [data]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return data.projects;
    return data.projects.filter((project) => project.category === activeFilter);
  }, [data.projects, activeFilter]);

  const selectedProjectIndex = selectedProjectId
    ? data.projects.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject =
    selectedProjectIndex >= 0 ? data.projects[selectedProjectIndex] : null;

  const selectedNoteIndex = selectedNoteId
    ? data.writing.findIndex((n) => n.id === selectedNoteId)
    : -1;
  const selectedNote =
    selectedNoteIndex >= 0 ? data.writing[selectedNoteIndex] : null;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleReset = () => {
    setData(DEFAULT_PORTFOLIO);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  const marqueePhrase =
    'selected works · interface engineering · product design · writing · experiments · ';

  return (
    <div id="top" className="min-h-screen bg-[#F6F7F8] text-[#111315]">
      <Header
        name={data.name}
        onContactClick={() => scrollToSection('contact')}
      />

      <main>
        {/* Hero Split */}
        <section className="mx-auto max-w-[1200px] px-6 pb-12 pt-10 md:px-10 md:pb-16 md:pt-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between gap-10 lg:col-span-6 lg:py-4">
              <div className="space-y-6">
                <p className="text-sm font-medium text-[#525860]">
                  {data.kicker}
                </p>
                <h1 className="text-balance font-display text-[clamp(2.4rem,4.5vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#111315]">
                  {data.heroHeadline}
                </h1>
                <p className="max-w-lg text-base leading-[1.65] text-[#525860] sm:text-[17px]">
                  {data.heroLead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('work')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111315] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
                >
                  View selected work
                  <ArrowDownRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#111315] underline decoration-[#C5CAD3] underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8]"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-4 w-4 text-[#1D4ED8]" />
                      Email copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#525860]" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#E2E5E9] bg-[#ECEEF1] sm:min-h-[380px] lg:min-h-[440px]">
                {!heroImgError ? (
                  <img
                    src={data.heroImageUrl}
                    alt={data.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-8 text-[#111315]">
                    <span className="font-mono text-xs text-[#525860]">
                      {data.location}
                    </span>
                    <p className="max-w-xs font-serif text-2xl leading-snug">
                      {data.aboutQuote}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width metrics strip below the hero split */}
          <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-[#E2E5E9] py-7 md:mt-16 md:grid-cols-4">
            {data.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-display text-2xl font-semibold tracking-tight tabular-nums text-[#111315] sm:text-3xl">
                  {metric.value}
                </div>
                <div className="text-sm text-[#525860]">{metric.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="editorial-marquee overflow-hidden border-b border-[#E2E5E9] py-3.5 text-sm text-[#6B7280]"
        >
          <div className="editorial-marquee-track font-serif italic tracking-wide">
            <span className="pr-2">{marqueePhrase.repeat(4)}</span>
            <span className="pr-2">{marqueePhrase.repeat(4)}</span>
          </div>
        </div>

        {/* Selected Work Bento Grid */}
        <section
          id="work"
          className="mx-auto max-w-[1200px] px-6 py-20 md:px-10 md:py-28"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#525860]">Portfolio</p>
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl">
                Selected Work
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg bg-[#ECEEF1] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option)}
                    className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'bg-white text-[#111315] shadow-sm'
                        : 'text-[#525860] hover:text-[#111315]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-[#E2E5E9] bg-white p-12 text-center">
              <p className="text-base font-medium text-[#111315]">
                No projects match this filter yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-[#D8DCE2] px-4 py-2 text-sm font-medium text-[#111315] transition-colors hover:bg-[#F6F7F8]"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => {
                const isHeroBento =
                  activeFilter === 'All' && index === 0 && filteredProjects.length >= 3;
                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col ${
                      isHeroBento ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="flex h-full flex-col text-left focus-visible:rounded-2xl"
                    >
                      <div
                        className={`w-full overflow-hidden rounded-2xl border border-[#E2E5E9] bg-[#ECEEF1] ${
                          isHeroBento ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      >
                        <ProjectCardImage project={project} />
                      </div>

                      <div className="mt-4 flex flex-1 flex-col justify-between gap-2 px-0.5">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-xl font-semibold tracking-tight text-[#111315] transition-colors duration-150 group-hover:text-[#1D4ED8]">
                              {project.title}
                            </h3>
                            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#525860] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]" />
                          </div>
                          <p className="mt-1 text-[15px] leading-relaxed text-[#525860]">
                            {project.subtitle}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-[#6B7280]">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {project.year}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.stack}</span>
                        </div>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* About & Capabilities */}
        <section
          id="about"
          className="border-t border-[#E2E5E9] bg-white py-20 md:py-28"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-5">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-[#E2E5E9] bg-[#ECEEF1]">
                {!aboutImgError ? (
                  <img
                    src={data.aboutImageUrl}
                    alt={data.aboutImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-end p-8">
                    <p className="font-serif text-xl italic text-[#111315]">
                      {data.location}
                    </p>
                  </div>
                )}
              </div>
              <p className="font-serif text-xl italic leading-snug text-[#111315]">
                “{data.aboutQuote}”
              </p>
            </div>

            <div className="space-y-12 lg:col-span-7">
              <div className="space-y-5">
                <p className="text-sm font-medium text-[#525860]">About</p>
                <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl">
                  Thoughtful craft from structure to final pixel.
                </h2>
                <div className="max-w-[65ch] space-y-4 text-base leading-[1.7] text-[#525860]">
                  {data.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-[#525860]">
                  Areas of focus
                </h3>
                <div className="mt-4 divide-y divide-[#E2E5E9] border-y border-[#E2E5E9]">
                  {data.capabilities.map((cap) => (
                    <div
                      key={cap.index}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                    >
                      <div className="flex items-baseline gap-3 sm:col-span-5">
                        <span className="font-mono text-xs tabular-nums text-[#1D4ED8]">
                          {cap.index}
                        </span>
                        <h4 className="font-display text-base font-semibold text-[#111315]">
                          {cap.title}
                        </h4>
                      </div>
                      <p className="text-[15px] leading-relaxed text-[#525860] sm:col-span-7">
                        {cap.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Ledger */}
        <section
          id="experience"
          className="border-t border-[#E2E5E9] bg-[#F6F7F8] py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="max-w-xl space-y-2">
              <p className="text-sm font-medium text-[#525860]">Background</p>
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl">
                Experience
              </h2>
            </div>

            <div className="mt-12 divide-y divide-[#E2E5E9] border-y border-[#E2E5E9]">
              {data.experience.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <div className="font-mono text-sm tabular-nums text-[#525860] md:col-span-3">
                    {item.period}
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-lg font-semibold text-[#111315]">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#525860]">
                      {item.organization}
                    </p>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#525860] md:col-span-5">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Writing & Notes */}
        <section
          id="writing"
          className="border-t border-[#E2E5E9] bg-[#F6F7F8] pb-24 pt-6 md:pb-32"
        >
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#525860]">Notebook</p>
                <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#111315] sm:text-4xl">
                  Writing & Notes
                </h2>
              </div>
              <p className="text-sm text-[#525860]">
                Short essays on interface craft, clarity, and building calmly.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {data.writing.map((note) => (
                <article key={note.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedNoteId(note.id)}
                    className="flex h-full flex-col justify-between border-t border-[#C9CFD8] pt-6 text-left transition-colors duration-150 hover:border-[#1D4ED8] focus-visible:rounded-lg"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                        <span>{note.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span>{note.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{note.readTime}</span>
                      </div>
                      <h3 className="font-serif text-xl font-normal leading-snug text-[#111315] transition-colors duration-150 group-hover:text-[#1D4ED8]">
                        {note.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#525860]">
                        {note.excerpt}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#111315] transition-colors group-hover:text-[#1D4ED8]">
                      Read note
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ContactSection
          email={data.email}
          location={data.location}
          availabilityNote={data.availabilityNote}
          socials={data.socials}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E5E9] bg-[#F6F7F8]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-[#525860] sm:flex-row sm:items-center md:px-10">
          <div>
            © <span className="font-mono tabular-nums">2026</span> {data.name}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#work" className="transition-colors hover:text-[#111315]">
              Work
            </a>
            <a href="#about" className="transition-colors hover:text-[#111315]">
              About
            </a>
            <a
              href="#experience"
              className="transition-colors hover:text-[#111315]"
            >
              Experience
            </a>
            <a
              href="#writing"
              className="transition-colors hover:text-[#111315]"
            >
              Writing
            </a>
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="font-medium text-[#111315] underline decoration-[#C5CAD3] underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8]"
            >
              Customize site
            </button>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          hasMultiple={data.projects.length > 1}
          onPrev={() => {
            const prevIdx =
              (selectedProjectIndex - 1 + data.projects.length) %
              data.projects.length;
            setSelectedProjectId(data.projects[prevIdx].id);
          }}
          onNext={() => {
            const nextIdx = (selectedProjectIndex + 1) % data.projects.length;
            setSelectedProjectId(data.projects[nextIdx].id);
          }}
        />
      )}

      {selectedNote && (
        <WritingModal
          note={selectedNote}
          onClose={() => setSelectedNoteId(null)}
          hasMultiple={data.writing.length > 1}
          onPrev={() => {
            const prevIdx =
              (selectedNoteIndex - 1 + data.writing.length) %
              data.writing.length;
            setSelectedNoteId(data.writing[prevIdx].id);
          }}
          onNext={() => {
            const nextIdx = (selectedNoteIndex + 1) % data.writing.length;
            setSelectedNoteId(data.writing[nextIdx].id);
          }}
        />
      )}

      {editorOpen && (
        <CustomizeDrawer
          data={data}
          onChange={setData}
          onReset={handleReset}
          onClose={() => setEditorOpen(false)}
        />
      )}
    </div>
  );
}
