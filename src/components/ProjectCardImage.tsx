import { useState } from 'react';
import type { Project } from '../types/portfolio';

interface ProjectCardImageProps {
  project: Project;
  className?: string;
}

export function ProjectCardImage({ project, className = '' }: ProjectCardImageProps) {
  const [imageError, setImageError] = useState(false);

  if (project.imageUrl && !imageError) {
    return (
      <img
        src={project.imageUrl}
        alt={project.imageAlt || project.title}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  // Bespoke Swiss editorial plates for typography-first entries or image fallbacks
  if (project.plateVariant === 'schedule') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111315] p-6 text-white ${className}`}
        aria-label={project.title}
      >
        <div className="flex items-center justify-between font-mono text-[11px] tracking-wide text-[#9AA2AC]">
          <span>MON — FRI</span>
          <span className="tabular-nums">09:00 / 17:30</span>
        </div>
        <div className="my-auto grid grid-cols-5 gap-2 py-6">
          {[
            { day: 'M', blocks: [0.3, 0.55] },
            { day: 'T', blocks: [0.65, 0.25] },
            { day: 'W', blocks: [0.45, 0.4] },
            { day: 'T', blocks: [0.2, 0.68] },
            { day: 'F', blocks: [0.5, 0.2] },
          ].map((col, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <div className="flex h-28 flex-col justify-between rounded-md border border-white/10 bg-white/[0.03] p-1.5">
                <div
                  className={
                    idx === 1 || idx === 3
                      ? 'rounded-sm bg-[#2563EB]'
                      : 'rounded-sm bg-white/80'
                  }
                  style={{ height: `${col.blocks[0] * 100}%` }}
                />
                <div
                  className="rounded-sm bg-white/25"
                  style={{ height: `${col.blocks[1] * 80}%` }}
                />
              </div>
              <span className="text-center font-mono text-[10px] text-[#9AA2AC]">
                {col.day}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-3 font-mono text-[11px] text-[#9AA2AC]">
          Deep work rhythm · Weekly view
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#ECEEF1] p-6 text-[#111315] ${className}`}
      aria-label={project.title}
    >
      <div className="flex items-center justify-between border-b border-[#D2D6DC] pb-3 font-mono text-[11px] text-[#525860]">
        <span>INDEX / {project.year}</span>
        <span>{project.category}</span>
      </div>
      <div className="my-auto py-5">
        <div className="space-y-2.5">
          {[
            { num: '01', label: 'Essays & Reading Notes', width: 'w-4/5' },
            { num: '02', label: 'Design Principles', width: 'w-3/5' },
            { num: '03', label: 'Architecture Clippings', width: 'w-11/12' },
            { num: '04', label: 'Typography Specimens', width: 'w-2/3' },
          ].map((row) => (
            <div
              key={row.num}
              className="flex items-center gap-3 border-b border-[#D8DCE2] pb-2"
            >
              <span className="font-mono text-[11px] tabular-nums text-[#1D4ED8]">
                {row.num}
              </span>
              <div className="flex-1">
                <div className={`h-1.5 rounded-full bg-[#111315]/80 ${row.width}`} />
              </div>
              <span className="hidden text-[11px] text-[#525860] sm:inline">
                {row.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[11px] text-[#525860]">
        <span>Flat-file catalog</span>
        <span className="tabular-nums">4 ms search</span>
      </div>
    </div>
  );
}
