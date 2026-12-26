import { useId, useState } from 'react';

interface TermDecoderProps {
  term: string;
  plain: string;
  analogy: string;
  fullName?: string;
  lang?: 'ar' | 'en';
}

export default function TermDecoder({
  term,
  plain,
  analogy,
  fullName,
  lang = 'ar',
}: TermDecoderProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const isAr = lang === 'ar';

  return (
    <span className="relative inline-block align-baseline">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        className={`inline-flex cursor-pointer items-center gap-1 rounded-sm border-b-2 border-dotted px-0.5 font-semibold transition-colors focus:ring-2 focus:ring-[#1482DB]/40 focus:outline-none ${
          open
            ? 'border-[#1482DB] bg-[#1482DB]/15 text-[#0c5ba0] dark:bg-[#1482DB]/25 dark:text-[#93c5fd]'
            : 'border-[#1482DB] text-[#0c5ba0] hover:bg-[#1482DB]/10 dark:border-[#60a5fa] dark:text-[#93c5fd] dark:hover:bg-[#1482DB]/20'
        }`}
      >
        <span>{term}</span>
        <span
          className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1482DB]/15 text-[10px] font-bold text-[#0c5ba0] dark:bg-[#1482DB]/30 dark:text-[#bfdbfe]"
          aria-hidden="true"
        >
          ?
        </span>
      </button>

      {open && (
        <span
          id={panelId}
          role="region"
          dir={isAr ? 'rtl' : 'ltr'}
          className={`gf-fade-slide fixed inset-x-4 bottom-4 z-50 block max-w-sm rounded-lg border border-slate-300 bg-[#EFECE4] p-4 text-start text-sm font-normal text-slate-800 shadow-xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:top-full sm:mt-2 sm:w-80 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 ${
            isAr ? 'sm:right-0' : 'sm:left-0'
          }`}
        >
          <span className="mb-2 flex items-start justify-between gap-2 border-b border-slate-300 pb-2 dark:border-slate-600">
            <span className="block">
              <span className="block text-xs font-bold text-[#0c5ba0] dark:text-[#60a5fa]">
                {isAr ? 'فك شفرة المصطلح' : 'Term Decoder'}
              </span>
              <span className="block text-sm font-bold text-slate-900 dark:text-white">
                {term}
              </span>
              {fullName && (
                <span
                  dir="ltr"
                  className="mt-0.5 block font-mono text-[11px] text-slate-600 dark:text-slate-300"
                >
                  {fullName}
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isAr ? 'إغلاق الشرح' : 'Close explanation'}
              className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded border border-slate-300 bg-white text-xs font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
            >
              ×
            </button>
          </span>

          <span className="block space-y-2 leading-relaxed">
            <span className="block">
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {isAr ? 'ببساطة: ' : 'In plain words: '}
              </span>
              <span className="text-slate-700 dark:text-slate-300">
                {plain}
              </span>
            </span>
            <span className="block rounded border border-slate-300/80 bg-white/80 p-2.5 text-xs leading-relaxed dark:border-slate-600/80 dark:bg-slate-900/60">
              <span className="font-bold text-[#D9480F] dark:text-[#fb923c]">
                {isAr ? 'شبه إيه في حياتنا؟ ' : 'Everyday analogy: '}
              </span>
              <span className="text-slate-700 dark:text-slate-300">
                {analogy}
              </span>
            </span>
          </span>
        </span>
      )}
    </span>
  );
}
