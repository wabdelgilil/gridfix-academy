import { useState } from 'react';

interface PmpCharterGovernanceVisualProps {
  lang?: 'ar' | 'en';
}

type DocKey = 'business_case' | 'benefits_plan' | 'charter' | 'raci';

export default function PmpCharterGovernanceVisual({
  lang = 'ar',
}: PmpCharterGovernanceVisualProps) {
  const [doc, setDoc] = useState<DocKey>('charter');
  const isAr = lang === 'ar';

  const docs: Record<
    DocKey,
    {
      title: string;
      owner: string;
      timing: string;
      purpose: string;
      examTrap: string;
    }
  > = {
    business_case: {
      title: isAr ? 'دراسة الجدوى (Business Case)' : 'Business Case',
      owner: isAr
        ? 'الراعي / محلل الأعمال (قبل التأسيس)'
        : 'Sponsor / Business Analyst (Pre-Initiation)',
      timing: isAr ? 'مدخل رسمي لإصدار الميثاق' : 'Input to Project Charter',
      purpose: isAr
        ? 'تبرر الاستثمار اقتصادياً واستراتيجياً (NPV, ROI, Payback) وتقارن البدائل قبل إطلاق المشروع.'
        : 'Justifies investment economically and strategically (NPV, ROI, Payback) before launch.',
      examTrap: isAr
        ? 'مدير المشروع لا يكتب دراسة الجدوى عادةً، لكنه يراجعها للتحقق من توافق المخرجات مع القيمة.'
        : 'The PM typically does not author the Business Case, but uses it to keep delivery aligned with value.',
    },
    benefits_plan: {
      title: isAr
        ? 'خطة إدارة المنافع (Benefits Management Plan)'
        : 'Benefits Management Plan',
      owner: isAr
        ? 'الراعي / مالك المنافع (Benefits Owner)'
        : 'Sponsor / Benefits Owner',
      timing: isAr
        ? 'تبدأ قبل الميثاق وتستمر بعد الإغلاق'
        : 'Created pre-charter, tracked post-closure',
      purpose: isAr
        ? 'تحدد كيف ومتى ستتحقق المنافع المستهدفة ومؤشرات قياسها والمسؤول عن استدامتها بعد التسليم.'
        : 'Defines how and when target benefits are measured, realized, and sustained post-handover.',
      examTrap: isAr
        ? 'انتهاء المشروع لا يعني انتهاء خطة المنافع؛ بل تبدأ مرحلة قياس التبنّي والأثر الفعلي.'
        : 'Benefits realization often continues after project closure.',
    },
    charter: {
      title: isAr ? 'ميثاق المشروع (Project Charter)' : 'Project Charter',
      owner: isAr
        ? 'الراعي يوقّعه ويصدره (Sponsor)'
        : 'Issued & Signed by Sponsor',
      timing: isAr
        ? 'وثيقة التأسيس الرسمية للمشروع'
        : 'Formal Project Authorization',
      purpose: isAr
        ? 'يُنشئ المشروع رسمياً ويمنح مدير المشروع الصلاحية لاستخدام موارد المؤسسة ويحدد الأهداف العليا والمعالم.'
        : 'Formally authorizes the project, empowers the PM to apply resources, and sets high-level objectives.',
      examTrap: isAr
        ? 'لا يجوز تعديل الميثاق دون موافقة الراعي؛ وهو وثيقة عالية المستوى لا تحتوي على WBS تفصيلي.'
        : 'Only the Sponsor authorizes or changes the Charter; it stays high-level without detailed WBS.',
    },
    raci: {
      title: isAr
        ? 'مصفوفة المسؤوليات (RACI Matrix)'
        : 'RACI Responsibility Matrix',
      owner: isAr ? 'مدير المشروع والفريق' : 'Project Manager & Team',
      timing: isAr
        ? 'أثناء التخطيط وإطلاق الفريق'
        : 'Planning & Team Alignment',
      purpose: isAr
        ? 'تمنع تداخل الصلاحيات عبر تحديد المنفذ (R) والمساءل الوحيد (A) والمستشار (C) والمُبلَّغ (I) لكل نشاط.'
        : 'Prevents role ambiguity by mapping Responsible, single Accountable, Consulted, and Informed roles.',
      examTrap: isAr
        ? 'يجب أن يكون هناك شخص واحد فقط (A = Accountable) لكل تسليم أو حزمة عمل لضمان المساءلة.'
        : 'Every deliverable must have exactly one Accountable (A) owner.',
    },
  };

  const active = docs[doc];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'INITIATION & GOVERNANCE // سلسلة التأسيس والحوكمة'
            : 'INITIATION & GOVERNANCE // CHARTER & RACI CHAIN'}
        </span>
        <div className="flex flex-wrap gap-1 rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          {(['business_case', 'benefits_plan', 'charter', 'raci'] as const).map(
            (k) => (
              <button
                key={k}
                type="button"
                onClick={() => setDoc(k)}
                className={`rounded-md px-2.5 py-1.5 transition-colors ${
                  doc === k
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {docs[k].title.split('(')[0].trim()}
              </button>
            )
          )}
        </div>
      </div>

      <div className="space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-bold text-sky-300">{active.title}</h4>
          <span className="rounded bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-300">
            {active.timing}
          </span>
        </div>
        <p className="text-xs text-slate-400">
          <strong>{isAr ? 'الجهة المالكة: ' : 'Owner: '}</strong>
          {active.owner}
        </p>
        <p className="text-sm leading-relaxed text-slate-200">
          {active.purpose}
        </p>
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
          <strong>{isAr ? 'تنبيه امتحان PMP: ' : 'PMP Exam Trap: '}</strong>
          {active.examTrap}
        </div>
      </div>
    </div>
  );
}
