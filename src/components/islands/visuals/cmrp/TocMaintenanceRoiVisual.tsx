import { useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface TocMaintenanceRoiVisualProps {
  lang?: 'ar' | 'en';
}

const THROUGHPUT_PER_HOUR = 24000;
const BUDGET = 10000;

export default function TocMaintenanceRoiVisual({
  lang = 'ar',
}: TocMaintenanceRoiVisualProps) {
  const [target, setTarget] = useState<'non-bottleneck' | 'bottleneck'>(
    'bottleneck'
  );
  const [hoursSaved, setHoursSaved] = useState(4);
  const isAr = lang === 'ar';
  const isBottleneck = target === 'bottleneck';

  const gainedDollars = isBottleneck ? hoursSaved * THROUGHPUT_PER_HOUR : 0;
  const roiPct = isBottleneck
    ? Math.round(((gainedDollars - BUDGET) / BUDGET) * 100)
    : -100;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 3.1.E — أين تنفق ميزانية الصيانة (\$10,000)؟ غير الخانقة مقابل نقطة الاختناق'
            : 'Figure 3.1.E — Maintenance Budget ROI ($10,000): Non-Bottleneck Asset vs. Bottleneck Asset'}
        </span>

        <div className="inline-flex rounded-lg border border-slate-300 bg-[#F7F5F0] p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setTarget('non-bottleneck')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors motion-reduce:transition-none ${
              !isBottleneck
                ? 'bg-rose-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {isAr ? 'معدة غير خانقة' : 'Non-Bottleneck'}
          </button>
          <button
            type="button"
            onClick={() => setTarget('bottleneck')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors motion-reduce:transition-none ${
              isBottleneck
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {isAr ? 'معدة الاختناق' : 'Bottleneck'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* Downtime hours prevented slider */}
        <label className="mb-4 block rounded-lg border border-slate-300 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span>
              {isAr
                ? 'ساعات التوقف التي منعتها الصيانة التنبؤية (CBM) شهرياً'
                : 'Monthly Unplanned Downtime Prevented by CBM'}
            </span>
            <span className="font-mono text-amber-700 dark:text-amber-400">
              {hoursSaved} {isAr ? 'ساعة' : 'hr'}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={hoursSaved}
            onChange={(e) => setHoursSaved(Number(e.target.value))}
            className="mt-2 w-full cursor-pointer accent-amber-600"
            aria-label={isAr ? 'ساعات التوقف التي تم تفاديها' : 'Hours saved'}
          />
        </label>

        {/* Two side-by-side 3D motor cards reusing RibbedMotorUnitSvg */}
        <div className="grid gap-4 md:grid-cols-2">
          <div
            className={`rounded-xl border-2 p-4 transition-colors motion-reduce:transition-none ${
              !isBottleneck
                ? 'border-rose-600 bg-rose-50/70 dark:border-rose-500 dark:bg-rose-950/20'
                : 'border-slate-300 bg-white/70 opacity-75 dark:border-slate-700 dark:bg-slate-900/60'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                {isAr
                  ? 'محرّك الغسيل (غير خانق — فائض طاقة)'
                  : 'Washer Drive (Non-Bottleneck)'}
              </span>
              <span className="rounded bg-slate-200 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {isAr ? 'فائض 33%' : '33% Spare Cap'}
              </span>
            </div>

            <div className="my-2 flex justify-center">
              <RibbedMotorUnitSvg
                failed={!isBottleneck && false}
                label={isAr ? 'محرك الغسيل' : 'Washer Motor'}
                className="h-auto w-full max-w-[180px]"
              />
            </div>

            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {isAr
                ? 'يمتلك المحرك طاقة فائضة؛ يمكن تعويض أي توقف قصير خلال دقائق من تشغيل المخزن المؤقت دون خسارة زجاجة واحدة من المبيعات.'
                : 'Spare capacity absorbs short interruptions. Recovering 1 hour here does not produce a single extra bottle sold.'}
            </p>
            <div className="mt-2 font-mono text-sm font-extrabold text-rose-700 dark:text-rose-400">
              {isAr ? 'العائد الإضافي: $0' : 'Extra Throughput: $0'}
            </div>
          </div>

          <div
            className={`rounded-xl border-2 p-4 transition-colors motion-reduce:transition-none ${
              isBottleneck
                ? 'border-emerald-600 bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/20'
                : 'border-slate-300 bg-white/70 opacity-75 dark:border-slate-700 dark:bg-slate-900/60'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                {isAr
                  ? 'محرّك التعبئة (نقطة الاختناق الحاكمة)'
                  : 'Filler Drive (Governing Bottleneck)'}
              </span>
              <span className="rounded bg-amber-200 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:bg-amber-900/60 dark:text-amber-200">
                {isAr ? 'حرج 100%' : '100% Critical'}
              </span>
            </div>

            <div className="my-2 flex justify-center">
              <RibbedMotorUnitSvg
                failed={false}
                label={isAr ? 'محرك التعبئة' : 'Filler Motor'}
                className="h-auto w-full max-w-[180px]"
              />
            </div>

            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {isAr
                ? 'كل ساعة توقف تُفقد هنا هي ساعة مفقودة من مبيعات المصنع بأكمله ($24,000/ساعة). حماية هذه المعدة بالحساسات والقطع التأمينية تعيد رأس المال فوراً.'
                : 'Every lost hour here is an hour of total plant revenue ($24,000/hr) lost forever. Online CBM and insurance spares pay back immediately.'}
            </p>
            <div className="mt-2 font-mono text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
              {isAr
                ? `العائد: +$${(hoursSaved * THROUGHPUT_PER_HOUR).toLocaleString('en-US')}`
                : `Protected Value: +$${(hoursSaved * THROUGHPUT_PER_HOUR).toLocaleString('en-US')}`}
            </div>
          </div>
        </div>

        {/* Financial KPI strip */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-400">
              {isAr ? 'الميزانية المستثمرة' : 'Allocated Budget'}
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold text-sky-400">
              ${BUDGET.toLocaleString('en-US')}
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-400">
              {isAr ? 'مبيعات المصنع المحمية' : 'Protected Plant Sales'}
            </div>
            <div
              className={`mt-1 font-mono text-xl font-extrabold ${
                isBottleneck ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              ${gainedDollars.toLocaleString('en-US')}
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-400">
              {isAr ? 'العائد المالي التقديري (ROI)' : 'Estimated Net ROI'}
            </div>
            <div
              className={`mt-1 font-mono text-xl font-extrabold ${
                isBottleneck ? 'text-amber-400' : 'text-rose-400'
              }`}
            >
              {roiPct > 0
                ? `+${roiPct.toLocaleString('en-US')}%`
                : `${roiPct}%`}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'حساب توضيحي مبني على خط 80 زجاجة/دقيقة وهامش مساهمة $5/زجاجة ($24,000/ساعة) — يتطابق مع قاعدة SMRP المالية.'
          : 'Illustrative calculation on an 80 bpm line at $5 contribution margin/bottle ($24,000/hr) — aligned with SMRP process reliability economics.'}
      </figcaption>
    </figure>
  );
}
