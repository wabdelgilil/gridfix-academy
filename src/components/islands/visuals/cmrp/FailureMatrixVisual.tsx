import { useState } from 'react';

interface FailureMatrixVisualProps {
  lang?: 'ar' | 'en';
}

type FilterMode = 'all' | 'age' | 'random';

export default function FailureMatrixVisual({
  lang = 'ar',
}: FailureMatrixVisualProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const isAr = lang === 'ar';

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

      <div className="grid gap-6 p-5 md:grid-cols-[260px_1fr] md:items-center">
        {/* 10x10 Asset Matrix */}
        <div
          dir="ltr"
          className="mx-auto grid w-full max-w-[260px] grid-cols-10 gap-1.5 border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-950"
        >
          {Array.from({ length: 100 }, (_, idx) => {
            const isAge = idx < 11;
            const dimmed =
              (filter === 'age' && !isAge) || (filter === 'random' && isAge);
            return (
              <div
                key={idx}
                className={`aspect-square transition-opacity duration-300 ${
                  isAge ? 'bg-[#1482DB]' : 'bg-[#D9480F]'
                } ${dimmed ? 'opacity-15' : 'opacity-100'}`}
                title={isAge ? 'Age-Related (11%)' : 'Random Failure (89%)'}
              />
            );
          })}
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
