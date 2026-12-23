import { useEffect, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import type {
  InsightArticle,
  InsightTopic,
  PortfolioProject,
  ProjectCategory,
  SiteData,
} from '../types/portfolio';

type EditorTab = 'profile' | 'portfolio' | 'insights' | 'substack';

interface CustomizeDrawerProps {
  data: SiteData;
  onChange: (next: SiteData) => void;
  onReset: () => void;
  onClose: () => void;
}

export function CustomizeDrawer({
  data,
  onChange,
  onReset,
  onClose,
}: CustomizeDrawerProps) {
  const [tab, setTab] = useState<EditorTab>('profile');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const updateField = <K extends keyof SiteData>(key: K, value: SiteData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const updateProject = (id: string, patch: Partial<PortfolioProject>) => {
    updateField(
      'projects',
      data.projects.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  };

  const addProject = () => {
    const item: PortfolioProject = {
      id: `project-${Date.now()}`,
      title: 'New Deal / Model Study',
      subtitle: 'Brief description of transaction, valuation, or thesis',
      category: 'M&A Analysis',
      year: '2026',
      sector: 'Sector',
      methodology: 'DCF · Comps',
      exhibitVariant: 'football-field',
      sampleLabel: 'Case Study',
      summary: 'Executive overview of the analytical scope and findings.',
      thesis: 'Core investment or strategic thesis.',
      methodologyDetails: 'Approach, model structure, and sensitivity design.',
      keyMetrics: [
        { label: 'Valuation', value: '—' },
        { label: 'Multiple', value: '—' },
        { label: 'IRR / Yield', value: '—' },
        { label: 'Horizon', value: '5Y' },
      ],
      assumptionsTable: [],
      takeaways: ['Key analytical takeaway goes here.'],
      documentUrl: '',
      modelUrl: '',
    };
    updateField('projects', [item, ...data.projects]);
  };

  const removeProject = (id: string) => {
    updateField(
      'projects',
      data.projects.filter((p) => p.id !== id)
    );
  };

  const updateInsight = (id: string, patch: Partial<InsightArticle>) => {
    updateField(
      'insights',
      data.insights.map((a) => (a.id === id ? { ...a, ...patch } : a))
    );
  };

  const addInsight = () => {
    const article: InsightArticle = {
      id: `insight-${Date.now()}`,
      title: 'New Research Note',
      topic: 'Investment Research',
      date: 'Dec 2026',
      readTime: '4 min read',
      excerpt: 'Concise summary of the thesis or financial observation.',
      body: ['Add your research commentary and analysis paragraphs here.'],
      substackUrl: data.substack.url,
    };
    updateField('insights', [article, ...data.insights]);
  };

  const removeInsight = (id: string) => {
    updateField(
      'insights',
      data.insights.filter((a) => a.id !== id)
    );
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'piyush-paikroy-portfolio.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#07111E]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E1E5EB] px-6 py-4">
          <div>
            <h2 id="editor-title" className="text-lg font-semibold text-[#0B192C]">
              Manage content
            </h2>
            <p className="text-xs text-[#525C68]">
              Updates apply live and persist in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close content manager"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#525C68] transition-colors hover:bg-[#F1F3F6] hover:text-[#0B192C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[#E1E5EB] px-6 py-3">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-md bg-[#F1F3F6] p-1">
            {(
              [
                { id: 'profile', label: 'Profile' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'insights', label: 'Insights' },
                { id: 'substack', label: 'Substack' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  tab === item.id
                    ? 'bg-white text-[#0B192C] shadow-xs'
                    : 'text-[#525C68] hover:text-[#0B192C]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {tab === 'profile' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525C68]">
                  Role / credential line
                </label>
                <input
                  type="text"
                  value={data.roleLine}
                  onChange={(e) => updateField('roleLine', e.target.value)}
                  className="min-h-[40px] w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525C68]">
                  Headline
                </label>
                <textarea
                  rows={2}
                  value={data.headline}
                  onChange={(e) => updateField('headline', e.target.value)}
                  className="w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525C68]">
                  Short bio
                </label>
                <textarea
                  rows={3}
                  value={data.shortBio}
                  onChange={(e) => updateField('shortBio', e.target.value)}
                  className="w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#525C68]">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="min-h-[40px] w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#525C68]">
                    Location
                  </label>
                  <input
                    type="text"
                    value={data.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    className="min-h-[40px] w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525C68]">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={data.linkedinUrl}
                  onChange={(e) => updateField('linkedinUrl', e.target.value)}
                  placeholder="https://www.linkedin.com/in/your-handle"
                  className="min-h-[40px] w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                />
              </div>
            </div>
          )}

          {tab === 'portfolio' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#525C68]">
                  {data.projects.length} analyses listed
                </span>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#0B192C] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#142842]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add case study
                </button>
              </div>

              <div className="space-y-5 divide-y divide-[#E1E5EB]">
                {data.projects.map((p) => (
                  <div key={p.id} className="space-y-2.5 pt-5 first:pt-0">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={p.title}
                        onChange={(e) =>
                          updateProject(p.id, { title: e.target.value })
                        }
                        aria-label="Project title"
                        className="min-h-[38px] flex-1 rounded-md border border-[#D4DAE3] px-3 py-1.5 text-sm font-medium text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeProject(p.id)}
                        aria-label={`Delete ${p.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#525C68] hover:bg-[#FEE4E2] hover:text-[#B42318]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={p.subtitle}
                      onChange={(e) =>
                        updateProject(p.id, { subtitle: e.target.value })
                      }
                      placeholder="Short summary"
                      className="min-h-[36px] w-full rounded-md border border-[#D4DAE3] px-3 py-1.5 text-xs text-[#525C68] focus:border-[#0B192C] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <select
                        value={p.category}
                        onChange={(e) =>
                          updateProject(p.id, {
                            category: e.target.value as ProjectCategory,
                          })
                        }
                        className="min-h-[36px] rounded-md border border-[#D4DAE3] bg-white px-2.5 py-1.5 text-xs text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                      >
                        <option value="M&A Analysis">M&A Analysis</option>
                        <option value="PE Memo">PE Memo</option>
                        <option value="Financial Modelling">
                          Financial Modelling
                        </option>
                        <option value="Valuation">Valuation</option>
                        <option value="Business Analysis">
                          Business Analysis
                        </option>
                      </select>
                      <input
                        type="text"
                        value={p.year}
                        onChange={(e) =>
                          updateProject(p.id, { year: e.target.value })
                        }
                        className="min-h-[36px] rounded-md border border-[#D4DAE3] px-3 py-1.5 font-mono text-xs tabular-nums text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="url"
                        value={p.documentUrl || ''}
                        onChange={(e) =>
                          updateProject(p.id, { documentUrl: e.target.value })
                        }
                        placeholder="Memo / PDF URL"
                        className="min-h-[36px] rounded-md border border-[#D4DAE3] px-3 py-1.5 text-xs text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                      />
                      <input
                        type="url"
                        value={p.modelUrl || ''}
                        onChange={(e) =>
                          updateProject(p.id, { modelUrl: e.target.value })
                        }
                        placeholder="Excel / Model URL"
                        className="min-h-[36px] rounded-md border border-[#D4DAE3] px-3 py-1.5 text-xs text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'insights' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#525C68]">
                  {data.insights.length} articles published
                </span>
                <button
                  type="button"
                  onClick={addInsight}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#0B192C] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#142842]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add article
                </button>
              </div>

              <div className="space-y-5 divide-y divide-[#E1E5EB]">
                {data.insights.map((a) => (
                  <div key={a.id} className="space-y-2.5 pt-5 first:pt-0">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={a.title}
                        onChange={(e) =>
                          updateInsight(a.id, { title: e.target.value })
                        }
                        className="min-h-[38px] flex-1 rounded-md border border-[#D4DAE3] px-3 py-1.5 text-sm font-medium text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeInsight(a.id)}
                        aria-label={`Delete ${a.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#525C68] hover:bg-[#FEE4E2] hover:text-[#B42318]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <select
                        value={a.topic}
                        onChange={(e) =>
                          updateInsight(a.id, {
                            topic: e.target.value as InsightTopic,
                          })
                        }
                        className="min-h-[36px] rounded-md border border-[#D4DAE3] bg-white px-2.5 py-1.5 text-xs text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                      >
                        <option value="M&A Breakdowns">M&A Breakdowns</option>
                        <option value="Investment Research">
                          Investment Research
                        </option>
                        <option value="Business Analysis">
                          Business Analysis
                        </option>
                        <option value="Corporate Finance">
                          Corporate Finance
                        </option>
                      </select>
                      <input
                        type="text"
                        value={a.date}
                        onChange={(e) =>
                          updateInsight(a.id, { date: e.target.value })
                        }
                        placeholder="Month Year"
                        className="min-h-[36px] rounded-md border border-[#D4DAE3] px-3 py-1.5 text-xs text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                      />
                    </div>
                    <input
                      type="url"
                      value={a.substackUrl || ''}
                      onChange={(e) =>
                        updateInsight(a.id, { substackUrl: e.target.value })
                      }
                      placeholder="Substack article URL"
                      className="min-h-[36px] w-full rounded-md border border-[#D4DAE3] px-3 py-1.5 text-xs text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'substack' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525C68]">
                  Publication name
                </label>
                <input
                  type="text"
                  value={data.substack.publicationName}
                  onChange={(e) =>
                    updateField('substack', {
                      ...data.substack,
                      publicationName: e.target.value,
                    })
                  }
                  className="min-h-[40px] w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525C68]">
                  Substack domain / handle
                </label>
                <input
                  type="text"
                  value={data.substack.handle}
                  onChange={(e) =>
                    updateField('substack', {
                      ...data.substack,
                      handle: e.target.value,
                    })
                  }
                  placeholder="yourname.substack.com"
                  className="min-h-[40px] w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525C68]">
                  Substack URL
                </label>
                <input
                  type="url"
                  value={data.substack.url}
                  onChange={(e) =>
                    updateField('substack', {
                      ...data.substack,
                      url: e.target.value,
                    })
                  }
                  placeholder="https://yourname.substack.com"
                  className="min-h-[40px] w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525C68]">
                  Newsletter tagline
                </label>
                <textarea
                  rows={3}
                  value={data.substack.tagline}
                  onChange={(e) =>
                    updateField('substack', {
                      ...data.substack,
                      tagline: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-[#D4DAE3] px-3 py-2 text-sm text-[#1C2127] focus:border-[#0B192C] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E1E5EB] bg-[#F7F8FA] px-6 py-4">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#D4DAE3] bg-white px-3 py-1.5 text-xs font-medium text-[#0B192C] whitespace-nowrap shrink-0 hover:bg-[#ECEFF3]"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>

          {confirmReset ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#525C68]">Reset all?</span>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="min-h-[36px] rounded-md bg-[#B42318] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[36px] rounded-md border border-[#D4DAE3] bg-white px-3 py-1.5 text-xs font-medium text-[#0B192C] whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-[#525C68] whitespace-nowrap shrink-0 hover:bg-white hover:text-[#0B192C]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset defaults
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
