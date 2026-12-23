import { useEffect, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import type {
  ExperienceItem,
  PortfolioData,
  Project,
  ProjectCategory,
} from '../types/portfolio';

type EditorTab = 'profile' | 'projects' | 'experience';

interface CustomizeDrawerProps {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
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

  const updateField = <K extends keyof PortfolioData>(
    key: K,
    value: PortfolioData[K]
  ) => {
    onChange({ ...data, [key]: value });
  };

  const updateProject = (id: string, patch: Partial<Project>) => {
    updateField(
      'projects',
      data.projects.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  };

  const addProject = () => {
    const newProject: Project = {
      id: `project-${Date.now()}`,
      title: 'New Project',
      subtitle: 'Short one-line description of what you built',
      category: 'Engineering',
      year: '2026',
      role: 'Creator',
      stack: 'React · TypeScript',
      plateVariant: 'notes',
      summary: 'A concise overview of this project and who it serves.',
      challenge: 'What problem prompted this work?',
      approach: 'How did you design and build the solution?',
      outcomes: [
        { label: 'Scope', value: 'v1' },
        { label: 'Timeline', value: '4 weeks' },
        { label: 'Status', value: 'Shipped' },
      ],
      liveUrl: '',
      repoUrl: '',
    };
    updateField('projects', [...data.projects, newProject]);
  };

  const removeProject = (id: string) => {
    updateField(
      'projects',
      data.projects.filter((p) => p.id !== id)
    );
  };

  const updateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    updateField(
      'experience',
      data.experience.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      )
    );
  };

  const addExperience = () => {
    updateField('experience', [
      {
        id: `exp-${Date.now()}`,
        period: '2026 — Present',
        role: 'Role Title',
        organization: 'Company or Studio',
        summary: 'Brief summary of what you built or improved here.',
      },
      ...data.experience,
    ]);
  };

  const removeExperience = (id: string) => {
    updateField(
      'experience',
      data.experience.filter((item) => item.id !== id)
    );
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'personal-website-content.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111315]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E5E9] px-6 py-4">
          <div>
            <h2
              id="customize-drawer-title"
              className="text-lg font-semibold text-[#111315]"
            >
              Customize site
            </h2>
            <p className="text-xs text-[#525860]">
              Changes save automatically in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close site editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#525860] transition-colors hover:bg-[#F1F3F5] hover:text-[#111315]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[#E2E5E9] px-6 py-3">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#F1F3F5] p-1">
            {(
              [
                { id: 'profile', label: 'Profile' },
                { id: 'projects', label: 'Projects' },
                { id: 'experience', label: 'Experience' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  tab === item.id
                    ? 'bg-white text-[#111315] shadow-sm'
                    : 'text-[#525860] hover:text-[#111315]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {tab === 'profile' && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525860]">
                  Display name
                </label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="min-h-[40px] w-full rounded-lg border border-[#D8DCE2] px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525860]">
                  Hero kicker
                </label>
                <input
                  type="text"
                  value={data.kicker}
                  onChange={(e) => updateField('kicker', e.target.value)}
                  className="min-h-[40px] w-full rounded-lg border border-[#D8DCE2] px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525860]">
                  Main headline
                </label>
                <textarea
                  rows={2}
                  value={data.heroHeadline}
                  onChange={(e) => updateField('heroHeadline', e.target.value)}
                  className="w-full rounded-lg border border-[#D8DCE2] px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525860]">
                  Introduction
                </label>
                <textarea
                  rows={3}
                  value={data.heroLead}
                  onChange={(e) => updateField('heroLead', e.target.value)}
                  className="w-full rounded-lg border border-[#D8DCE2] px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#525860]">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="min-h-[40px] w-full rounded-lg border border-[#D8DCE2] px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#525860]">
                    Location
                  </label>
                  <input
                    type="text"
                    value={data.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    className="min-h-[40px] w-full rounded-lg border border-[#D8DCE2] px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525860]">
                  About quote
                </label>
                <textarea
                  rows={2}
                  value={data.aboutQuote}
                  onChange={(e) => updateField('aboutQuote', e.target.value)}
                  className="w-full rounded-lg border border-[#D8DCE2] px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#525860]">
                  Availability note
                </label>
                <textarea
                  rows={2}
                  value={data.availabilityNote}
                  onChange={(e) =>
                    updateField('availabilityNote', e.target.value)
                  }
                  className="w-full rounded-lg border border-[#D8DCE2] px-3 py-2 text-sm text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#525860]">
                  {data.projects.length} projects listed
                </p>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#111315] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add project
                </button>
              </div>

              <div className="space-y-6 divide-y divide-[#E2E5E9]">
                {data.projects.map((project) => (
                  <div key={project.id} className="space-y-3 pt-5 first:pt-0">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={project.title}
                        onChange={(e) =>
                          updateProject(project.id, { title: e.target.value })
                        }
                        aria-label="Project title"
                        className="min-h-[38px] flex-1 rounded-lg border border-[#D8DCE2] px-3 py-1.5 text-sm font-medium text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeProject(project.id)}
                        aria-label={`Remove ${project.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#525860] transition-colors hover:bg-[#FEE2E2] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={project.subtitle}
                      onChange={(e) =>
                        updateProject(project.id, { subtitle: e.target.value })
                      }
                      aria-label="Project subtitle"
                      placeholder="Subtitle"
                      className="min-h-[38px] w-full rounded-lg border border-[#D8DCE2] px-3 py-1.5 text-xs text-[#525860] focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={project.category}
                        onChange={(e) =>
                          updateProject(project.id, {
                            category: e.target.value as ProjectCategory,
                          })
                        }
                        aria-label="Project category"
                        className="min-h-[38px] rounded-lg border border-[#D8DCE2] bg-white px-2.5 py-1.5 text-xs text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                      >
                        <option value="Product">Product</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Experiments">Experiments</option>
                      </select>
                      <input
                        type="text"
                        value={project.year}
                        onChange={(e) =>
                          updateProject(project.id, { year: e.target.value })
                        }
                        aria-label="Project year"
                        placeholder="Year"
                        className="min-h-[38px] rounded-lg border border-[#D8DCE2] px-3 py-1.5 font-mono text-xs tabular-nums text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="url"
                        value={project.liveUrl || ''}
                        onChange={(e) =>
                          updateProject(project.id, { liveUrl: e.target.value })
                        }
                        placeholder="Live URL (optional)"
                        className="min-h-[38px] rounded-lg border border-[#D8DCE2] px-3 py-1.5 text-xs text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                      />
                      <input
                        type="url"
                        value={project.repoUrl || ''}
                        onChange={(e) =>
                          updateProject(project.id, { repoUrl: e.target.value })
                        }
                        placeholder="Repo URL (optional)"
                        className="min-h-[38px] rounded-lg border border-[#D8DCE2] px-3 py-1.5 text-xs text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'experience' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#525860]">
                  {data.experience.length} roles listed
                </p>
                <button
                  type="button"
                  onClick={addExperience}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#111315] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add role
                </button>
              </div>

              <div className="space-y-6 divide-y divide-[#E2E5E9]">
                {data.experience.map((item) => (
                  <div key={item.id} className="space-y-3 pt-5 first:pt-0">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={item.period}
                        onChange={(e) =>
                          updateExperience(item.id, { period: e.target.value })
                        }
                        aria-label="Date range"
                        className="min-h-[38px] w-40 rounded-lg border border-[#D8DCE2] px-3 py-1.5 font-mono text-xs tabular-nums text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeExperience(item.id)}
                        aria-label={`Remove ${item.role}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#525860] transition-colors hover:bg-[#FEE2E2] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={item.role}
                      onChange={(e) =>
                        updateExperience(item.id, { role: e.target.value })
                      }
                      placeholder="Role"
                      className="min-h-[38px] w-full rounded-lg border border-[#D8DCE2] px-3 py-1.5 text-sm font-medium text-[#111315] focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={item.organization}
                      onChange={(e) =>
                        updateExperience(item.id, {
                          organization: e.target.value,
                        })
                      }
                      placeholder="Organization"
                      className="min-h-[38px] w-full rounded-lg border border-[#D8DCE2] px-3 py-1.5 text-xs text-[#525860] focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={item.summary}
                      onChange={(e) =>
                        updateExperience(item.id, { summary: e.target.value })
                      }
                      placeholder="Summary"
                      className="w-full rounded-lg border border-[#D8DCE2] px-3 py-1.5 text-xs text-[#525860] focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E5E9] bg-[#F6F7F8] px-6 py-4">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D8DCE2] bg-white px-3 py-1.5 text-xs font-medium text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-[#ECEEF1]"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>

          {confirmReset ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#525860]">Reset all?</span>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="min-h-[36px] rounded-lg bg-[#B91C1C] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#991B1B]"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[36px] rounded-lg border border-[#D8DCE2] bg-white px-3 py-1.5 text-xs font-medium text-[#111315] whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#525860] whitespace-nowrap shrink-0 transition-colors hover:bg-white hover:text-[#111315]"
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
