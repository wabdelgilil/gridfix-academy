import { useState } from 'react';

interface Pillar5KpiDashboardVisualProps {
  lang?: 'ar' | 'en';
}

export default function Pillar5KpiDashboardVisual({
  lang = 'ar',
}: Pillar5KpiDashboardVisualProps) {
  const [plant, setPlant] = useState<'reactive' | 'elite'>('elite');
  const isAr = lang === 'ar';
  const isElite = plant === 'elite';

  const kpis = [
    {
      label: isAr ? 'زمن المفتاح (Wrench Time)' : 'Wrench Time',
      value: isElite ? '55% – 65%' : '25% – 35%',
      target: isAr ? 'المستهدف: 55%–65%' : 'Target: 55%–65%',
    },
    {
      label: isAr ? 'الالتزام الوقائي (PM Compliance)' : 'PM Compliance (±10%)',
      value: isElite ? '95% – 99%' : '72%',
      target: isAr ? 'نافذة ±10% (يوم 27–33)' : '±10% Window (Day 27–33)',
    },
    {
      label: isAr ? 'الالتزام بالجدول (Schedule)' : 'Schedule Compliance',
      value: isElite ? '80% – 85%+' : '54%',
      target: isAr ? 'المستهدف: 80%–85%+' : 'Target: 80%–85%+',
    },
    {
      label: isAr ? 'العمل الإضافي (Overtime)' : 'Overtime Ratio',
      value: isElite ? '5% – 10%' : '24% (خطر)',
      target: isAr ? 'تجاوز 20% = سيادة طوارئ' : '>20% = Emergency Chaos',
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
            className={`inline-block h-2.5 w-2.5 rounded-full ${isElite ? 'bg-emerald-400' : 'bg-rose-400'}`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'PILLAR 5 KPIs // لوحة حدود النخبة الأربعة'
              : 'PILLAR 5 KPIs // ELITE BENCHMARK BOARD'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setPlant('reactive')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              !isElite
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'مصنع تفاعلي (فوضى)' : 'Reactive Plant'}
          </button>
          <button
            type="button"
            onClick={() => setPlant('elite')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              isElite
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'مصنع النخبة (World-Class)' : 'World-Class Plant'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div
            key={k.label}
            className={`rounded-lg border p-4 ${
              isElite
                ? 'border-emerald-500/35 bg-emerald-500/10'
                : 'border-rose-500/35 bg-rose-500/10'
            }`}
          >
            <div className="text-xs font-semibold text-slate-300">
              {k.label}
            </div>
            <div
              className={`mt-2 font-mono text-2xl font-black ${isElite ? 'text-emerald-400' : 'text-rose-400'}`}
            >
              {k.value}
            </div>
            <div className="mt-1.5 text-[11px] text-slate-400">{k.target}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
