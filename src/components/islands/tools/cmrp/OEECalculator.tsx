import { useState } from 'react';

interface OEECalculatorProps {
  lang?: 'ar' | 'en';
}

export default function OEECalculator({ lang = 'ar' }: OEECalculatorProps) {
  const isAr = lang === 'ar';
  const [mode, setMode] = useState<'sliders' | 'shift'>('sliders');

  // Slider mode state
  const [availability, setAvailability] = useState(80);
  const [performance, setPerformance] = useState(83.3);
  const [quality, setQuality] = useState(95);

  // Raw shift data state
  const [plannedMin, setPlannedMin] = useState(450);
  const [downtimeMin, setDowntimeMin] = useState(90);
  const [idealRate, setIdealRate] = useState(2);
  const [totalParts, setTotalParts] = useState(600);
  const [rejectParts, setRejectParts] = useState(30);

  const runMin = Math.max(0, plannedMin - downtimeMin);
  const maxParts = runMin * idealRate;
  const goodParts = Math.max(0, totalParts - rejectParts);

  const activeA =
    mode === 'sliders'
      ? availability
      : plannedMin > 0
        ? Math.min(100, (runMin / plannedMin) * 100)
        : 0;
  const activeP =
    mode === 'sliders'
      ? performance
      : maxParts > 0
        ? Math.min(100, (totalParts / maxParts) * 100)
        : 0;
  const activeQ =
    mode === 'sliders'
      ? quality
      : totalParts > 0
        ? Math.min(100, (goodParts / totalParts) * 100)
        : 0;

  const oee = (activeA / 100) * (activeP / 100) * (activeQ / 100) * 100;
  const isWorldClass = oee >= 85;

  const weakest =
    activeA <= activeP && activeA <= activeQ
      ? isAr
        ? 'الإتاحة (A)'
        : 'Availability (A)'
      : activeP <= activeQ
        ? isAr
          ? 'الأداء (P)'
          : 'Performance (P)'
        : isAr
          ? 'الجودة (Q)'
          : 'Quality (Q)';

  const reset = () => {
    setAvailability(80);
    setPerformance(83.3);
    setQuality(95);
    setPlannedMin(450);
    setDowntimeMin(90);
    setIdealRate(2);
    setTotalParts(600);
    setRejectParts(30);
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80">
        <span className="text-xs font-bold text-slate-800 dark:text-sky-200">
          {isAr
            ? 'حاسبة OEE التفاعلية — عوامل A × P × Q أو بيانات الوردية الفعلية'
            : 'Interactive OEE Calculator — Factor Sliders or Raw Shift Data'}
        </span>

        <div className="flex rounded-lg border border-slate-400/60 bg-white/80 p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMode('sliders')}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              mode === 'sliders'
                ? 'bg-sky-700 text-white'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'مؤشرات A/P/Q' : 'A/P/Q Sliders'}
          </button>
          <button
            type="button"
            onClick={() => setMode('shift')}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              mode === 'shift'
                ? 'bg-sky-700 text-white'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'أرقام الوردية' : 'Shift Data'}
          </button>
        </div>
      </div>

      <div className="space-y-4 bg-[#F7F5F0] p-5 dark:bg-slate-950/60">
        {mode === 'sliders' ? (
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex justify-between text-xs font-bold text-sky-800 dark:text-sky-300">
                <span>{isAr ? 'الإتاحة (A)' : 'Availability (A)'}</span>
                <span dir="ltr" className="font-mono">
                  {availability.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={availability}
                onChange={(e) => setAvailability(Number(e.target.value))}
                className="mt-2 w-full cursor-pointer accent-sky-600"
              />
              <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">
                {isAr ? 'الهدف العالمي: 90% فأكثر' : 'World-Class: ≥ 90%'}
              </span>
            </label>

            <label className="rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex justify-between text-xs font-bold text-amber-800 dark:text-amber-300">
                <span>{isAr ? 'الأداء (P)' : 'Performance (P)'}</span>
                <span dir="ltr" className="font-mono">
                  {performance.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={performance}
                onChange={(e) => setPerformance(Number(e.target.value))}
                className="mt-2 w-full cursor-pointer accent-amber-600"
              />
              <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">
                {isAr ? 'الهدف العالمي: 95% فأكثر' : 'World-Class: ≥ 95%'}
              </span>
            </label>

            <label className="rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex justify-between text-xs font-bold text-rose-800 dark:text-rose-300">
                <span>{isAr ? 'الجودة (Q)' : 'Quality (Q)'}</span>
                <span dir="ltr" className="font-mono">
                  {quality.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.1}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="mt-2 w-full cursor-pointer accent-rose-600"
              />
              <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">
                {isAr ? 'الهدف العالمي: 99.9%' : 'World-Class: ≥ 99.9%'}
              </span>
            </label>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <label className="rounded-lg border border-slate-300 bg-white p-2.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-900">
              <span>{isAr ? 'وقت مخطط (د)' : 'Planned (min)'}</span>
              <input
                type="number"
                min={1}
                max={1440}
                value={plannedMin}
                onChange={(e) =>
                  setPlannedMin(Math.max(1, Number(e.target.value)))
                }
                className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-2 py-1 font-mono text-sm dark:border-slate-600 dark:bg-slate-800"
              />
            </label>
            <label className="rounded-lg border border-slate-300 bg-white p-2.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-900">
              <span>{isAr ? 'توقفات (د)' : 'Downtime (min)'}</span>
              <input
                type="number"
                min={0}
                max={plannedMin}
                value={downtimeMin}
                onChange={(e) =>
                  setDowntimeMin(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-2 py-1 font-mono text-sm dark:border-slate-600 dark:bg-slate-800"
              />
            </label>
            <label className="rounded-lg border border-slate-300 bg-white p-2.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-900">
              <span>
                {isAr ? 'السرعة القياسية (ق/د)' : 'Ideal Rate (pcs/min)'}
              </span>
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={idealRate}
                onChange={(e) =>
                  setIdealRate(Math.max(0.1, Number(e.target.value)))
                }
                className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-2 py-1 font-mono text-sm dark:border-slate-600 dark:bg-slate-800"
              />
            </label>
            <label className="rounded-lg border border-slate-300 bg-white p-2.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-900">
              <span>{isAr ? 'إجمالي القطع' : 'Total Parts'}</span>
              <input
                type="number"
                min={0}
                value={totalParts}
                onChange={(e) =>
                  setTotalParts(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-2 py-1 font-mono text-sm dark:border-slate-600 dark:bg-slate-800"
              />
            </label>
            <label className="rounded-lg border border-slate-300 bg-white p-2.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-900">
              <span>{isAr ? 'المعيب والخردة' : 'Rejects'}</span>
              <input
                type="number"
                min={0}
                max={totalParts}
                value={rejectParts}
                onChange={(e) =>
                  setRejectParts(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-2 py-1 font-mono text-sm dark:border-slate-600 dark:bg-slate-800"
              />
            </label>
          </div>
        )}

        {/* High-contrast #0f172a KPI Dashboard */}
        <div className="grid gap-2.5 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الإتاحة (A)' : 'Availability'}
            </div>
            <div
              dir="ltr"
              className="font-mono text-xl font-extrabold text-sky-400"
            >
              {activeA.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الأداء (P)' : 'Performance'}
            </div>
            <div
              dir="ltr"
              className="font-mono text-xl font-extrabold text-amber-400"
            >
              {activeP.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الجودة (Q)' : 'Quality'}
            </div>
            <div
              dir="ltr"
              className="font-mono text-xl font-extrabold text-rose-400"
            >
              {activeQ.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-center">
            <div className="text-[11px] font-semibold text-slate-200">
              {isAr ? 'OEE الكلي' : 'Overall OEE'}
            </div>
            <div
              dir="ltr"
              className={`font-mono text-xl font-extrabold ${
                isWorldClass ? 'text-emerald-300' : 'text-orange-300'
              }`}
            >
              {oee.toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Diagnostic Summary Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-300 bg-white px-4 py-3 text-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="space-y-0.5">
            <div className="font-bold text-slate-900 dark:text-slate-100">
              {isWorldClass
                ? isAr
                  ? 'الحالة: مستوى عالمي للنخبة (85% فأكثر).'
                  : 'Status: World-Class Manufacturing (≥ 85%).'
                : isAr
                  ? 'الحالة: دون المعيار العالمي (85%).'
                  : 'Status: Below World-Class benchmark (85%).'}
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              {isAr
                ? `أضعف عامل حالياً هو ${weakest} — ركّز عليه أولاً لأن حاصل الضرب يتبع أضعف حلقة.`
                : `Weakest factor: ${weakest} — target this factor first because multiplication penalizes the weakest link.`}
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="shrink-0 cursor-pointer rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
          >
            {isAr ? 'إعادة الضبط' : 'Reset'}
          </button>
        </div>
      </div>
    </div>
  );
}
