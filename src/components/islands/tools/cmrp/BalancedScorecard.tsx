import { useState } from 'react';

interface BalancedScorecardProps {
  lang?: 'ar' | 'en';
}

const PERSPECTIVES = [
  {
    id: 'financial',
    nameAr: 'البعد المالي (Financial)',
    nameEn: 'Financial Perspective',
    hintAr: 'كيف نبدو أمام المساهمين؟ مثال: تكلفة الصيانة كنسبة من ERV.',
    hintEn:
      'How do we look to stakeholders? e.g., Maintenance cost as % of ERV.',
    accent: 'accent-amber-600',
    badge:
      'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200',
  },
  {
    id: 'customer',
    nameAr: 'بعد العملاء والإنتاج (Customer)',
    nameEn: 'Customer / Operations Perspective',
    hintAr: 'كيف يرانا الإنتاج؟ مثال: الإتاحة التشغيلية والتلبية في الموعد.',
    hintEn:
      'How does Production view us? e.g., Operational availability & on-time delivery.',
    accent: 'accent-sky-600',
    badge: 'bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-200',
  },
  {
    id: 'internal',
    nameAr: 'بعد العمليات الداخلية (Internal Processes)',
    nameEn: 'Internal Processes Perspective',
    hintAr:
      'أين يجب أن نتفوق؟ مثال: الالتزام بالجدول الأسبوعي والعمل الاستباقي.',
    hintEn:
      'Where must we excel? e.g., Weekly schedule compliance & proactive ratio.',
    accent: 'accent-teal-600',
    badge: 'bg-teal-100 text-teal-900 dark:bg-teal-900/40 dark:text-teal-200',
  },
  {
    id: 'learning',
    nameAr: 'بعد التعلم والنمو (Learning & Growth)',
    nameEn: 'Learning & Growth Perspective',
    hintAr: 'كيف نطور قدرات الغد؟ مثال: ساعات التدريب وتغطية مصفوفة الجدارات.',
    hintEn:
      'How do we grow tomorrow’s capability? e.g., Training hours & skills matrix.',
    accent: 'accent-violet-600',
    badge:
      'bg-violet-100 text-violet-900 dark:bg-violet-900/40 dark:text-violet-200',
  },
] as const;

export default function BalancedScorecard({
  lang = 'ar',
}: BalancedScorecardProps) {
  const isAr = lang === 'ar';
  const [scores, setScores] = useState<Record<string, number>>({
    financial: 80,
    customer: 75,
    internal: 70,
    learning: 65,
  });

  const avg = Math.round(
    (scores.financial + scores.customer + scores.internal + scores.learning) / 4
  );

  const weakest = PERSPECTIVES.reduce((a, b) =>
    scores[a.id] <= scores[b.id] ? a : b
  );

  const spread =
    Math.max(...Object.values(scores)) - Math.min(...Object.values(scores));

  const status =
    avg >= 85 && spread <= 20
      ? {
          level: isAr ? 'متوازن وممتاز' : 'Well Balanced',
          text: isAr
            ? 'الأبعاد الأربعة متقاربة وقوية — تحسّن المؤشرات القيادية يغذّي النتائج التأخيرية بثبات.'
            : 'All four perspectives are strong and aligned — leading inputs steadily sustain lagging outcomes.',
          ring: 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/30',
        }
      : avg >= 65
        ? {
            level: isAr ? 'توازن جزئي' : 'Partially Balanced',
            text: isAr
              ? 'يوجد بُعد أو أكثر متأخر — عالج المؤشرات القيادية في الأضعف قبل انعكاسه على الإتاحة والتكلفة.'
              : 'One or more perspectives trail behind — strengthen the weakest leading inputs before results slip.',
            ring: 'border-amber-400 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/30',
          }
        : {
            level: isAr ? 'غير متوازن' : 'Imbalanced',
            text: isAr
              ? 'التركيز على بعد واحد وإهمال البقية يعرّض الأصول للانهيار المفاجئ رغم أي وفر مالي مؤقت.'
              : 'Over-indexing on one perspective leaves assets vulnerable despite any short-term savings.',
            ring: 'border-rose-400 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/30',
          };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'محاكي بطاقة الأداء المتوازن (Balanced Scorecard Simulator)'
            : 'Balanced Scorecard Simulator'}
        </span>
        <span
          dir="ltr"
          className="rounded-full bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-sky-700"
        >
          Avg: {avg}%
        </span>
      </div>

      <div className="space-y-3 bg-[#FAF7F0] p-5 dark:bg-slate-950/60">
        <div className="grid gap-3 sm:grid-cols-2">
          {PERSPECTIVES.map((p) => (
            <div
              key={p.id}
              className="rounded-lg border border-slate-300/90 bg-white/80 p-3.5 dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <label
                  htmlFor={`bsc-${p.id}-${lang}`}
                  className="text-xs font-bold text-slate-800 dark:text-slate-100"
                >
                  {isAr ? p.nameAr : p.nameEn}
                </label>
                <span
                  dir="ltr"
                  className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${p.badge}`}
                >
                  {scores[p.id]}%
                </span>
              </div>
              <p className="!mb-2 !mt-0 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {isAr ? p.hintAr : p.hintEn}
              </p>
              <input
                id={`bsc-${p.id}-${lang}`}
                type="range"
                min={0}
                max={100}
                value={scores[p.id]}
                onChange={(e) =>
                  setScores((prev) => ({
                    ...prev,
                    [p.id]: Number(e.target.value),
                  }))
                }
                className={`w-full cursor-pointer ${p.accent}`}
              />
            </div>
          ))}
        </div>

        <div className={`rounded-lg border p-3.5 text-xs ${status.ring}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-slate-900 dark:text-slate-100">
            <span>
              {isAr ? 'حالة التوازن:' : 'Balance Status:'} {status.level}
            </span>
            <span dir="ltr" className="font-mono">
              {isAr ? `الفجوة: ${spread}%` : `Spread: ${spread}%`}
            </span>
          </div>
          <p className="!mb-0 !mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
            {status.text}
          </p>
          <p className="!mb-0 !mt-1 font-semibold text-slate-800 dark:text-slate-200">
            {isAr
              ? `أضعف بُعد حالياً: ${weakest.nameAr} (${scores[weakest.id]}%) — ابدأ بمعالجة مدخلاته القيادية أولاً.`
              : `Weakest perspective: ${weakest.nameEn} (${scores[weakest.id]}%) — address its leading inputs first.`}
          </p>
        </div>
      </div>
    </div>
  );
}
