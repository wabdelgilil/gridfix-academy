import { useState } from 'react';

interface OeePackagingVisualProps {
  lang?: 'ar' | 'en';
}

export default function OeePackagingVisual({
  lang = 'ar',
}: OeePackagingVisualProps) {
  const [scenario, setScenario] = useState<'current' | 'smed'>('current');
  const isAr = lang === 'ar';
  const isSmed = scenario === 'smed';

  const availability = isSmed ? 90.0 : 80.0;
  const performance = isSmed ? 95.0 : 83.3;
  const quality = isSmed ? 99.5 : 95.0;
  const oee = (
    (availability / 100) *
    (performance / 100) *
    (quality / 100) *
    100
  ).toFixed(1);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              isSmed ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'PACKAGING SHIFT // مختبر OEE والخسائر الست وتقنية SMED'
              : 'PACKAGING SHIFT // OEE, SIX LOSSES & SMED LAB'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setScenario('current')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              !isSmed
                ? 'bg-amber-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'الوضع الحالي (OEE = 63.3%)' : 'Baseline Shift (63.3%)'}
          </button>
          <button
            type="button"
            onClick={() => setScenario('smed')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              isSmed
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr
              ? 'تطبيق SMED + منع الانحشار (85.1%)'
              : 'Apply SMED + Sensors (85.1%)'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
            <div className="font-mono text-[11px] text-slate-400">
              AVAILABILITY
            </div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-sky-400">
              {availability.toFixed(1)}%
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {isSmed
                ? isAr
                  ? 'تبديل SMED أقل من 10 دقائق'
                  : 'SMED changeover under 10 min'
                : isAr
                  ? '360 ÷ 450 دقيقة مخططة'
                  : '360 ÷ 450 planned min'}
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
            <div className="font-mono text-[11px] text-slate-400">
              PERFORMANCE
            </div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-amber-400">
              {performance.toFixed(1)}%
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {isSmed
                ? isAr
                  ? 'القضاء على التوقفات الدقيقة'
                  : 'Minor stops eliminated'
                : isAr
                  ? '600 ÷ 720 قطعة نظرية'
                  : '600 ÷ 720 theoretical'}
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
            <div className="font-mono text-[11px] text-slate-400">QUALITY</div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-rose-400">
              {quality.toFixed(1)}%
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {isSmed
                ? isAr
                  ? 'ضبط حراري يمنع خردة الإحماء'
                  : 'Thermal tuning cuts startup scrap'
                : isAr
                  ? '570 سليمة ÷ 600 منتجة'
                  : '570 good ÷ 600 total'}
            </p>
          </div>

          <div
            className={`rounded-lg border p-4 ${
              isSmed
                ? 'border-emerald-500/40 bg-emerald-950/25'
                : 'border-amber-500/40 bg-amber-950/20'
            }`}
          >
            <div className="font-mono text-[11px] text-slate-400">
              WORLD-CLASS TARGET ≥ 85%
            </div>
            <div
              className={`mt-1 font-mono text-2xl font-extrabold ${
                isSmed ? 'text-emerald-300' : 'text-amber-300'
              }`}
            >
              {oee}% OEE
            </div>
            <p className="mt-1 text-xs text-slate-300">
              {isSmed
                ? isAr
                  ? 'دخلت فئة التصنيع العالمي المستوى!'
                  : 'World-Class Manufacturing achieved!'
                : isAr
                  ? 'دون المعيار العالمي (85%)'
                  : 'Below 85% World-Class benchmark'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
