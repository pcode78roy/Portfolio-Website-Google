import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { WritingNote } from '../types/portfolio';

interface WritingModalProps {
  note: WritingNote;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

export function WritingModal({
  note,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: WritingModalProps) {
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
      aria-labelledby="writing-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E5E9] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#525860]">
            <span>{note.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{note.date}</span>
            <span aria-hidden="true">·</span>
            <span>{note.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close note"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#525860] transition-colors hover:bg-[#F1F3F5] hover:text-[#111315]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <article className="overflow-y-auto px-6 py-8 sm:px-12 sm:py-10">
          <h2
            id="writing-modal-title"
            className="text-balance font-serif text-3xl font-normal leading-tight text-[#111315] sm:text-[34px]"
          >
            {note.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525860]">
            {note.excerpt}
          </p>

          <div className="my-8 h-px bg-[#E2E5E9]" />

          <div className="max-w-[65ch] space-y-5 text-[16px] leading-[1.75] text-[#262A2F]">
            {note.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>

        {hasMultiple && (
          <div className="flex items-center justify-between border-t border-[#E2E5E9] bg-[#F6F7F8] px-6 py-3">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous note
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-white"
            >
              Next note
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
