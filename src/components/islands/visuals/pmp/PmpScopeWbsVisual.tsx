import { useState } from 'react';

interface PmpScopeWbsVisualProps {
  lang?: 'ar' | 'en';
}

type ScopeStage = 'collect' | 'define' | 'wbs' | 'validate';

export default function PmpScopeWbsVisual({
  lang = 'ar',
}: PmpScopeWbsVisualProps) {
  const [stage, setStage] = useState<ScopeStage>('wbs');
  const isAr = lang === 'ar';

  const stages: Record<
    ScopeStage,
    {
      title: string;
      artifact: string;
      rule: string;
      detail: string;
    }
  > = {
    collect: {
      title: isAr
        ? '1. جمع المتطلبات (Collect Requirements)'
        : '1. Collect Requirements',
      artifact: isAr
        ? 'مصفوفة تتبع المتطلبات (RTM)'
        : 'Requirements Traceability Matrix (RTM)',
      rule: isAr
        ? 'ربط كل متطلب بهدف العمل'
        : 'Link every requirement to business value',
      detail: isAr
        ? 'نستخدم المقابلات وورش العمل والنماذج الأولية (Prototypes) لاكتشاف احتياجات أصحاب المصلحة وتوثيقها في RTM.'
        : 'Use interviews, workshops, and prototypes to capture stakeholder needs and trace them in the RTM.',
    },
    define: {
      title: isAr ? '2. تحديد النطاق (Define Scope)' : '2. Define Scope',
      artifact: isAr
        ? 'بيان نطاق المشروع (Scope Statement)'
        : 'Project Scope Statement',
      rule: isAr
        ? 'ما هو داخل النطاق وما هو مستبعد صراحةً'
        : 'Explicitly state In-Scope & Exclusions',
      detail: isAr
        ? 'توضيح الاستبعادات (Exclusions) ومعايير القبول في بيان النطاق هو أقوى خط دفاع ضد زحف النطاق (Scope Creep).'
        : 'Documenting explicit exclusions and acceptance criteria is the strongest defense against scope creep.',
    },
    wbs: {
      title: isAr ? '3. تفكيك العمل (Create WBS)' : '3. Create WBS',
      artifact: isAr
        ? 'هيكل تجزئة العمل + قاموس WBS'
        : 'WBS + WBS Dictionary (Scope Baseline)',
      rule: isAr
        ? 'قاعدة 100% — المجموع يساوي كامل النطاق فقط'
        : '100% Rule — Sum equals 100% of scope',
      detail: isAr
        ? 'تفكيك موجّه بالمخرجات (Deliverable-oriented) حتى مستوى حزمة العمل (Work Package) التي تُقدَّر تكلفتها ومدتها بدقة.'
        : 'Deliverable-oriented decomposition down to Work Packages for reliable cost and schedule estimation.',
    },
    validate: {
      title: isAr
        ? '4. التحقق مقابل الضبط (Validate vs. Control)'
        : '4. Validate vs. Control Scope',
      artifact: isAr
        ? 'المخرجات المقبولة (Accepted Deliverables)'
        : 'Accepted Deliverables',
      rule: isAr
        ? 'Control Quality يسبق Validate Scope'
        : 'Control Quality precedes Validate Scope',
      detail: isAr
        ? 'فريق الجودة يتحقق من المطابقة الفنية (Verified) أولاً، ثم يعتمد العميل/الراعي الاستلام الرسمي (Validate Scope).'
        : 'Control Quality verifies technical correctness first; Validate Scope secures formal customer acceptance.',
    },
  };

  const active = stages[stage];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'SCOPE & WBS BASELINE // خط أساس النطاق وقاعدة 100%'
            : 'SCOPE & WBS BASELINE // 100% RULE & ACCEPTANCE FLOW'}
        </span>
        <div className="flex flex-wrap gap-1 rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          {(['collect', 'define', 'wbs', 'validate'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setStage(k)}
              className={`rounded-md px-2.5 py-1.5 transition-colors ${
                stage === k
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {stages[k].title.split('(')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-bold text-emerald-300">
            {active.title}
          </h4>
          <span className="rounded bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-300">
            {active.artifact}
          </span>
        </div>
        <p className="text-xs font-semibold text-sky-300">{active.rule}</p>
        <p className="text-sm leading-relaxed text-slate-200">
          {active.detail}
        </p>
      </div>
    </div>
  );
}
