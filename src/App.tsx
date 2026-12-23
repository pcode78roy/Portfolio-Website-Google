import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { Header } from './components/Header';
import { InsightModal } from './components/InsightModal';
import { InsightsSection } from './components/InsightsSection';
import { ProjectExhibit } from './components/ProjectExhibit';
import { ProjectModal } from './components/ProjectModal';
import { DEFAULT_SITE_DATA, STORAGE_KEY } from './data/defaultPortfolio';
import type { ProjectCategory, SiteData } from './types/portfolio';
import { copyText } from './utils/clipboard';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'M&A Analysis',
  'PE Memo',
  'Financial Modelling',
  'Valuation',
  'Business Analysis',
];

function loadInitialData(): SiteData {
  if (typeof window === 'undefined') return DEFAULT_SITE_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return {
      ...DEFAULT_SITE_DATA,
      ...parsed,
      education: parsed.education?.length
        ? parsed.education
        : DEFAULT_SITE_DATA.education,
      experience: parsed.experience?.length
        ? parsed.experience
        : DEFAULT_SITE_DATA.experience,
      interests: parsed.interests?.length
        ? parsed.interests
        : DEFAULT_SITE_DATA.interests,
      projects: Array.isArray(parsed.projects)
        ? parsed.projects
        : DEFAULT_SITE_DATA.projects,
      insights: Array.isArray(parsed.insights)
        ? parsed.insights
        : DEFAULT_SITE_DATA.insights,
      substack: {
        ...DEFAULT_SITE_DATA.substack,
        ...(parsed.substack || {}),
      },
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

export default function App() {
  const [data, setData] = useState<SiteData>(loadInitialData);
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
    null
  );
  const [editorOpen, setEditorOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors in restricted browser environments.
    }
  }, [data]);

  // Dynamic canonical URL and og:url resolution for SPA SEO.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]'
    );
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', currentUrl);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return data.projects;
    return data.projects.filter((project) => project.category === activeFilter);
  }, [data.projects, activeFilter]);

  const selectedProjectIndex = selectedProjectId
    ? data.projects.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject =
    selectedProjectIndex >= 0 ? data.projects[selectedProjectIndex] : null;

  const selectedArticleIndex = selectedArticleId
    ? data.insights.findIndex((a) => a.id === selectedArticleId)
    : -1;
  const selectedArticle =
    selectedArticleIndex >= 0 ? data.insights[selectedArticleIndex] : null;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyEmail = async () => {
    const ok = await copyText(data.email);
    if (ok) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setData(DEFAULT_SITE_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  return (
    <div id="home" className="min-h-screen bg-[#F7F8FA] text-[#1C2127]">
      <Header
        name={data.name}
        onContactClick={() => scrollToSection('contact')}
      />

      <main>
        {/* Home / Hero Section (Typographic Institutional Layout) */}
        <section className="border-b border-[#E1E5EB] bg-[#0B192C] text-white">
          <div className="mx-auto max-w-[1200px] px-6 pb-12 pt-14 md:px-10 md:pb-16 md:pt-24">
            <div className="animate-subtle-rise max-w-4xl space-y-7">
              <p className="font-mono text-xs tracking-wider text-[#C8A85C]">
                {data.roleLine.toUpperCase()}
              </p>
              <h1 className="text-balance font-display text-[clamp(2.4rem,4.8vw,4rem)] font-semibold leading-[1.07] tracking-[-0.03em] text-white">
                {data.headline}
              </h1>
              <p className="max-w-2xl text-base leading-[1.72] text-white/80 sm:text-[18px]">
                {data.shortBio}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('portfolio')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#C8A85C] px-6 py-2.5 text-sm font-semibold text-[#0B192C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D7BA73]"
                >
                  Explore portfolio
                  <ArrowDownRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('insights')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/25 px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/50 hover:bg-white/10"
                >
                  Read insights
                </button>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[46px] items-center gap-1.5 px-2 text-sm font-medium text-white/80 underline decoration-white/30 underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:text-[#C8A85C] hover:decoration-[#C8A85C]"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-4 w-4 text-[#C8A85C]" />
                      Email copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Full-width credentials strip directly beneath the hero */}
            <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-8 md:mt-20 md:grid-cols-4">
              <div className="space-y-1">
                <div className="font-display text-lg font-semibold text-white">
                  IIM Raipur
                </div>
                <div className="text-xs text-white/65">
                  MBA (Finance) · 2025–27
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-display text-lg font-semibold text-white">
                  Accordion
                </div>
                <div className="text-xs text-white/65">
                  Business Analyst · 2024–25
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-display text-lg font-semibold text-white">
                  NIT Rourkela
                </div>
                <div className="text-xs text-white/65">
                  BTech Mechanical · 2020–24
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-display text-lg font-semibold text-[#C8A85C]">
                  6 Focus Areas
                </div>
                <div className="text-xs text-white/65">
                  IB · M&amp;A · PE · Valuation
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About: Education, Experience & Focus Areas */}
        <section
          id="about"
          className="border-b border-[#E1E5EB] bg-white py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-4 lg:col-span-5">
                <p className="font-mono text-xs font-medium tracking-wide text-[#A68236]">
                  ABOUT
                </p>
                <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-[#0B192C] sm:text-4xl">
                  Quantitative training applied to corporate finance
                </h2>
                <p className="text-[15px] leading-[1.72] text-[#525C68]">
                  {data.aboutIntro}
                </p>
              </div>

              <div className="space-y-10 lg:col-span-7">
                {/* Professional Experience */}
                <div>
                  <h3 className="font-mono text-xs font-medium tracking-wide text-[#525C68]">
                    EXPERIENCE
                  </h3>
                  <div className="mt-4 divide-y divide-[#E1E5EB] border-y border-[#E1E5EB]">
                    {data.experience.map((exp) => (
                      <div key={exp.id} className="py-6 space-y-3">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                          <div>
                            <h4 className="text-lg font-semibold text-[#0B192C]">
                              {exp.role} · {exp.company}
                            </h4>
                            <p className="text-xs text-[#525C68]">
                              {exp.location}
                            </p>
                          </div>
                          <span className="font-mono text-xs tabular-nums text-[#A68236]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-[15px] leading-relaxed text-[#525C68]">
                          {exp.summary}
                        </p>
                        {exp.highlights.length > 0 && (
                          <ul className="space-y-1.5 pt-1 text-sm leading-relaxed text-[#3B4450]">
                            {exp.highlights.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A68236]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h3 className="font-mono text-xs font-medium tracking-wide text-[#525C68]">
                    EDUCATION
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {data.education.map((edu) => (
                      <div
                        key={edu.id}
                        className="rounded-lg border border-[#E1E5EB] bg-[#F7F8FA] p-6"
                      >
                        <div className="font-mono text-xs text-[#A68236]">
                          {edu.period}
                        </div>
                        <h4 className="mt-1.5 text-base font-semibold text-[#0B192C]">
                          {edu.degree}
                        </h4>
                        <p className="mt-0.5 text-sm font-medium text-[#3B4450]">
                          {edu.institution}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#525C68]">
                          {edu.highlight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Areas of Interest */}
            <div className="mt-16 border-t border-[#E1E5EB] pt-14 md:mt-20">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-medium tracking-wide text-[#525C68]">
                    AREAS OF INTEREST
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0B192C]">
                    Core finance disciplines
                  </h3>
                </div>
                <p className="text-sm text-[#525C68]">
                  Advisory, investing, valuation, and strategic analytics.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-0 border-t border-[#E1E5EB] md:grid-cols-2 lg:grid-cols-3">
                {data.interests.map((area) => (
                  <div
                    key={area.index}
                    className="border-b border-[#E1E5EB] py-6"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs tabular-nums text-[#A68236]">
                        {area.index}
                      </span>
                      <h4 className="text-base font-semibold text-[#0B192C]">
                        {area.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#525C68]">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio: Deal Analyses, Memos, Models & Valuations */}
        <section
          id="portfolio"
          className="bg-[#F7F8FA] py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl space-y-2">
                <p className="font-mono text-xs font-medium tracking-wide text-[#A68236]">
                  PORTFOLIO &amp; CASE STUDIES
                </p>
                <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-[#0B192C] sm:text-4xl">
                  Selected financial analyses &amp; models
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter portfolio by category"
                className="inline-flex w-fit flex-wrap items-center gap-1 rounded-md bg-[#E8ECF2] p-1"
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
                      className={`min-h-[36px] rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#0B192C] text-white shadow-xs'
                          : 'text-[#424C58] hover:text-[#0B192C]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="mt-12 rounded-xl border border-[#E1E5EB] bg-white p-12 text-center">
                <p className="text-sm font-medium text-[#0B192C]">
                  No analyses match this category yet.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveFilter('All')}
                  className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-[#D4DAE3] px-4 py-2 text-xs font-medium text-[#0B192C] hover:bg-[#F7F8FA]"
                >
                  Show all analyses
                </button>
              </div>
            ) : (
              <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, index) => {
                  const isWide =
                    activeFilter === 'All' &&
                    index === 0 &&
                    filteredProjects.length >= 3;
                  return (
                    <article
                      key={project.id}
                      className={`group flex flex-col ${
                        isWide ? 'md:col-span-2 lg:col-span-2' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E1E5EB] bg-white text-left transition-colors duration-200 hover:border-[#A68236]/70 focus-visible:rounded-xl"
                      >
                        <div
                          className={`w-full overflow-hidden border-b border-[#E1E5EB] ${
                            isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                          }`}
                        >
                          <ProjectExhibit project={project} />
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#525C68]">
                              <span className="font-semibold text-[#0B192C]">
                                {project.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                {project.year}
                              </span>
                              {project.sampleLabel && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#8A6A28]">
                                    {project.sampleLabel}
                                  </span>
                                </>
                              )}
                            </div>

                            <div className="flex items-start justify-between gap-3">
                              <h3 className="text-xl font-semibold tracking-tight text-[#0B192C] transition-colors duration-150 group-hover:text-[#A68236]">
                                {project.title}
                              </h3>
                              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#525C68] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A68236]" />
                            </div>
                            <p className="text-sm leading-relaxed text-[#525C68]">
                              {project.subtitle}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEFF3] pt-3.5 text-xs text-[#525C68]">
                            <span>{project.sector}</span>
                            <span className="font-mono tabular-nums text-[#0B192C]">
                              {project.keyMetrics[0]?.value}
                            </span>
                          </div>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Insights & Substack Section */}
        <InsightsSection
          insights={data.insights}
          substack={data.substack}
          coverImageUrl={data.insightsCoverUrl}
          onSelectArticle={(id) => setSelectedArticleId(id)}
        />

        {/* Contact Section */}
        <ContactSection
          email={data.email}
          linkedinUrl={data.linkedinUrl}
          substackUrl={data.substack.url}
          location={data.location}
          availability={data.availability}
        />
      </main>

      {/* Regulatory & Educational Disclaimer Band */}
      <section
        aria-label="Regulatory disclaimer"
        className="border-t border-[#1D2D42] bg-[#0B192C] text-white"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-8 md:px-10">
          <p className="max-w-4xl text-xs leading-[1.7] text-white/75">
            <strong className="font-semibold text-[#C8A85C]">
              Important Disclaimer:
            </strong>{' '}
            {data.disclaimer.replace(/^Disclaimer:\s*/i, '')}
          </p>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#07111E] text-white/70">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-7 text-xs sm:flex-row sm:items-center md:px-10">
          <div>
            © <span className="font-mono tabular-nums">2026</span> {data.name}.
            All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
            <a href="#portfolio" className="transition-colors hover:text-white">
              Portfolio
            </a>
            <a href="#insights" className="transition-colors hover:text-white">
              Insights
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="font-medium text-[#C8A85C] underline decoration-[#C8A85C]/50 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Manage content
            </button>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          disclaimer={data.disclaimer}
          onClose={() => setSelectedProjectId(null)}
          hasMultiple={data.projects.length > 1}
          onPrev={() => {
            const idx =
              (selectedProjectIndex - 1 + data.projects.length) %
              data.projects.length;
            setSelectedProjectId(data.projects[idx].id);
          }}
          onNext={() => {
            const idx = (selectedProjectIndex + 1) % data.projects.length;
            setSelectedProjectId(data.projects[idx].id);
          }}
        />
      )}

      {selectedArticle && (
        <InsightModal
          article={selectedArticle}
          disclaimer={data.disclaimer}
          onClose={() => setSelectedArticleId(null)}
          hasMultiple={data.insights.length > 1}
          onPrev={() => {
            const idx =
              (selectedArticleIndex - 1 + data.insights.length) %
              data.insights.length;
            setSelectedArticleId(data.insights[idx].id);
          }}
          onNext={() => {
            const idx = (selectedArticleIndex + 1) % data.insights.length;
            setSelectedArticleId(data.insights[idx].id);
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
