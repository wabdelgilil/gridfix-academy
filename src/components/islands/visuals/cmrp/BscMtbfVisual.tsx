import { useState } from 'react';

interface BscMtbfVisualProps {
  lang?: 'ar' | 'en';
}

export default function BscMtbfVisual({ lang = 'ar' }: BscMtbfVisualProps) {
  const [scenario, setScenario] = useState<'pencil' | 'rcm'>('rcm');
  const isAr = lang === 'ar';
  const isRcm = scenario === 'rcm';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'RELIABILITY KPIs // مختبر MTBF و MTTR وفخ التأشير الشكلي'
            : 'RELIABILITY KPIs // MTBF, MTTR & PENCIL WHIPPING LAB'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setScenario('pencil')}
            className={`rounded-md px-3 py-1.5 transition-colors ${!isRcm ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr ? 'تأشير شكلي (Pencil Whipping)' : 'Pencil Whipping Trap'}
          </button>
          <button
            type="button"
            onClick={() => setScenario('rcm')}
            className={`rounded-md px-3 py-1.5 transition-colors ${isRcm ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr
              ? 'مثال 1000 ساعة (98.0% إتاحة)'
              : '1000-Hr Unit (98.0% Avail)'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 grid gap-3 sm:grid-cols-4 text-sm">
        <div className="rounded-lg border border-slate-800 bg-[#121922] p-3.5">
          <div className="text-xs text-slate-400">
            {isAr ? 'الالتزام الوقائي (Leading)' : 'PM Compliance (Leading)'}
          </div>
          <div className="mt-1 font-mono text-xl font-black text-sky-400">
            98%
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#121922] p-3.5">
          <div className="text-xs text-slate-400">MTBF</div>
          <div
            className={`mt-1 font-mono text-xl font-black ${isRcm ? 'text-emerald-400' : 'text-rose-400'}`}
          >
            {isRcm ? '245 hrs' : '62 hrs ❌'}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#121922] p-3.5">
          <div className="text-xs text-slate-400">MTTR</div>
          <div
            className={`mt-1 font-mono text-xl font-black ${isRcm ? 'text-emerald-400' : 'text-rose-400'}`}
          >
            {isRcm ? '5.0 hrs' : '14.5 hrs ❌'}
          </div>
        </div>
        <div
          className={`rounded-lg border p-3.5 ${isRcm ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-rose-500/40 bg-rose-500/10'}`}
        >
          <div className="text-xs text-slate-300">
            {isAr ? 'الإتاحة التشغيلية' : 'Operational Avail'}
          </div>
          <div
            className={`mt-1 font-mono text-xl font-black ${isRcm ? 'text-emerald-400' : 'text-rose-400'}`}
          >
            {isRcm ? '98.0%' : '81.0% (فشل)'}
          </div>
        </div>
      </div>
    </div>
  );
}
