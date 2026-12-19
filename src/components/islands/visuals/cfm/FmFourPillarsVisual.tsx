import { useState } from 'react';

interface FmFourPillarsVisualProps {
  lang?: 'ar' | 'en';
}

type PillarKey = 'place' | 'people' | 'process' | 'technology';

export default function FmFourPillarsVisual({
  lang = 'ar',
}: FmFourPillarsVisualProps) {
  const [active, setActive] = useState<PillarKey>('place');
  const isAr = lang === 'ar';

  const pillars: Record<
    PillarKey,
    {
      label: string;
      code: string;
      summary: string;
      kpi: string;
      accent: string;
    }
  > = {
    place: {
      label: isAr ? 'المكان (Place)' : 'Place',
      code: 'PILLAR 01',
      summary: isAr
        ? 'المبنى والأرض والبنية التحتية والأنظمة الميكانيكية والكهربائية.'
        : 'The building, land, infrastructure, and MEP systems.',
      kpi: isAr ? 'الموثوقية وإتاحة الأنظمة 99%+' : '99%+ Asset Availability',
      accent: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
    },
    people: {
      label: isAr ? 'الناس (People)' : 'People',
      code: 'PILLAR 02',
      summary: isAr
        ? 'الموظفون والزوار والشاغلون — راحتهم وسلامتهم وإنتاجيتهم.'
        : 'Employees, visitors, and occupants — comfort, safety, productivity.',
      kpi: isAr ? 'رضا الشاغلين وجودة البيئة' : 'Occupant Satisfaction & EHS',
      accent: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
    process: {
      label: isAr ? 'الأعمال (Process)' : 'Process',
      code: 'PILLAR 03',
      summary: isAr
        ? 'دعم النشاط الأساسي للمنظمة (إنتاج، مستشفى، مطار، مكاتب).'
        : 'Supporting the core business (manufacturing, healthcare, airports).',
      kpi: isAr
        ? 'كفاءة التكلفة واستمرارية العمل'
        : 'Cost Efficiency & Continuity',
      accent: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
    technology: {
      label: isAr ? 'التقنية (Technology)' : 'Technology',
      code: 'PILLAR 04',
      summary: isAr
        ? 'أنظمة CMMS وBMS والبيانات الذكية التي ترفع أداء الركائز الثلاث.'
        : 'CMMS, BMS, and smart analytics elevating the other three pillars.',
      kpi: isAr ? 'قرارات مبنية على البيانات' : 'Data-Driven Performance',
      accent: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
    },
  };

  const current = pillars[active];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'ISO 41001 & IFMA // ركائز إدارة المنشآت الأربعة'
            : 'ISO 41001 & IFMA // FOUR PILLARS OF FM'}
        </span>
        <div className="flex flex-wrap gap-1 rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          {(['place', 'people', 'process', 'technology'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setActive(k)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                active === k
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {pillars[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        <div className={`rounded-lg border p-4 ${current.accent}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold tracking-wider opacity-80">
              {current.code}
            </span>
            <span className="rounded bg-slate-900/60 px-2.5 py-0.5 font-mono text-xs">
              {current.kpi}
            </span>
          </div>
          <h4 className="mt-2 text-lg font-bold">{current.label}</h4>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
            {current.summary}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              k: isAr ? 'الموثوقية' : 'Reliability',
              v: isAr ? 'استقرار الأنظمة' : 'System Uptime',
            },
            {
              k: isAr ? 'الرضا' : 'Satisfaction',
              v: isAr ? 'إنتاجية الشاغلين' : 'Productivity',
            },
            {
              k: isAr ? 'التكلفة' : 'Cost',
              v: isAr ? 'إنفاق كفء' : 'Cost Efficiency',
            },
            {
              k: isAr ? 'المخاطر' : 'Risk',
              v: isAr ? 'جاهزية وامتثال' : 'Compliance',
            },
          ].map((item) => (
            <div
              key={item.k}
              className="rounded-lg border border-slate-800 bg-[#111720] p-3 text-center"
            >
              <div className="text-xs font-bold text-sky-400">{item.k}</div>
              <div className="mt-1 text-xs text-slate-300">{item.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
