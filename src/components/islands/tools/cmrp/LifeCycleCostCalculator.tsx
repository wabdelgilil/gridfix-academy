import { useState } from 'react';

interface LifeCycleCostCalculatorProps {
  lang?: 'ar' | 'en';
}

export default function LifeCycleCostCalculator({
  lang = 'ar',
}: LifeCycleCostCalculatorProps) {
  const isAr = lang === 'ar';
  const [capexA, setCapexA] = useState(500000);
  const [opexA, setOpexA] = useState(120000);
  const [capexB, setCapexB] = useState(800000);
  const [opexB, setOpexB] = useState(30000);
  const [years, setYears] = useState(10);

  const safeCapexA = Math.max(0, capexA);
  const safeOpexA = Math.max(0, opexA);
  const safeCapexB = Math.max(0, capexB);
  const safeOpexB = Math.max(0, opexB);

  const totalOpexA = safeOpexA * years;
  const totalOpexB = safeOpexB * years;
  const totalA = safeCapexA + totalOpexA;
  const totalB = safeCapexB + totalOpexB;
  const diff = Math.abs(totalA - totalB);
  const maxTotal = Math.max(totalA, totalB, 1);
  const winner = totalB < totalA ? 'B' : totalA < totalB ? 'A' : 'TIE';

  // Exact crossover year when one option has lower CapEx but higher OpEx
  let breakEvenYrs: number | null = null;
  if (safeCapexA < safeCapexB && safeOpexA > safeOpexB) {
    breakEvenYrs = (safeCapexB - safeCapexA) / (safeOpexA - safeOpexB);
  } else if (safeCapexB < safeCapexA && safeOpexB > safeOpexA) {
    breakEvenYrs = (safeCapexA - safeCapexB) / (safeOpexB - safeOpexA);
  }

  function fmt(n: number) {
    return n.toLocaleString('en-US');
  }

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'حاسبة تكلفة دورة الحياة (LCC) — مقارنة الخيارات عبر العمر الافتراضي'
            : 'Life Cycle Cost (LCC) Calculator — Multi-Year Ownership Comparison'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-slate-600 dark:text-slate-300"
        >
          LCC = CapEx + (OpEx × Yrs)
        </span>
      </div>

      <div className="space-y-5 bg-[#FAF7F0] p-5 dark:bg-slate-950/60">
        <label className="block text-sm font-bold text-slate-800 dark:text-slate-200">
          <span className="flex items-center justify-between">
            <span>{isAr ? 'العمر الافتراضي للأصل' : 'Asset Service Life'}</span>
            <span
              dir="ltr"
              className="font-mono text-sky-700 dark:text-sky-400"
            >
              {`${years} ${isAr ? 'سنة' : 'yrs'}`}
            </span>
          </span>
          <input
            type="range"
            min={3}
            max={25}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="mt-2 w-full accent-teal-600"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-rose-200 bg-white p-4 dark:border-rose-900/60 dark:bg-slate-900">
            <p className="mb-3 text-sm font-extrabold text-rose-700 dark:text-rose-400">
              {isAr
                ? 'الخيار (أ): سعر شراء منخفض'
                : 'Option A: Lower Upfront Price'}
            </p>
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {isAr
                ? 'سعر الشراء الأولي (CapEx) — دولار'
                : 'Initial Purchase Price (CapEx) — USD'}
            </label>
            <input
              dir="ltr"
              type="number"
              min={0}
              step={10000}
              value={capexA}
              onChange={(e) => setCapexA(Number(e.target.value))}
              className="mb-3 w-full rounded-lg border border-slate-300 bg-[#FAF7F0] px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {isAr
                ? 'التشغيل والصيانة السنوية (OpEx/yr) — دولار'
                : 'Annual Operating & Maint (OpEx/yr) — USD'}
            </label>
            <input
              dir="ltr"
              type="number"
              min={0}
              step={5000}
              value={opexA}
              onChange={(e) => setOpexA(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-[#FAF7F0] px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                style={{ width: `${(safeCapexA / maxTotal) * 100}%` }}
                className="bg-sky-500 transition-all duration-300"
                title="CapEx"
              />
              <div
                style={{ width: `${(totalOpexA / maxTotal) * 100}%` }}
                className="bg-rose-500 transition-all duration-300"
                title="OpEx"
              />
            </div>
            <p
              dir="ltr"
              className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-center font-mono text-base font-black text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
            >
              {`$${fmt(totalA)}`}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-white p-4 dark:border-emerald-900/60 dark:bg-slate-900">
            <p className="mb-3 text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
              {isAr
                ? 'الخيار (ب): تصميم عالي الاعتمادية'
                : 'Option B: High-Reliability Design'}
            </p>
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {isAr
                ? 'سعر الشراء الأولي (CapEx) — دولار'
                : 'Initial Purchase Price (CapEx) — USD'}
            </label>
            <input
              dir="ltr"
              type="number"
              min={0}
              step={10000}
              value={capexB}
              onChange={(e) => setCapexB(Number(e.target.value))}
              className="mb-3 w-full rounded-lg border border-slate-300 bg-[#FAF7F0] px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {isAr
                ? 'التشغيل والصيانة السنوية (OpEx/yr) — دولار'
                : 'Annual Operating & Maint (OpEx/yr) — USD'}
            </label>
            <input
              dir="ltr"
              type="number"
              min={0}
              step={5000}
              value={opexB}
              onChange={(e) => setOpexB(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-[#FAF7F0] px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                style={{ width: `${(safeCapexB / maxTotal) * 100}%` }}
                className="bg-sky-500 transition-all duration-300"
                title="CapEx"
              />
              <div
                style={{ width: `${(totalOpexB / maxTotal) * 100}%` }}
                className="bg-emerald-500 transition-all duration-300"
                title="OpEx"
              />
            </div>
            <p
              dir="ltr"
              className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-center font-mono text-base font-black text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              {`$${fmt(totalB)}`}
            </p>
          </div>
        </div>

        <div
          className={`rounded-xl border px-4 py-3.5 text-sm ${
            winner === 'B'
              ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
              : winner === 'A'
                ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200'
                : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <p className="font-bold">
            {winner === 'TIE' ? (
              isAr ? (
                'الخياران متعادلان تماماً في إجمالي تكلفة دورة الحياة.'
              ) : (
                'Both options tie at identical total Life Cycle Cost.'
              )
            ) : winner === 'B' ? (
              isAr ? (
                <>
                  الخيار (ب) أوفر بقيمة{' '}
                  <span dir="ltr" className="font-mono font-black">
                    ${fmt(diff)}
                  </span>{' '}
                  عبر {years} سنوات.
                </>
              ) : (
                <>
                  Option B saves{' '}
                  <span dir="ltr" className="font-mono font-black">
                    ${fmt(diff)}
                  </span>{' '}
                  net over {years} years.
                </>
              )
            ) : isAr ? (
              <>
                الخيار (أ) أوفر بقيمة{' '}
                <span dir="ltr" className="font-mono font-black">
                  ${fmt(diff)}
                </span>{' '}
                عبر {years} سنوات.
              </>
            ) : (
              <>
                Option A saves{' '}
                <span dir="ltr" className="font-mono font-black">
                  ${fmt(diff)}
                </span>{' '}
                net over {years} years.
              </>
            )}
          </p>
          <p className="mt-1 text-xs opacity-90">
            {breakEvenYrs !== null ? (
              isAr ? (
                <>
                  نقطة التعادل التراكمي عند السنة{' '}
                  <span dir="ltr" className="font-mono font-bold">
                    {breakEvenYrs.toFixed(1)}
                  </span>{' '}
                  — بعدها يبدأ التصميم الاعتمادي بتحقيق وفر متصاعد كل عام.
                </>
              ) : (
                <>
                  Cumulative break-even occurs at year{' '}
                  <span dir="ltr" className="font-mono font-bold">
                    {breakEvenYrs.toFixed(1)}
                  </span>{' '}
                  — every year beyond that compounds net savings for the
                  lower-OpEx asset.
                </>
              )
            ) : isAr ? (
              'يتفوّق أحد الخيارين في سعر الشراء وفي التشغيل السنوي معاً دون تقاطع.'
            ) : (
              'One option dominates in both CapEx and annual OpEx with no crossover point.'
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
