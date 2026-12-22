import { useState } from 'react';

interface PmpBenefitsComplianceVisualProps {
  lang?: 'ar' | 'en';
}

type PillarKey = 'benefits' | 'compliance' | 'change' | 'pmo';

export default function PmpBenefitsComplianceVisual({
  lang = 'ar',
}: PmpBenefitsComplianceVisualProps) {
  const [pillar, setPillar] = useState<PillarKey>('benefits');
  const isAr = lang === 'ar';

  const pillars: Record<
    PillarKey,
    {
      title: string;
      metric: string;
      owner: string;
      summary: string;
      checklist: string[];
    }
  > = {
    benefits: {
      title: isAr
        ? 'تحقيق المنافع (Benefits Realization)'
        : 'Benefits Realization',
      metric: isAr
        ? 'NPV • IRR • ROI • تبنّي فعلي'
        : 'NPV • IRR • ROI • Realized Adoption',
      owner: isAr
        ? 'مالك المنافع (Benefits Owner) + الراعي'
        : 'Benefits Owner + Sponsor',
      summary: isAr
        ? 'في PMBOK 8 لا يكفي تسليم المخرج في الوقت والميزانية؛ يُقاس النجاح بمدى تحقق الأثر المالي والاستراتيجي بعد الإطلاق.'
        : 'In PMBOK 8, on-time/on-budget outputs are insufficient; success requires sustained post-launch value.',
      checklist: isAr
        ? [
            'ربط مخرجات المشروع بمؤشرات قيمة قابلة للقياس',
            'تسليم سجل المنافع للمالك التشغيلي عند الإغلاق',
            'متابعة فجوات التبنّي خلال 30–90 يوماً بعد الإطلاق',
          ]
        : [
            'Tie deliverables to measurable KPIs in the Benefits Register',
            'Hand over benefits tracking cleanly at project closure',
            'Measure adoption 30–90 days post-go-live',
          ],
    },
    compliance: {
      title: isAr
        ? 'الحوكمة والامتثال (Compliance Gate)'
        : 'Governance & Compliance',
      metric: isAr
        ? 'تدقيق قانوني • خصوصية البيانات • سلامة'
        : 'Regulatory Audit • Data Privacy • Safety',
      owner: isAr
        ? 'مدير المشروع + لجنة الحوكمة/القانونية'
        : 'PM + Governance / Legal Board',
      summary: isAr
        ? 'متطلبات الامتثال التنظيمي غير قابلة للتأجيل لما بعد الإطلاق؛ أي تغير تشريعي يفرض تحديث خط الأساس فوراً عبر CCB.'
        : 'Regulatory compliance cannot be deferred post-launch; new rules trigger immediate change control.',
      checklist: isAr
        ? [
            'إدراج فئات الامتثال مبكراً في سجل المخاطر',
            'تقييم أثر القوانين الجديدة على النطاق والجدول فوراً',
            'توثيق أدلة التدقيق قبل بوابات الموافقة (Stage Gates)',
          ]
        : [
            'Embed compliance categories early in the Risk Register',
            'Assess new regulatory mandates via immediate Change Control',
            'Capture audit evidence prior to Stage-Gate sign-off',
          ],
    },
    change: {
      title: isAr
        ? 'إدارة التغيير المؤسسي (ADKAR)'
        : 'Organizational Change (ADKAR)',
      metric: isAr
        ? 'الوعي • الرغبة • المعرفة • القدرة • التعزيز'
        : 'Awareness • Desire • Knowledge • Ability • Reinforcement',
      owner: isAr
        ? 'قائد التغيير + مدير المشروع'
        : 'Change Lead + Project Manager',
      summary: isAr
        ? 'مقاومة التغيير سبب رئيسي لفشل المنافع؛ يوازن نموذج ADKAR بين جاهزية الأفراد وقدرة المؤسسة على التشغيل الجديد.'
        : 'User resistance blocks value; ADKAR bridges individual readiness and operational sustainment.',
      checklist: isAr
        ? [
            'إشراك المعنيين المقاومين مبكراً في تجارب القبول',
            'توفير تدريب تطبيقي وأدلة تشغيل قبل التحول',
            'تعزيز السلوك الجديد بمكافآت ودعم فني بعد الإطلاق',
          ]
        : [
            'Engage resistant stakeholders early in acceptance pilots',
            'Deliver hands-on training and playbooks before cutover',
            'Reinforce new workflows with post-launch hypercare',
          ],
    },
    pmo: {
      title: isAr ? 'نماذج PMO و VDO' : 'PMO & VDO Governance',
      metric: isAr
        ? 'داعم • ضابط • توجيهي • VDO'
        : 'Supportive • Controlling • Directive • VDO',
      owner: isAr
        ? 'مكتب إدارة المشاريع / مكتب تسليم القيمة'
        : 'PMO / Value Delivery Office',
      summary: isAr
        ? 'يتنوع دور الـ PMO من استشاري داعم إلى توجيهي مباشر، بينما يركّز VDO على تسريع تدفق القيمة وتقليل البيروقراطية.'
        : 'PMO spans Supportive to Directive control, while VDO focuses on adaptive coaching and value flow.',
      checklist: isAr
        ? [
            'مواءمة حوكمة المشروع مع درجة تحكم الـ PMO المعتمدة',
            'تكييف الأدوات (Tailoring) بدل فرض نماذج غير مناسبة',
            'ربط تقارير الحالة بمخرجات المحفظة و OKRs',
          ]
        : [
            'Align project governance with the enterprise PMO tier',
            'Tailor artifacts rather than forcing rigid paperwork',
            'Connect status reporting to portfolio OKRs',
          ],
    },
  };

  const active = pillars[pillar];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'BUSINESS ENVIRONMENT // القيمة والامتثال والتغيير والحوكمة'
            : 'BUSINESS ENVIRONMENT // VALUE, COMPLIANCE, CHANGE & PMO'}
        </span>
        <div className="flex flex-wrap gap-1 rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          {(['benefits', 'compliance', 'change', 'pmo'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setPillar(k)}
              className={`rounded-md px-2.5 py-1.5 transition-colors ${
                pillar === k
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {pillars[k].title.split('(')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-bold text-amber-300">{active.title}</h4>
          <span className="rounded bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-300">
            {active.metric}
          </span>
        </div>
        <p className="text-xs text-slate-400">
          <strong>{isAr ? 'المسؤولية: ' : 'Ownership: '}</strong>
          {active.owner}
        </p>
        <p className="text-sm leading-relaxed text-slate-200">
          {active.summary}
        </p>
        <ul className="space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 text-xs text-slate-300">
          {active.checklist.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-emerald-400">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
