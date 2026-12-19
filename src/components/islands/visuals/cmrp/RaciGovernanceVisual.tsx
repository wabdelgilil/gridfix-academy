import { useState } from 'react';

interface RaciGovernanceVisualProps {
  lang?: 'ar' | 'en';
}

export default function RaciGovernanceVisual({
  lang = 'ar',
}: RaciGovernanceVisualProps) {
  const [structure, setStructure] = useState<
    'centralized' | 'decentralized' | 'hybrid'
  >('hybrid');
  const isAr = lang === 'ar';

  const info = {
    centralized: {
      title: isAr ? 'الهيكل المركزي (Centralized)' : 'Centralized Structure',
      pro: isAr
        ? 'توحيد المهارات والاستخدام الأمثل للعدد'
        : 'Unified skills & optimal tool sharing',
      con: isAr
        ? 'بطء الاستجابة للمواقع البعيدة'
        : 'Slower response to remote plant areas',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
    decentralized: {
      title: isAr
        ? 'الهيكل اللامركزي (Area Teams)'
        : 'Decentralized Area Teams',
      pro: isAr
        ? 'استجابة سريعة ومعرفة دقيقة بالمعدة'
        : 'Fast response & deep local asset familiarity',
      con: isAr
        ? 'تكرار الأدوات وصعوبة توحيد المعايير'
        : 'Duplicated tools & inconsistent standards',
      color: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
    },
    hybrid: {
      title: isAr
        ? 'النموذج الهجين (Hybrid — الأفضل)'
        : 'Hybrid Structure (Best Practice)',
      pro: isAr
        ? 'فرق مناطق سريعة + تخطيط وموثوقية مركزية'
        : 'Fast area teams + centralized planning & reliability',
      con: isAr
        ? 'يتطلب مصفوفة RACI واضحة (مساءل واحد A)'
        : 'Requires clear RACI matrix (single Accountable A)',
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
  }[structure];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'GOVERNANCE // الهياكل التنظيمية ومعدل الإشراف (6–8 فنيين)'
            : 'GOVERNANCE // ORG STRUCTURE & SPAN OF CONTROL'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          {(['centralized', 'decentralized', 'hybrid'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setStructure(k)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                structure === k
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {k === 'centralized'
                ? isAr
                  ? 'مركزي'
                  : 'Centralized'
                : k === 'decentralized'
                  ? isAr
                    ? 'لامركزي'
                    : 'Decentralized'
                  : isAr
                    ? 'هجين'
                    : 'Hybrid'}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className={`rounded-lg border p-4 ${info.color}`}>
          <div className="text-base font-bold text-white">{info.title}</div>
          <div className="mt-2 text-sm text-slate-200">✅ {info.pro}</div>
          <div className="mt-1 text-sm text-slate-300">⚠️ {info.con}</div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-3">
            <div className="text-slate-400">
              {isAr ? 'قاعدة المساءل الواحد (RACI)' : 'Single Accountable Rule'}
            </div>
            <div className="mt-1 font-bold text-sky-400">
              {isAr
                ? 'حرف A واحد فقط في كل سطر'
                : 'Exactly one (A) per decision row'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-3">
            <div className="text-slate-400">
              {isAr
                ? 'معدل الإشراف الصحي (Span of Control)'
                : 'Healthy Span of Control'}
            </div>
            <div className="mt-1 font-mono font-bold text-emerald-400">
              {isAr
                ? '6 إلى 8 فنيين للمشرف (حد أقصى 10)'
                : '6–8 techs / supervisor (max 10)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
