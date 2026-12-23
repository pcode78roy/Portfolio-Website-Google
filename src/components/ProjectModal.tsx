import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { ProjectExhibit } from './ProjectExhibit';

interface ProjectModalProps {
  project: PortfolioProject;
  disclaimer: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

export function ProjectModal({
  project,
  disclaimer,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111E]/75 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E1E5EB] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#525C68]">
            <span className="font-medium text-[#0B192C]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.sector}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            {project.sampleLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#8A6A28]">{project.sampleLabel}</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close analysis"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#525C68] transition-colors hover:bg-[#F1F3F6] hover:text-[#0B192C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E1E5EB] bg-[#F1F3F6] sm:aspect-[21/9]">
            <ProjectExhibit project={project} />
          </div>

          <div className="space-y-8 p-6 sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl space-y-2">
                <h2
                  id="project-modal-title"
                  className="text-balance text-2xl font-semibold tracking-tight text-[#0B192C] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#525C68]">
                  {project.summary}
                </p>
              </div>
              {(project.documentUrl || project.modelUrl) && (
                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  {project.documentUrl && (
                    <a
                      href={project.documentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#0B192C] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#142842]"
                    >
                      View memo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.modelUrl && (
                    <a
                      href={project.modelUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#D4DAE3] px-4 py-2 text-sm font-medium text-[#0B192C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F7F8FA]"
                    >
                      Model file
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6 border-y border-[#E1E5EB] py-6 sm:grid-cols-4">
              {project.keyMetrics.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="font-mono text-xl font-medium tabular-nums text-[#0B192C] sm:text-2xl">
                    {item.value}
                  </div>
                  <div className="text-xs text-[#525C68]">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#0B192C]">
                  Investment Thesis / Objective
                </h3>
                <p className="text-[15px] leading-relaxed text-[#525C68]">
                  {project.thesis}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#0B192C]">
                  Analytical Approach
                </h3>
                <p className="text-[15px] leading-relaxed text-[#525C68]">
                  {project.methodologyDetails}
                </p>
              </div>
            </div>

            {project.assumptionsTable.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#0B192C]">
                  Key Assumptions & Drivers
                </h3>
                <div className="overflow-x-auto border-y border-[#E1E5EB]">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E1E5EB] bg-[#F7F8FA] text-xs font-medium text-[#525C68]">
                        <th className="px-4 py-2.5">Line Item / Driver</th>
                        <th className="px-4 py-2.5">Base Case</th>
                        <th className="px-4 py-2.5">Analytical Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E1E5EB]">
                      {project.assumptionsTable.map((row) => (
                        <tr key={row.metric}>
                          <td className="px-4 py-3 font-medium text-[#1C2127]">
                            {row.metric}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#0B192C]">
                            {row.base}
                          </td>
                          <td className="px-4 py-3 text-[#525C68]">
                            {row.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {project.takeaways.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#0B192C]">
                  Key Takeaways
                </h3>
                <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#525C68]">
                  {project.takeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-xs tabular-nums text-[#A68236]">
                        0{idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="border-t border-[#E1E5EB] pt-5 text-xs leading-relaxed text-[#525C68]">
              {disclaimer}
            </p>
          </div>
        </div>

        {hasMultiple && (
          <div className="flex items-center justify-between border-t border-[#E1E5EB] bg-[#F7F8FA] px-6 py-3">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md px-3 text-sm font-medium text-[#0B192C] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md px-3 text-sm font-medium text-[#0B192C] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
            >
              Next analysis
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
