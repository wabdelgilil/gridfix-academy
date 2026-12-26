import { useState } from 'react';

interface OeeClockLossesVisualProps {
  lang?: 'ar' | 'en';
}

export default function OeeClockLossesVisual({
  lang = 'ar',
}: OeeClockLossesVisualProps) {
  const [availLoss, setAvailLoss] = useState(90); // minutes out of 450
  const [perfLoss, setPerfLoss] = useState(60); // equivalent lost minutes
  const [qualLoss, setQualLoss] = useState(18); // equivalent scrap minutes
  const isAr = lang === 'ar';

  const planned = 450; // 480 - 30 min lunch
  const runTime = Math.max(30, planned - availLoss);
  const netTime = Math.max(15, runTime - perfLoss);
  const goodTime = Math.max(5, netTime - qualLoss);

  const avail = runTime / planned;
  const perf = netTime / runTime;
  const qual = goodTime / netTime;
  const oee = avail * perf * qual * 100;
  const isWorldClass = oee >= 85;

  const pct = (m: number) => `${Math.max(0, (m / planned) * 100).toFixed(1)}%`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 3.2 // شريط وردية 8 ساعات: فين بتضيع فلوس المصنع؟'
              : 'FIG 3.2 // 8-Hour Shift Loss Waterfall'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'حرّك خسائر الإتاحة والأداء والجودة وشوف الوقت المنتج الحقيقي'
              : 'Adjust the 3 loss sliders and watch productive shift time shrink'}
          </div>
        </div>
        <span
          dir="ltr"
          className={`rounded border px-3 py-1 font-mono text-sm font-bold ${
            isWorldClass
              ? 'border-emerald-600 bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'border-[#D9480F] bg-orange-100 text-[#9a3412] dark:bg-orange-950/60 dark:text-orange-300'
          }`}
        >
          OEE = {oee.toFixed(1)}%
        </span>
      </div>

      <div className="p-5">
        {/* Stacked Visual Waterfall */}
        <div className="space-y-3 rounded-md border border-slate-300 bg-[#F8F6F1] p-4 shadow-inner dark:border-slate-700 dark:bg-[#11151d]">
          {/* Row 1: Planned */}
          <div>
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span>
                {isAr
                  ? 'الوقت المخطط للإنتاج (بعد الغداء)'
                  : 'Planned Production Time'}
              </span>
              <span dir="ltr" className="font-mono">
                450 min (100%)
              </span>
            </div>
            <div className="h-6 w-full overflow-hidden rounded bg-slate-200 dark:bg-slate-800">
              <div className="h-full w-full rounded bg-gradient-to-b from-slate-400 to-slate-600" />
            </div>
          </div>

          {/* Row 2: Availability */}
          <div>
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span className="text-[#0c5ba0] dark:text-[#60a5fa]">
                {isAr
                  ? `1. وقت التشغيل (الإتاحة = ${(avail * 100).toFixed(1)}%)`
                  : `1. Run Time (Availability = ${(avail * 100).toFixed(1)}%)`}
              </span>
              <span
                dir="ltr"
                className="font-mono text-rose-700 dark:text-rose-400"
              >
                −{availLoss} min
              </span>
            </div>
            <div className="flex h-6 w-full overflow-hidden rounded bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full bg-gradient-to-b from-sky-400 to-[#1482DB] transition-all duration-200"
                style={{ width: pct(runTime) }}
              />
              <div
                className="h-full bg-rose-500/80 transition-all duration-200"
                style={{ width: pct(availLoss) }}
              />
            </div>
          </div>

          {/* Row 3: Performance */}
          <div>
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span className="text-amber-700 dark:text-amber-400">
                {isAr
                  ? `2. التشغيل بالسرعة القياسية (الأداء = ${(perf * 100).toFixed(1)}%)`
                  : `2. Net Run Time (Performance = ${(perf * 100).toFixed(1)}%)`}
              </span>
              <span
                dir="ltr"
                className="font-mono text-amber-700 dark:text-amber-400"
              >
                −{perfLoss} min
              </span>
            </div>
            <div className="flex h-6 w-full overflow-hidden rounded bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full bg-gradient-to-b from-amber-400 to-amber-600 transition-all duration-200"
                style={{ width: pct(netTime) }}
              />
              <div
                className="h-full bg-amber-300/70 transition-all duration-200"
                style={{ width: pct(runTime - netTime) }}
              />
            </div>
          </div>

          {/* Row 4: Quality (Final OEE) */}
          <div className="relative">
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span
                className={
                  isWorldClass
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-[#D9480F]'
                }
              >
                {isAr
                  ? `3. الإنتاج السليم الفعلي (الجودة = ${(qual * 100).toFixed(1)}%)`
                  : `3. Good Output Time (Quality = ${(qual * 100).toFixed(1)}%)`}
              </span>
              <span dir="ltr" className="font-mono">
                {goodTime} / 450 min
              </span>
            </div>
            <div className="relative h-8 w-full overflow-hidden rounded bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full transition-all duration-200 ${
                  isWorldClass
                    ? 'bg-gradient-to-b from-emerald-400 to-emerald-700'
                    : 'bg-gradient-to-b from-orange-400 to-[#D9480F]'
                }`}
                style={{ width: pct(goodTime) }}
              />
              {/* World-Class 85% Marker */}
              <div
                className="absolute inset-y-0 border-s-2 border-dashed border-slate-900 dark:border-white"
                style={{ insetInlineStart: '85%' }}
                title="World-Class 85%"
              />
            </div>
            <div
              className="mt-1 flex justify-between font-mono text-[10px] font-bold text-slate-500"
              dir="ltr"
            >
              <span>0%</span>
              <span>TARGET: WORLD-CLASS 85%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Sliders */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <label className="rounded border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-800/70">
            <span className="block text-xs font-bold text-[#0c5ba0] dark:text-[#60a5fa]">
              {isAr ? 'أعطال وتبديل (دقيقة)' : 'Breakdowns & Setup (min)'}
            </span>
            <input
              type="range"
              min={0}
              max={180}
              value={availLoss}
              onChange={(e) => setAvailLoss(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-[#1482DB]"
            />
            <span
              dir="ltr"
              className="block text-end font-mono text-xs font-bold"
            >
              {availLoss} min
            </span>
          </label>
          <label className="rounded border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-800/70">
            <span className="block text-xs font-bold text-amber-700 dark:text-amber-400">
              {isAr ? 'توقف دقيق وبطء (دقيقة)' : 'Minor Stops & Speed (min)'}
            </span>
            <input
              type="range"
              min={0}
              max={140}
              value={perfLoss}
              onChange={(e) => setPerfLoss(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-amber-600"
            />
            <span
              dir="ltr"
              className="block text-end font-mono text-xs font-bold"
            >
              {perfLoss} min
            </span>
          </label>
          <label className="rounded border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-800/70">
            <span className="block text-xs font-bold text-rose-700 dark:text-rose-400">
              {isAr ? 'خردة وعيوب جودة (دقيقة)' : 'Scrap & Defects (min)'}
            </span>
            <input
              type="range"
              min={0}
              max={80}
              value={qualLoss}
              onChange={(e) => setQualLoss(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-rose-600"
            />
            <span
              dir="ltr"
              className="block text-end font-mono text-xs font-bold"
            >
              {qualLoss} min
            </span>
          </label>
        </div>
      </div>
    </figure>
  );
}
