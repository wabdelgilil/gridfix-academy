import { useState } from 'react';

interface PmpScrumKanbanFlowVisualProps {
  lang?: 'ar' | 'en';
}

export default function PmpScrumKanbanFlowVisual({
  lang = 'ar',
}: PmpScrumKanbanFlowVisualProps) {
  const [wipLimit, setWipLimit] = useState(4);
  const [throughput, setThroughput] = useState(2);
  const isAr = lang === 'ar';

  const leadTimeDays = (wipLimit / throughput).toFixed(1);
  const flowHealth =
    wipLimit <= 4
      ? isAr
        ? 'تدفق رشيق مثالي — زمن دورة قصير وكشف سريع للاختناقات.'
        : 'Optimal agile flow — short cycle time and fast bottleneck detection.'
      : wipLimit <= 7
        ? isAr
          ? 'حمل متوسط — راقب تعدد المهام (Context Switching) في عمود الاختبار.'
          : 'Moderate load — watch for context switching in QA/review.'
        : isAr
          ? 'تكدس WIP مرتفع — يرفع زمن التسليم ويؤخر قيمة العميل.'
          : 'Excessive WIP — inflates Lead Time and delays customer value.';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'AGILE & KANBAN FLOW // قانون ليتل (Little’s Law) وضبط WIP'
            : 'AGILE & KANBAN FLOW // LITTLE’S LAW & WIP LIMIT SIMULATOR'}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>
                {isAr ? 'العمل قيد التنفيذ (WIP)' : 'Work in Progress (WIP)'}
              </span>
              <span dir="ltr" className="font-mono text-sky-400">
                {wipLimit} {isAr ? 'بطاقات' : 'items'}
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={12}
              step={1}
              value={wipLimit}
              onChange={(e) => setWipLimit(Number(e.target.value))}
              className="mt-2 w-full accent-sky-500"
            />
          </label>

          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <span>
                {isAr ? 'معدل الإنجاز اليومي (Throughput)' : 'Daily Throughput'}
              </span>
              <span dir="ltr" className="font-mono text-emerald-400">
                {throughput} {isAr ? 'يومياً' : '/day'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={throughput}
              onChange={(e) => setThroughput(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-500"
            />
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
            <div className="text-xs text-slate-400">
              {isAr ? 'قانون ليتل' : 'Little’s Law'}
            </div>
            <div dir="ltr" className="mt-1 font-mono text-xs text-slate-200">
              Lead Time = WIP ÷ Throughput
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
            <div className="text-xs text-slate-400">
              {isAr ? 'متوسط زمن التسليم' : 'Average Lead Time'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-lg font-bold text-teal-400"
            >
              {leadTimeDays} {isAr ? 'أيام' : 'days'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
            <div className="text-xs text-slate-400">
              {isAr ? 'التدفق' : 'Flow State'}
            </div>
            <div className="mt-1 text-xs font-bold text-amber-300">
              {wipLimit <= 4
                ? isAr
                  ? 'رشيق مستقر'
                  : 'Smooth Flow'
                : wipLimit <= 7
                  ? isAr
                    ? 'متوسط'
                    : 'Moderate'
                  : isAr
                    ? 'اختناق متوقع'
                    : 'Congested'}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-slate-200">
          <strong className="text-emerald-300">
            {isAr ? 'التشخيص: ' : 'Flow Diagnosis: '}
          </strong>
          {flowHealth}
        </div>
      </div>
    </div>
  );
}
