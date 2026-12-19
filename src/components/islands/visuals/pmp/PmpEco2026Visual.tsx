import { useState } from 'react';

interface PmpEco2026VisualProps {
  lang?: 'ar' | 'en';
}

type DomainKey = 'people' | 'process' | 'business';

export default function PmpEco2026Visual({
  lang = 'ar',
}: PmpEco2026VisualProps) {
  const [domain, setDomain] = useState<DomainKey>('business');
  const isAr = lang === 'ar';

  const domains: Record<
    DomainKey,
    {
      title: string;
      weight: string;
      tasks: number;
      questions: number;
      shift: string;
      focus: string;
      color: string;
    }
  > = {
    people: {
      title: isAr ? 'الأفراد (People)' : 'People Domain',
      weight: '33%',
      tasks: 8,
      questions: 59,
      shift: isAr ? 'تحديث 2026: من 42% إلى 33%' : '2026 Shift: 42% → 33%',
      focus: isAr
        ? 'قيادة الفريق، إدارة الصراع، تمكين الفرق الافتراضية، والتعاون مع أصحاب المصلحة.'
        : 'Team leadership, conflict resolution, virtual team engagement, and stakeholder collaboration.',
      color: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
    },
    process: {
      title: isAr ? 'العمليات (Process)' : 'Process Domain',
      weight: '41%',
      tasks: 10,
      questions: 74,
      shift: isAr ? 'تحديث 2026: من 50% إلى 41%' : '2026 Shift: 50% → 41%',
      focus: isAr
        ? 'إدارة النطاق والجدول والميزانية (EVM) والمخاطر والجودة والتكامل في النُهج التنبؤية والهجينة والرشيقة.'
        : 'Scope, schedule, budget (EVM), risk, quality, and integration across predictive, hybrid, and agile.',
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
    business: {
      title: isAr
        ? 'بيئة الأعمال (Business Environment)'
        : 'Business Environment',
      weight: '26%',
      tasks: 8,
      questions: 47,
      shift: isAr
        ? 'قفزة 2026 الكبرى: من 8% إلى 26%'
        : 'Major 2026 Surge: 8% → 26%',
      focus: isAr
        ? 'الحوكمة والامتثال، تحقيق المنافع، التغيير المؤسسي، الاستدامة (ESG)، وحوكمة الذكاء الاصطناعي التوليدي (GenAI).'
        : 'Governance, compliance, benefits realization, organizational change, ESG sustainability, and GenAI.',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
  };

  const current = domains[domain];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'PMI ECO JULY 2026 // 180 سؤالاً • 240 دقيقة • 26 مهمة'
            : 'PMI ECO JULY 2026 // 180 Qs • 240 MIN • 26 TASKS'}
        </span>
        <div className="flex flex-wrap gap-1 rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          {(['people', 'process', 'business'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setDomain(k)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                domain === k
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {domains[k].title} ({domains[k].weight})
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        <div className={`rounded-lg border p-4 ${current.color}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold">{current.shift}</span>
            <span className="rounded bg-slate-900/70 px-2.5 py-0.5 font-mono text-xs">
              {isAr
                ? `${current.tasks} مهام • ~${current.questions} سؤالاً`
                : `${current.tasks} Tasks • ~${current.questions} Questions`}
            </span>
          </div>
          <h4 className="mt-2 text-lg font-bold">{current.title}</h4>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
            {current.focus}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="font-mono text-base font-bold text-sky-400">
              180 Qs
            </div>
            <div className="mt-1 text-xs text-slate-400">
              {isAr ? '80 ثانية لكل سؤال' : '80 sec / question'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="font-mono text-base font-bold text-emerald-400">
              240 MIN
            </div>
            <div className="mt-1 text-xs text-slate-400">
              {isAr ? 'استراحتان × 10 دقائق' : 'Two 10-min breaks'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="font-mono text-base font-bold text-amber-400">
              40 / 60
            </div>
            <div className="mt-1 text-xs text-slate-400">
              {isAr ? 'تنبؤي / رشيق وهجين' : 'Predictive / Agile-Hybrid'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
