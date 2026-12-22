import { useState } from 'react';

interface PmpScheduleReserveVisualProps {
  lang?: 'ar' | 'en';
}

export default function PmpScheduleReserveVisual({
  lang = 'ar',
}: PmpScheduleReserveVisualProps) {
  const [technique, setTechnique] = useState<'crashing' | 'fast_tracking'>(
    'crashing'
  );
  const [activityCost, setActivityCost] = useState(500);
  const [contingency, setContingency] = useState(75);
  const [management, setManagement] = useState(50);
  const isAr = lang === 'ar';

  const costBaseline = activityCost + contingency;
  const totalBudget = costBaseline + management;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'SCHEDULE & COST RESERVES // ضغط الجدول وميزانية المشروع'
            : 'SCHEDULE & COST RESERVES // COMPRESSION & BUDGET LAYERS'}
        </span>
        <div className="flex gap-1 rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTechnique('crashing')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              technique === 'crashing'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'التكثيف (Crashing)' : 'Crashing'}
          </button>
          <button
            type="button"
            onClick={() => setTechnique('fast_tracking')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              technique === 'fast_tracking'
                ? 'bg-amber-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'التوازي (Fast Tracking)' : 'Fast Tracking'}
          </button>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 text-sm text-slate-200">
          {technique === 'crashing' ? (
            <>
              <strong className="text-sky-300">
                {isAr ? 'التكثيف (Crashing): ' : 'Crashing: '}
              </strong>
              {isAr
                ? 'إضافة موارد للأنشطة الحرجة ذات أقل تكلفة إضافية لكل يوم توفير — يسرّع الجدول لكنه يرفع التكلفة.'
                : 'Adds resources to critical path tasks with lowest crash cost per day — compresses time at higher cost.'}
            </>
          ) : (
            <>
              <strong className="text-amber-300">
                {isAr
                  ? 'التنفيذ المتوازي (Fast Tracking): '
                  : 'Fast Tracking: '}
              </strong>
              {isAr
                ? 'تنفيذ أنشطة كانت متتابعة بالتوازي — لا يضيف تكلفة مبدئية لكنه يرفع خطر إعادة العمل (Rework Risk).'
                : 'Overlaps sequential critical activities — zero upfront cost but increases rework risk.'}
            </>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <div className="flex justify-between text-xs text-slate-300">
              <span>{isAr ? 'تقدير الأنشطة' : 'Activity Estimates'}</span>
              <span dir="ltr" className="font-mono text-sky-400">
                ${activityCost}k
              </span>
            </div>
            <input
              type="range"
              min={200}
              max={900}
              step={50}
              value={activityCost}
              onChange={(e) => setActivityCost(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-500"
            />
          </label>

          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <div className="flex justify-between text-xs text-slate-300">
              <span>{isAr ? 'احتياطي الطوارئ (PM)' : 'Contingency (PM)'}</span>
              <span dir="ltr" className="font-mono text-emerald-400">
                ${contingency}k
              </span>
            </div>
            <input
              type="range"
              min={25}
              max={200}
              step={25}
              value={contingency}
              onChange={(e) => setContingency(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-500"
            />
          </label>

          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <div className="flex justify-between text-xs text-slate-300">
              <span>
                {isAr ? 'احتياطي الإدارة (Sponsor)' : 'Management (Sponsor)'}
              </span>
              <span dir="ltr" className="font-mono text-amber-400">
                ${management}k
              </span>
            </div>
            <input
              type="range"
              min={25}
              max={200}
              step={25}
              value={management}
              onChange={(e) => setManagement(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-500"
            />
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center">
            <div className="text-xs text-slate-300">
              {isAr
                ? 'خط أساس التكلفة (Cost Baseline)'
                : 'Cost Baseline (Activities + Contingency)'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-lg font-bold text-emerald-300"
            >
              ${costBaseline}k
            </div>
          </div>
          <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3 text-center">
            <div className="text-xs text-slate-300">
              {isAr
                ? 'ميزانية المشروع الكلية (Project Budget)'
                : 'Total Project Budget (+ Management Reserve)'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-lg font-bold text-sky-300"
            >
              ${totalBudget}k
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
