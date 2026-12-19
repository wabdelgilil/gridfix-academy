import { useState } from 'react';

interface PmpDeliveryApproachVisualProps {
  lang?: 'ar' | 'en';
}

type ApproachKey = 'predictive' | 'hybrid' | 'agile';

export default function PmpDeliveryApproachVisual({
  lang = 'ar',
}: PmpDeliveryApproachVisualProps) {
  const [selected, setSelected] = useState<ApproachKey>('hybrid');
  const isAr = lang === 'ar';

  const approaches: Record<
    ApproachKey,
    {
      title: string;
      uncertainty: string;
      changeRate: string;
      governance: string;
      example: string;
      badge: string;
    }
  > = {
    predictive: {
      title: isAr ? 'النهج التنبؤي (Predictive)' : 'Predictive Approach',
      uncertainty: isAr
        ? 'منخفضة — المتطلبات مستقرة'
        : 'Low — Stable Requirements',
      changeRate: isAr
        ? 'تغييرات محدودة عبر CCB وخط الأساس'
        : 'Controlled via CCB & Baselines',
      governance: isAr
        ? 'بوابات مراحل (Phase Gates) وتسليم نهائي'
        : 'Phase Gates & Single Final Handover',
      example: isAr
        ? 'بناء محطة كهرباء فرعية أو مستشفى وفق مواصفات هندسية ثابتة.'
        : 'Constructing a substation or hospital with fixed engineering specs.',
      badge: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
    },
    hybrid: {
      title: isAr ? 'النهج الهجين (Hybrid)' : 'Hybrid Approach',
      uncertainty: isAr
        ? 'متوسطة — بنية ثابتة + مكونات متطورة'
        : 'Moderate — Fixed Core + Evolving Modules',
      changeRate: isAr
        ? 'بوابات رسمية للمشتريات + سبرنتات للتطوير'
        : 'Phase Gates for Procurement + Sprints for Build',
      governance: isAr
        ? 'دمج حوكمة العقود مع تسليم تكراري للمستخدمين'
        : 'Contract Governance + Iterative User Feedback',
      example: isAr
        ? 'تركيب أجهزة مستشفى بعقد ثابت مع تطوير برمجيات المتابعة بـ Scrum.'
        : 'Fixed-spec hardware rollout paired with Scrum software sprints.',
      badge: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
    agile: {
      title: isAr ? 'النهج الرشيق (Agile)' : 'Agile Approach',
      uncertainty: isAr
        ? 'مرتفعة — اكتشاف مستمر للقيمة'
        : 'High — Continuous Value Discovery',
      changeRate: isAr
        ? 'ترحيب بالتغيير عبر Backlog ذي أولوية'
        : 'Change Welcomed via Prioritized Backlog',
      governance: isAr
        ? 'تعريف الإنجاز (DoD) ومراجعة السبرنت'
        : 'Definition of Done (DoD) & Sprint Reviews',
      example: isAr
        ? 'منصة رقمية أو منتج برمجي تتطور متطلباته مع ملاحظات العملاء.'
        : 'Digital product whose scope evolves through rapid user feedback.',
      badge: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
  };

  const current = approaches[selected];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'PMBOK 8 // مصفوفة اختيار نهج التسليم'
            : 'PMBOK 8 // DELIVERY APPROACH MATRIX'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          {(['predictive', 'hybrid', 'agile'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSelected(k)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                selected === k
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {approaches[k].title}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        <div className={`rounded-lg border p-4 ${current.badge}`}>
          <h4 className="text-lg font-bold">{current.title}</h4>
          <p className="mt-1.5 text-sm text-slate-200">{current.example}</p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="text-xs font-bold text-sky-400">
              {isAr ? 'مستوى الغموض' : 'Uncertainty'}
            </div>
            <div className="mt-1 text-xs text-slate-300">
              {current.uncertainty}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="text-xs font-bold text-amber-400">
              {isAr ? 'إدارة التغيير' : 'Change Handling'}
            </div>
            <div className="mt-1 text-xs text-slate-300">
              {current.changeRate}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="text-xs font-bold text-emerald-400">
              {isAr ? 'آلية الحوكمة' : 'Governance'}
            </div>
            <div className="mt-1 text-xs text-slate-300">
              {current.governance}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
