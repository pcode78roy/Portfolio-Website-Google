import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { ProjectCardImage } from './ProjectCardImage';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: ProjectModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') onPrev();
      if (hasMultiple && e.key === 'ArrowRight') onNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose, onPrev, onNext, hasMultiple]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/70 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E5E9] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#525860]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#525860] transition-colors hover:bg-[#F1F3F5] hover:text-[#111315]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#ECEEF1]">
            <ProjectCardImage project={project} />
          </div>

          <div className="space-y-8 p-6 sm:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl space-y-2">
                <h2
                  id="project-modal-title"
                  className="text-balance text-2xl font-semibold tracking-tight text-[#111315] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="text-base leading-relaxed text-[#525860]">
                  {project.summary}
                </p>
              </div>
              {(project.liveUrl || project.repoUrl) && (
                <div className="flex shrink-0 items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#111315] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
                    >
                      Live site
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8DCE2] px-4 py-2 text-sm font-medium text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F6F7F8]"
                    >
                      Source
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 border-y border-[#E2E5E9] py-6 sm:grid-cols-3">
              {project.outcomes.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="font-mono text-2xl font-medium tabular-nums text-[#111315]">
                    {item.value}
                  </div>
                  <div className="text-sm text-[#525860]">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#111315]">
                  Challenge
                </h3>
                <p className="text-[15px] leading-relaxed text-[#525860]">
                  {project.challenge}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#111315]">
                  Approach
                </h3>
                <p className="text-[15px] leading-relaxed text-[#525860]">
                  {project.approach}
                </p>
              </div>
            </div>

            <div className="border-t border-[#E2E5E9] pt-5 text-sm text-[#525860]">
              <span className="font-medium text-[#111315]">Stack:</span>{' '}
              {project.stack}
            </div>
          </div>
        </div>

        {hasMultiple && (
          <div className="flex items-center justify-between border-t border-[#E2E5E9] bg-[#F6F7F8] px-6 py-3">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous project
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
            >
              Next project
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
