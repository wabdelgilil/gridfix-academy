import { useState } from 'react';

interface LccErvIcebergVisualProps {
  lang?: 'ar' | 'en';
}

export default function LccErvIcebergVisual({
  lang = 'ar',
}: LccErvIcebergVisualProps) {
  const [choice, setChoice] = useState<'A' | 'B'>('B');
  const isAr = lang === 'ar';
  const isB = choice === 'B';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'LCC & ERV // مختبر فخ السعر الأرخص (10 سنوات)'
            : 'LCC & ERV // CHEAPER-PRICE TRAP LAB (10 YRS)'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setChoice('A')}
            className={`rounded-md px-3 py-1.5 transition-colors ${!isB ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr
              ? 'المورد (أ): الأرخص شراءً ($500K)'
              : 'Supplier A: Cheaper CapEx ($500K)'}
          </button>
          <button
            type="button"
            onClick={() => setChoice('B')}
            className={`rounded-md px-3 py-1.5 transition-colors ${isB ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr
              ? 'المورد (ب): الأقل LCC ($800K)'
              : 'Supplier B: Lower LCC ($800K)'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 grid gap-4 sm:grid-cols-3 text-sm">
        <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
          <div className="text-xs text-slate-400">
            {isAr ? 'سعر الشراء (CapEx)' : 'Purchase Price (CapEx)'}
          </div>
          <div className="mt-1 font-mono text-2xl font-black text-sky-400">
            {isB ? '$800,000' : '$500,000'}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
          <div className="text-xs text-slate-400">
            {isAr ? 'صيانة 10 سنوات (OpEx)' : '10-Yr Maintenance (OpEx)'}
          </div>
          <div
            className={`mt-1 font-mono text-2xl font-black ${isB ? 'text-emerald-400' : 'text-rose-400'}`}
          >
            {isB ? '$300,000' : '$1,200,000'}
          </div>
        </div>
        <div
          className={`rounded-lg border p-4 ${isB ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-rose-500/40 bg-rose-500/10'}`}
        >
          <div className="text-xs text-slate-300">
            {isAr
              ? 'إجمالي تكلفة دورة الحياة (LCC)'
              : 'Total Life Cycle Cost (LCC)'}
          </div>
          <div
            className={`mt-1 font-mono text-2xl font-black ${isB ? 'text-emerald-400' : 'text-rose-400'}`}
          >
            {isB ? '$1,100,000 (وفر $600K!)' : '$1,700,000'}
          </div>
        </div>
      </div>
    </div>
  );
}
