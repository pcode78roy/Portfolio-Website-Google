import { useState } from 'react';
import type { PortfolioProject } from '../types/portfolio';

interface ProjectExhibitProps {
  project: PortfolioProject;
  className?: string;
}

export function ProjectExhibit({ project, className = '' }: ProjectExhibitProps) {
  const [imgError, setImgError] = useState(false);

  if (project.imageUrl && !imgError) {
    return (
      <img
        src={project.imageUrl}
        alt={project.imageAlt || project.title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  // Bespoke institutional financial exhibit plates
  if (project.exhibitVariant === 'lbo-matrix') {
    const exitMultiples = ['8.0x', '9.0x', '9.5x', '10.5x'];
    const rows = [
      { entry: '8.5x', values: ['18.4%', '22.8%', '24.9%', '28.7%'] },
      { entry: '9.0x', values: ['16.2%', '20.8%', '22.4%', '26.1%'] },
      { entry: '9.5x', values: ['14.1%', '18.6%', '20.3%', '23.9%'] },
    ];
    return (
      <div
        className={`flex h-full w-full flex-col justify-between bg-[#0B192C] p-6 text-white ${className}`}
        aria-label={`${project.title} — LBO IRR sensitivity matrix`}
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-3">
          <span className="font-mono text-[11px] tracking-wide text-[#C8A85C]">
            LBO RETURNS MATRIX
          </span>
          <span className="font-mono text-[11px] text-white/65 tabular-nums">
            GROSS IRR (%)
          </span>
        </div>

        <div className="my-auto py-3">
          <div className="grid grid-cols-5 gap-1.5 font-mono text-[11px] tabular-nums">
            <div className="text-[10px] text-white/50">Entry \ Exit</div>
            {exitMultiples.map((m) => (
              <div key={m} className="text-center text-white/75">
                {m}
              </div>
            ))}
            {rows.map((row, rIdx) => (
              <div key={row.entry} className="contents">
                <div className="flex items-center text-white/75">
                  {row.entry}
                </div>
                {row.values.map((val, cIdx) => {
                  const isBase = rIdx === 1 && cIdx === 2;
                  const isHigh = cIdx === 3;
                  return (
                    <div
                      key={cIdx}
                      className={`flex h-9 items-center justify-center rounded-sm border text-[11px] ${
                        isBase
                          ? 'border-[#C8A85C] bg-[#A68236]/25 font-medium text-[#E5CF97]'
                          : isHigh
                            ? 'border-white/15 bg-white/[0.11] text-white'
                            : 'border-white/10 bg-white/[0.04] text-white/85'
                      }`}
                    >
                      {val}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] text-white/65 tabular-nums">
          <span>Base case highlighted</span>
          <span className="text-[#C8A85C]">2.75x MOIC</span>
        </div>
      </div>
    );
  }

  if (project.exhibitVariant === 'football-field') {
    const bars = [
      { label: 'DCF (Perpetuity)', start: 34, width: 42, range: '₹4,350 – 5,310 Cr', accent: true },
      { label: 'DCF (Exit Multiple)', start: 38, width: 36, range: '₹4,460 – 5,190 Cr', accent: true },
      { label: 'Trading Comps', start: 28, width: 46, range: '₹4,180 – 5,280 Cr', accent: false },
      { label: 'Precedent Deals', start: 44, width: 38, range: '₹4,600 – 5,450 Cr', accent: false },
    ];
    return (
      <div
        className={`flex h-full w-full flex-col justify-between bg-white p-6 text-[#1C2127] ${className}`}
        aria-label={`${project.title} — Valuation football field chart`}
      >
        <div className="flex items-center justify-between border-b border-[#E1E5EB] pb-3">
          <span className="font-mono text-[11px] tracking-wide text-[#0B192C]">
            VALUATION RANGE
          </span>
          <span className="font-mono text-[11px] text-[#525C68] tabular-nums">
            EV (₹ Cr)
          </span>
        </div>

        <div className="my-auto space-y-3.5 py-3">
          {bars.map((bar) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[#1C2127]">{bar.label}</span>
                <span className="font-mono text-[10px] tabular-nums text-[#525C68]">
                  {bar.range}
                </span>
              </div>
              <div className="relative h-4 w-full rounded-sm bg-[#F1F3F6]">
                <div
                  className="absolute inset-y-0 border-l border-dashed border-[#A68236]"
                  style={{ left: '54%' }}
                />
                <div
                  className={`absolute inset-y-0.5 rounded-xs ${
                    bar.accent ? 'bg-[#0B192C]' : 'bg-[#7A8798]'
                  }`}
                  style={{ left: `${bar.start}%`, width: `${bar.width}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#E1E5EB] pt-3 font-mono text-[11px] text-[#525C68] tabular-nums">
          <span>Midpoint line</span>
          <span className="font-medium text-[#0B192C]">₹4,820 Cr</span>
        </div>
      </div>
    );
  }

  // Margin Bridge / Financial Modelling exhibit
  const steps = [
    { label: 'FY24', val: '18.2%', bottom: 0, height: 58, color: 'bg-[#0B192C]' },
    { label: 'Price', val: '+1.4%', bottom: 58, height: 14, color: 'bg-[#A68236]' },
    { label: 'Util.', val: '+1.6%', bottom: 72, height: 16, color: 'bg-[#A68236]' },
    { label: 'Fuel', val: '-0.7%', bottom: 81, height: 7, color: 'bg-[#94A3B8]' },
    { label: 'FY26E', val: '20.5%', bottom: 0, height: 81, color: 'bg-[#0B192C]' },
  ];

  return (
    <div
      className={`flex h-full w-full flex-col justify-between bg-[#F0F2F5] p-6 text-[#1C2127] ${className}`}
      aria-label={`${project.title} — EBITDA margin bridge exhibit`}
    >
      <div className="flex items-center justify-between border-b border-[#D4DAE3] pb-3">
        <span className="font-mono text-[11px] tracking-wide text-[#0B192C]">
          EBITDA MARGIN BRIDGE
        </span>
        <span className="font-mono text-[11px] text-[#525C68] tabular-nums">
          +230 bps
        </span>
      </div>

      <div className="my-auto grid h-36 grid-cols-5 items-end gap-3 pt-4">
        {steps.map((step) => (
          <div key={step.label} className="flex h-full flex-col justify-end gap-1.5">
            <span className="text-center font-mono text-[10px] font-medium tabular-nums text-[#1C2127]">
              {step.val}
            </span>
            <div className="relative h-24 w-full">
              <div
                className={`absolute inset-x-1 rounded-xs ${step.color}`}
                style={{
                  bottom: `${step.bottom}%`,
                  height: `${step.height}%`,
                }}
              />
            </div>
            <span className="text-center font-mono text-[10px] text-[#525C68]">
              {step.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#D4DAE3] pt-3 font-mono text-[11px] text-[#525C68]">
        <span>Linked 3-statement model</span>
        <span className="tabular-nums text-[#0B192C]">3 scenarios</span>
      </div>
    </div>
  );
}
