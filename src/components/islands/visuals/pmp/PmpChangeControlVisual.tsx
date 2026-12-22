import { useState } from 'react';

interface PmpChangeControlVisualProps {
  lang?: 'ar' | 'en';
}

export default function PmpChangeControlVisual({
  lang = 'ar',
}: PmpChangeControlVisualProps) {
  const [step, setStep] = useState(0);
  const isAr = lang === 'ar';

  const steps = isAr
    ? [
        {
          title: '1. استلام وتوثيق الطلب (Log Change Request)',
          desc: 'توثيق طلب التغيير في سجل التغييرات (Change Log) مهما بدا بسيطاً لمنع زحف النطاق.',
        },
        {
          title: '2. تحليل الأثر المتكامل (Assess Impact)',
          desc: 'تقييم الأثر على النطاق والجدول والتكلفة والجودة والمخاطر والموارد بالتعاون مع الفريق.',
        },
        {
          title: '3. قرار لجنة التغيير (CCB / PO Decision)',
          desc: 'رفع التحليل للجنة التحكم بالتغيير (أو مالك المنتج في Agile) للموافقة أو الرفض أو التأجيل.',
        },
        {
          title: '4. تحديث الخطوط الأساسية (Update Baselines)',
          desc: 'تحديث خط أساس النطاق/الجدول/التكلفة والوثائق المعتمدة بعد صدور الموافقة فقط.',
        },
        {
          title: '5. الإبلاغ والتنفيذ (Communicate & Implement)',
          desc: 'إبلاغ أصحاب المصلحة المعنيين بالقرار وتوجيه الفريق لتنفيذ التغيير المعتمد.',
        },
      ]
    : [
        {
          title: '1. Log Change Request',
          desc: 'Record every requested change in the Change Log to prevent informal scope creep.',
        },
        {
          title: '2. Assess Integrated Impact',
          desc: 'Evaluate impact on scope, schedule, cost, quality, risk, and resources with the team.',
        },
        {
          title: '3. CCB / Sponsor Decision',
          desc: 'Present impact options to the Change Control Board (or PO in Agile) for approval or rejection.',
        },
        {
          title: '4. Update Baselines & Plans',
          desc: 'Revise approved baselines and project documents only after formal authorization.',
        },
        {
          title: '5. Communicate & Execute',
          desc: 'Inform affected stakeholders of the decision and direct the team to implement the change.',
        },
      ];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'INTEGRATED CHANGE CONTROL // مسار التحكم بالتغيير (CCB)'
            : 'INTEGRATED CHANGE CONTROL // 5-STEP CCB WORKFLOW'}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-1.5">
          {steps.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                step === i
                  ? 'border-sky-500 bg-sky-600 text-white'
                  : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
              }`}
            >
              {s.title.split('(')[0].trim()}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-4">
          <div className="text-sm font-bold text-sky-300">
            {steps[step].title}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
            {steps[step].desc}
          </p>
        </div>
      </div>
    </div>
  );
}
