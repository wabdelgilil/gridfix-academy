import { useId, useState } from 'react';

interface FailureMatrixVisualProps {
  lang?: 'ar' | 'en';
}

type FilterMode = 'all' | 'age' | 'random';

const GEAR_PATH =
  'M -1.8 -8.8 L 1.8 -8.8 L 2.2 -6.6 A 6.8 6.8 0 0 1 3.7 -6 L 5.5 -7.3 L 8 -4.8 L 6.7 -3 A 6.8 6.8 0 0 1 7.3 -1.5 L 9.5 -1.1 L 9.5 2.5 L 7.3 2.9 A 6.8 6.8 0 0 1 6.7 4.4 L 8 6.2 L 5.5 8.7 L 3.7 7.4 A 6.8 6.8 0 0 1 2.2 8 L 1.8 10.2 L -1.8 10.2 L -2.2 8 A 6.8 6.8 0 0 1 -3.7 7.4 L -5.5 8.7 L -8 6.2 L -6.7 4.4 A 6.8 6.8 0 0 1 -7.3 2.9 L -9.5 2.5 L -9.5 -1.1 L -7.3 -1.5 A 6.8 6.8 0 0 1 -6.7 -3 L -8 -4.8 L -5.5 -7.3 L -3.7 -6 A 6.8 6.8 0 0 1 -2.2 -6.6 Z';

export default function FailureMatrixVisual({
  lang = 'ar',
}: FailureMatrixVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [filter, setFilter] = useState<FilterMode>('all');
  const isAr = lang === 'ar';

  const activeCount = filter === 'age' ? 11 : filter === 'random' ? 89 : 11;
  const activeRatioColor = filter === 'random' ? '#D9480F' : '#1482DB';
  const activeRatioLabel = isAr
    ? filter === 'random'
      ? 'عطل عشوائي'
      : 'مرتبط بالعمر'
    : filter === 'random'
      ? 'Random Failures'
      : 'Age-Related';

  const labels = isAr
    ? {
        eyebrow: 'NOWLAN & HEAP // 10 × 10 MATRIX',
        title: 'محاكاة 100 عطل في معدات مصنعك',
        all: 'الكل (100%)',
        age: 'مرتبط بالعمر (11%)',
        random: 'عشوائي (89%)',
        ageTitle: '11% مرتبط بالعمر والتآكل (A, B, C)',
        ageNote:
          'أجزاء ميكانيكية بسيطة لها نقطة تقادم مؤكدة (بطانات الفرامل، الإطارات، الفلاتر) — هنا فقط تنجح الصيانة الوقائية بالزمن.',
        randomTitle: '89% عشوائي غير مرتبط بالعمر (D, E, F)',
        randomNote:
          'معدات معقدة وإلكترونيات ومواتير — التفكيك بالتقويم الزمني يرفع خطر وفيات الرضع؛ الحل هو المراقبة المشروطة بالحالة (CBM).',
      }
    : {
        eyebrow: 'NOWLAN & HEAP // 10 × 10 MATRIX',
        title: 'Visualizing 100 Industrial Asset Failures',
        all: 'All (100%)',
        age: 'Age-Related (11%)',
        random: 'Random (89%)',
        ageTitle: '11% Age-Related Wear-Out (A, B, C)',
        ageNote:
          'Simple mechanical parts with a proven wear-out threshold (brake linings, tires, filters) — the only group where time-based PM succeeds.',
        randomTitle: '89% Random Non-Age-Related (D, E, F)',
        randomNote:
          'Complex rotating equipment, electronics, and motors — calendar overhauls trigger infant mortality; use Condition-Based Monitoring (CBM).',
      };

  return (
    <figure className="my-8 overflow-hidden border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/80">
        <div>
          <div className="font-mono text-xs font-bold tracking-wider text-[#1482DB]">
            {labels.eyebrow}
          </div>
          <div className="text-base font-bold">{labels.title}</div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', labels.all],
              ['age', labels.age],
              ['random', labels.random],
            ] as const
          ).map(([key, text]) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`cursor-pointer border px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? key === 'random'
                      ? 'border-[#D9480F] bg-[#D9480F] text-white'
                      : 'border-[#1482DB] bg-[#1482DB] text-white'
                    : 'border-slate-400/60 bg-white/70 text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {text}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[292px_1fr] md:items-center">
        {/* 10x10 Asset Gear Matrix + Proportion Badge */}
        <div className="mx-auto w-full max-w-[292px] border border-slate-300 bg-[#FAF7F0] p-2.5 dark:border-slate-700 dark:bg-slate-950">
          <div className="mb-2 flex items-center justify-between gap-2 border-b border-slate-300/80 pb-1.5 dark:border-slate-800">
            <span className="font-mono text-[10px] font-bold tracking-wider text-slate-600 dark:text-slate-400">
              {isAr ? 'مصفوفة 100 أصل' : '100-ASSET MATRIX'}
            </span>
            <span
              dir="ltr"
              className="rounded px-2 py-0.5 font-mono text-[11px] font-extrabold text-white"
              style={{ backgroundColor: activeRatioColor }}
            >
              {activeCount} / 100
            </span>
          </div>

          <svg
            viewBox="0 0 280 280"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مصفوفة 10 في 10 من أيقونات الأصول الصناعية توضح 11 عطلاً مرتبطاً بالعمر و89 عطلاً عشوائياً'
                : '10 by 10 grid of industrial gear icons showing 11 age-related failures and 89 random failures'
            }
          >
            <defs>
              <pattern
                id={`${uid}-grid`}
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 28 0 L 0 0 0 28"
                  fill="none"
                  stroke="rgba(100,116,139,0.12)"
                  strokeWidth="0.6"
                />
              </pattern>
            </defs>
            <rect width="280" height="280" fill="#FAF7F0" rx="3" />
            <rect width="280" height="280" fill={`url(#${uid}-grid)`} rx="3" />

            {Array.from({ length: 100 }, (_, idx) => {
              const row = Math.floor(idx / 10);
              const col = idx % 10;
              const cx = col * 28 + 14;
              const cy = row * 28 + 14;
              const isAge = idx < 11;
              const dimmed =
                (filter === 'age' && !isAge) || (filter === 'random' && isAge);
              const fill = isAge ? '#1482DB' : '#334155';
              const accent = isAge ? '#1482DB' : '#D9480F';

              return (
                <g
                  key={idx}
                  transform={`translate(${cx}, ${cy}) scale(0.96)`}
                  opacity={dimmed ? 0.14 : 1}
                  className="transition-opacity duration-300 motion-reduce:transition-none"
                >
                  <title>
                    {isAge ? 'Age-Related (11%)' : 'Random Failure (89%)'}
                  </title>
                  <path d={GEAR_PATH} fill={isAge ? fill : accent} />
                  <circle cx="0" cy="0.7" r="3.1" fill="#FAF7F0" />
                </g>
              );
            })}

            {/* Hairline outline highlighting the 11 age-related assets when visible */}
            {filter !== 'random' && (
              <path
                d="M 2 2 H 278 V 28 H 28 V 56 H 2 Z"
                fill="none"
                stroke="#1482DB"
                strokeWidth="1.6"
                strokeDasharray="4 3"
                opacity="0.85"
              />
            )}
          </svg>

          <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-300/80 pt-1.5 text-[10px] font-bold text-slate-700 dark:border-slate-800 dark:text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1482DB]" />
              {isAr ? 'عمر: 11' : 'Age: 11'}
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              {activeRatioLabel}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#D9480F]" />
              {isAr ? 'عشوائي: 89' : 'Random: 89'}
            </span>
          </div>
        </div>

        {/* Dynamic Breakdown Cards */}
        <div className="flex flex-col gap-3">
          <div
            className={`border-s-4 border-[#1482DB] bg-white p-4 transition-opacity dark:bg-slate-800/70 ${
              filter === 'random' ? 'opacity-40' : 'opacity-100'
            }`}
          >
            <div className="text-sm font-bold text-[#1482DB]">
              {labels.ageTitle}
            </div>
            <p className="mt-1 mb-0 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {labels.ageNote}
            </p>
          </div>

          <div
            className={`border-s-4 border-[#D9480F] bg-white p-4 transition-opacity dark:bg-slate-800/70 ${
              filter === 'age' ? 'opacity-40' : 'opacity-100'
            }`}
          >
            <div className="text-sm font-bold text-[#D9480F]">
              {labels.randomTitle}
            </div>
            <p className="mt-1 mb-0 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {labels.randomNote}
            </p>
          </div>
        </div>
      </div>
    </figure>
  );
}
