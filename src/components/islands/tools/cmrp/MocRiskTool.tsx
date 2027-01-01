import { useState } from 'react';

interface MocRiskToolProps {
  lang?: 'ar' | 'en';
}

const severityLabelsAr = ['طفيفة', 'محدودة', 'متوسطة', 'كبرى', 'كارثية'];
const severityLabelsEn = [
  'Negligible',
  'Minor',
  'Moderate',
  'Major',
  'Catastrophic',
];

const likelihoodLabelsAr = [
  'نادر جداً',
  'غير مرجح',
  'محتمل',
  'متكرر',
  'شبه مؤكد',
];
const likelihoodLabelsEn = [
  'Rare',
  'Unlikely',
  'Possible',
  'Likely',
  'Almost Certain',
];

const mocItems = [
  {
    key: 'sameSpec',
    titleAr: 'تطابق المواصفات الأصلية (RIK)',
    titleEn: '100% Original Design Match (RIK)',
    descAr:
      'نفس الخامة ونوع الصمام والأبعاد والضغط والقدرة حسب التصميم الأصلي.',
    descEn:
      'Same material, valve type, dimensions, pressure rating, and capacity as original design.',
  },
  {
    key: 'safetyReview',
    titleAr: 'مراجعة مخاطر السلامة (HAZOP / JSA)',
    titleEn: 'Safety Risk Review (HAZOP / JSA)',
    descAr:
      'قيّم مهندس السلامة والعمليات أثر التغيير على الأرواح والبيئة والمعدات.',
    descEn:
      'Safety and process engineers assessed impacts on people, environment, and assets.',
  },
  {
    key: 'drawings',
    titleAr: 'تحديث المخططات والسجلات (P&ID)',
    titleEn: 'Updated Drawings & Records (P&ID)',
    descAr: 'حُدّثت مخططات P&ID وسجلات الأصل وقائمة قطع الغيار في نظام CMMS.',
    descEn:
      'P&ID drawings, asset master data, and spare parts lists updated in the CMMS.',
  },
  {
    key: 'training',
    titleAr: 'تدريب المشغلين والفنيين',
    titleEn: 'Operator & Technician Training',
    descAr: 'دُرّب الطاقم على طريقة التشغيل والعزل الجديدة قبل الإطلاق.',
    descEn:
      'Crews were trained on the updated operating and isolation procedures before startup.',
  },
  {
    key: 'signoff',
    titleAr: 'اعتماد الإدارة المختصة',
    titleEn: 'Formal Management Sign-off',
    descAr:
      'وقّعت إدارات الصيانة والعمليات والسلامة على التغيير كتابياً قبل التنفيذ.',
    descEn:
      'Maintenance, operations, and EHS leadership signed off in writing prior to execution.',
  },
];

function riskReading(score: number, severity: number, isAr: boolean) {
  if (score >= 15 || severity === 5) {
    return {
      level: isAr ? 'حرج غير مقبول (أحمر)' : 'Intolerable Critical (Red)',
      cls: 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200',
      action: isAr
        ? 'يُحظر التشغيل — يلزم تحكم هندسي فوري يخفض الشدة أو الاحتمال قبل أي عمل.'
        : 'Stop work — mandatory engineering controls required before any execution.',
    };
  }
  if (score >= 8) {
    return {
      level: isAr
        ? 'متوسط يدار بمبدأ ALARP (عنبر)'
        : 'Medium — ALARP Region (Amber)',
      cls: 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200',
      action: isAr
        ? 'يُدار بأقل مستوى ممكن عملياً: تفتيش تنبؤي، تحليل سلامة العمل (JSA)، وعزل طاقة (LOTO).'
        : 'Reduce as low as reasonably practicable via CBM, JSA, and strict LOTO controls.',
    };
  }
  return {
    level: isAr ? 'منخفض مقبول (أخضر)' : 'Broadly Acceptable (Green)',
    cls: 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200',
    action: isAr
      ? 'يُدار بالإجراءات القياسية والصيانة الوقائية المعتادة مع المتابعة الدورية.'
      : 'Manage under standard operating procedures and routine preventive checks.',
  };
}

export default function MocRiskTool({ lang = 'ar' }: MocRiskToolProps) {
  const isAr = lang === 'ar';
  const [severity, setSeverity] = useState(3);
  const [likelihood, setLikelihood] = useState(3);
  const [checks, setChecks] = useState<Record<string, boolean>>({});

  const score = severity * likelihood;
  const r = riskReading(score, severity, isAr);
  const done = mocItems.filter((i) => checks[i.key]).length;
  const isRik = checks.sameSpec === true;
  const mocComplete =
    Boolean(checks.safetyReview) &&
    Boolean(checks.drawings) &&
    Boolean(checks.training) &&
    Boolean(checks.signoff);

  const severityLabels = isAr ? severityLabelsAr : severityLabelsEn;
  const likelihoodLabels = isAr ? likelihoodLabelsAr : likelihoodLabelsEn;

  function toggle(key: string) {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'أداة تقييم مخاطر التغيير (MOC) — مصفوفة ALARP ومدقق الموافقات'
            : 'MOC Risk Assessment Tool — ALARP Matrix & Change Gate'}
        </span>
        <span
          dir="ltr"
          className="rounded-md bg-[#0f172a] px-2.5 py-1 font-mono text-[11px] font-bold text-slate-100"
        >
          {score} / 25
        </span>
      </div>

      <div className="space-y-4 bg-[#FAF7F0] p-5 dark:bg-slate-950/60">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
              {isAr ? 'شدة العواقب (Severity)' : 'Consequence Severity'}
            </label>
            <select
              value={severity}
              onChange={(e) => setSeverity(Number(e.target.value))}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            >
              {severityLabels.map((label, i) => (
                <option key={label} value={i + 1}>
                  {i + 1} — {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
              {isAr ? 'احتمالية الحدوث (Likelihood)' : 'Failure Likelihood'}
            </label>
            <select
              value={likelihood}
              onChange={(e) => setLikelihood(Number(e.target.value))}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            >
              {likelihoodLabels.map((label, i) => (
                <option key={label} value={i + 1}>
                  {i + 1} — {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={`rounded-lg border p-3.5 text-xs ${r.cls}`}>
          <p className="font-bold">
            {isAr ? 'درجة الخطر: ' : 'Risk Score: '}
            <strong dir="ltr">{score} / 25</strong> — {r.level}
          </p>
          <p className="mt-1 opacity-95">{r.action}</p>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold text-slate-800 dark:text-slate-200">
            {isAr
              ? `قائمة التحقق من التغيير (${done} من ${mocItems.length})`
              : `Change Control Checklist (${done} of ${mocItems.length})`}
          </p>
          <div className="space-y-2">
            {mocItems.map((item) => {
              const checked = Boolean(checks[item.key]);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggle(item.key)}
                  className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border p-3 text-start transition motion-reduce:transition-none ${
                    checked
                      ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40'
                      : 'border-slate-300 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/70'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                      checked
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-400 text-transparent'
                    }`}
                  >
                    {checked ? '✓' : ''}
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      {isAr ? item.titleAr : item.titleEn}
                    </span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-300">
                      {isAr ? item.descAr : item.descEn}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-lg border border-slate-300 bg-[#EFECE4] p-3.5 text-xs dark:border-slate-700 dark:bg-slate-900">
          {isRik && !checks.safetyReview && done <= 2 ? (
            <p className="font-bold text-emerald-800 dark:text-emerald-300">
              {isAr
                ? 'استبدال مطابق للأصل (RIK) — لا يتطلب دورة MOC كاملة، ويُغلق بأمر شغل عادي.'
                : 'Replacement in Kind (RIK) — No full MOC required; execute via standard Work Order.'}
            </p>
          ) : mocComplete ? (
            <p className="font-bold text-emerald-800 dark:text-emerald-300">
              {isAr
                ? 'تغيير معتمد — اكتملت مراجعة السلامة وتحديث المخططات والتدريب والاعتماد، والتغيير جاهز للتنفيذ الآمن.'
                : 'Approved Change — Safety review, P&ID updates, training, and sign-offs are complete.'}
            </p>
          ) : (
            <p className="font-bold text-rose-800 dark:text-rose-300">
              {isAr
                ? 'تغيير غير مكتمل — يُحظر التنفيذ حتى إتمام البنود الناقصة، وأي تعديل في الخامة أو النوع أو البرمجة يستلزم دورة MOC كاملة.'
                : 'Incomplete Change — Execution barred until missing MOC items are completed.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
