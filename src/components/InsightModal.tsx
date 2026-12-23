import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { InsightArticle } from '../types/portfolio';

interface InsightModalProps {
  article: InsightArticle;
  disclaimer: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

export function InsightModal({
  article,
  disclaimer,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: InsightModalProps) {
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
      aria-labelledby="insight-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E1E5EB] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#525C68]">
            <span className="font-medium text-[#0B192C]">{article.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#525C68] transition-colors hover:bg-[#F1F3F6] hover:text-[#0B192C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <article className="overflow-y-auto px-6 py-8 sm:px-12 sm:py-10">
          <h2
            id="insight-modal-title"
            className="text-balance font-serif text-3xl font-semibold leading-[1.18] text-[#0B192C] sm:text-[36px]"
          >
            {article.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525C68]">
            {article.excerpt}
          </p>

          <div className="my-7 h-px bg-[#E1E5EB]" />

          <div className="max-w-[65ch] space-y-5 text-[16px] leading-[1.78] text-[#28303A]">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {article.substackUrl && (
            <div className="mt-8 pt-6 border-t border-[#E1E5EB]">
              <a
                href={article.substackUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0B192C] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#142842]"
              >
                Read & subscribe on Substack
                <ArrowUpRight className="h-4 w-4 text-[#C8A85C]" />
              </a>
            </div>
          )}

          <p className="mt-8 border-t border-[#E1E5EB] pt-5 text-xs leading-relaxed text-[#525C68]">
            {disclaimer}
          </p>
        </article>

        {hasMultiple && (
          <div className="flex items-center justify-between border-t border-[#E1E5EB] bg-[#F7F8FA] px-6 py-3">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md px-3 text-sm font-medium text-[#0B192C] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous article
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md px-3 text-sm font-medium text-[#0B192C] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
            >
              Next article
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
