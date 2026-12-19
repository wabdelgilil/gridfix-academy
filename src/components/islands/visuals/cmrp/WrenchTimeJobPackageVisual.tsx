import { useState } from 'react';

interface WrenchTimeJobPackageVisualProps {
  lang?: 'ar' | 'en';
}

export default function WrenchTimeJobPackageVisual({
  lang = 'ar',
}: WrenchTimeJobPackageVisualProps) {
  const [planned, setPlanned] = useState(true);
  const isAr = lang === 'ar';

  const segments = planned
    ? [
        {
          label: isAr ? 'عمل مباشر (Wrench Time)' : 'Direct Wrench Time',
          pct: 58,
          color: 'bg-emerald-500',
        },
        {
          label: isAr ? 'تنقل وإحماء' : 'Travel & Prep',
          pct: 18,
          color: 'bg-sky-500',
        },
        {
          label: isAr ? 'سلامة وإغلاق' : 'Safety & Closeout',
          pct: 14,
          color: 'bg-indigo-500',
        },
        {
          label: isAr ? 'تأخيرات طفيفة' : 'Minor Delays',
          pct: 10,
          color: 'bg-slate-600',
        },
      ]
    : [
        {
          label: isAr ? 'عمل مباشر (Wrench Time)' : 'Direct Wrench Time',
          pct: 30,
          color: 'bg-rose-500',
        },
        {
          label: isAr ? 'انتظار قطع غيار' : 'Waiting for Parts',
          pct: 26,
          color: 'bg-amber-500',
        },
        {
          label: isAr ? 'بحث عن أدوات وتصاريح' : 'Tools & Permits',
          pct: 24,
          color: 'bg-orange-500',
        },
        {
          label: isAr ? 'استيضاح خطوات العمل' : 'Unclear Instructions',
          pct: 20,
          color: 'bg-slate-600',
        },
      ];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${planned ? 'bg-emerald-400' : 'bg-rose-400'}`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'WRENCH TIME // مختبر تأثير حزمة العمل (Job Package)'
              : 'WRENCH TIME // JOB PACKAGE IMPACT LAB'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setPlanned(false)}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              !planned
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'بدون تخطيط (30%)' : 'Unplanned (30%)'}
          </button>
          <button
            type="button"
            onClick={() => setPlanned(true)}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              planned
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'بحزمة عمل RTS (58%)' : 'With RTS Package (58%)'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex h-7 w-full overflow-hidden rounded-lg border border-slate-700 bg-[#0a0e13]">
          {segments.map((seg) => (
            <div
              key={seg.label}
              style={{ width: `${seg.pct}%` }}
              className={`${seg.color} flex items-center justify-center text-[11px] font-bold text-white transition-all duration-300`}
            >
              {seg.pct}%
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-4 text-xs">
          {segments.map((seg) => (
            <div
              key={seg.label}
              className="rounded-lg border border-slate-800 bg-[#121922] p-3"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-sm ${seg.color}`} />
                <span className="font-semibold text-slate-200">
                  {seg.label}
                </span>
              </div>
              <div className="mt-1.5 font-mono text-base font-bold text-white">
                {seg.pct}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
