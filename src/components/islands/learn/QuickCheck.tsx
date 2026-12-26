import { useState } from 'react';

export interface QuickCheckOption {
  label: string;
  isCorrect: boolean;
  feedback: string;
}

interface QuickCheckProps {
  lang?: 'ar' | 'en';
  question: string;
  hint?: string;
  options: QuickCheckOption[];
}

export default function QuickCheck({
  lang = 'ar',
  question,
  hint,
  options,
}: QuickCheckProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const isAr = lang === 'ar';

  const selected = selectedIndex !== null ? options[selectedIndex] : null;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      lang={lang}
      className="my-7 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] dark:border-slate-700 dark:bg-slate-800/80"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1482DB]" />
          <span className="text-xs font-bold tracking-wide text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr ? 'وقفة تفكير سريعة' : 'Pause & Think'}
          </span>
        </div>
        {hint && (
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="cursor-pointer rounded border border-slate-400/60 bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-slate-700 transition hover:bg-white dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
          >
            {showHint
              ? isAr
                ? 'إخفاء التلميح'
                : 'Hide hint'
              : isAr
                ? 'تلميح بسيط'
                : 'Need a hint?'}
          </button>
        )}
      </div>

      <div className="p-5">
        <p className="!mt-0 !mb-4 text-sm font-bold leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
          {question}
        </p>

        {showHint && hint && (
          <div className="gf-fade-slide mb-4 rounded-md border border-[#1482DB]/30 bg-white/75 px-4 py-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:border-[#1482DB]/40 dark:bg-slate-900/60 dark:text-slate-300">
            <span className="font-bold text-[#0c5ba0] dark:text-[#60a5fa]">
              {isAr ? 'تلميح: ' : 'Hint: '}
            </span>
            {hint}
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          {options.map((opt, idx) => {
            const isActive = selectedIndex === idx;
            let stateClasses =
              'border-slate-300 bg-white text-slate-800 hover:border-[#1482DB] hover:bg-blue-50/40 dark:border-slate-600 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-[#60a5fa]';
            if (isActive && opt.isCorrect) {
              stateClasses =
                'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100';
            } else if (isActive && !opt.isCorrect) {
              stateClasses =
                'border-amber-600 bg-amber-50 text-amber-950 dark:border-amber-500 dark:bg-amber-950/50 dark:text-amber-100';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-md border px-4 py-3 text-start text-sm font-medium transition-all ${stateClasses}`}
              >
                <span className="leading-relaxed">{opt.label}</span>
                {isActive && (
                  <span
                    className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-bold ${
                      opt.isCorrect
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-600 text-white'
                    }`}
                  >
                    {opt.isCorrect
                      ? isAr
                        ? 'صح!'
                        : 'Spot on!'
                      : isAr
                        ? 'فكّر تاني'
                        : 'Close!'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {selected && (
          <div
            className={`gf-fade-slide mt-4 rounded-md border-s-4 bg-white p-4 text-sm leading-relaxed dark:bg-slate-900/80 ${
              selected.isCorrect
                ? 'border-emerald-600 text-slate-800 dark:text-slate-200'
                : 'border-amber-600 text-slate-800 dark:text-slate-200'
            }`}
          >
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-bold ${
                  selected.isCorrect
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {selected.isCorrect
                  ? isAr
                    ? 'تفكير هندسي سليم!'
                    : 'Sound engineering intuition!'
                  : isAr
                    ? 'ليه ده فخ شائع؟'
                    : 'Why is this a common trap?'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'اضغط على أي خيار آخر لمقارنة الشرح'
                  : 'Click any other option to compare'}
              </span>
            </div>
            <p className="!m-0 text-sm leading-relaxed">{selected.feedback}</p>
          </div>
        )}
      </div>
    </div>
  );
}
