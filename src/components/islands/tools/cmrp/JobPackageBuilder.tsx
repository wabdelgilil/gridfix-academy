import { useState } from 'react';

interface JobPackageBuilderProps {
  lang?: 'ar' | 'en';
}

const ITEMS = [
  {
    id: 'sop',
    titleAr: 'إجراءات العمل القياسية خطوة بخطوة',
    titleEn: 'Step-by-Step Standard Procedures',
    code: 'SOPs',
    descAr:
      'خطوات فنية واضحة تشمل الخلوصات ومعايير القبول لمنع التباين بين الفنيين.',
    descEn:
      'Clear technical steps with clearances and acceptance criteria to eliminate craft variation.',
  },
  {
    id: 'safety',
    titleAr: 'خطة السلامة وتصاريح العمل',
    titleEn: 'Safety Plan & Energy Isolation',
    code: 'LOTO / PTW',
    descAr:
      'نقاط عزل الطاقة وتصاريح العمل الساخن والأماكن المغلقة قبل بدء التنفيذ.',
    descEn:
      'Energy isolation points, hot-work, and confined-space permits prepared before start.',
  },
  {
    id: 'kitting',
    titleAr: 'تجميع وحجز قطع الغيار بالمستودع',
    titleEn: 'Physical Parts Kitting & Staging',
    code: 'Parts Kitting',
    descAr:
      'كل المحامل والحشوات محجوزة فعلياً في صندوق المهمة فلا تُصرف لعمل آخر.',
    descEn:
      'Every bearing, seal, and gasket physically bagged in the WO bin so none are poached.',
  },
  {
    id: 'tools',
    titleAr: 'الأدوات الخاصة ومعدات الرفع',
    titleEn: 'Special Tools & Lifting Gear',
    code: 'Special Tools',
    descAr:
      'المحاذاة بالليزر ومفاتيح العزم المعايرة والأوناش محجوزة قبل نزول الفريق.',
    descEn:
      'Laser aligners, calibrated torque wrenches, and rigging reserved before crew dispatch.',
  },
  {
    id: 'labor',
    titleAr: 'تقدير ساعات العمالة والتخصصات',
    titleEn: 'Craft & Labor Hour Estimates',
    code: 'Craft Hours',
    descAr: 'عدد الفنيين وساعات كل تخصص محددة بدقة لتوازن الجدول الأسبوعي.',
    descEn:
      'Exact headcount and hours per trade so the weekly schedule balances cleanly.',
  },
  {
    id: 'drawings',
    titleAr: 'الرسومات والمخططات الهندسية',
    titleEn: 'Drawings & Feedback Sheet',
    code: 'Drawings',
    descAr:
      'رسومات التجميع المقطعية ومخططات التوصيل وجداول عزوم الربط وورقة التغذية الراجعة.',
    descEn:
      'Sectional drawings, wiring loops, bolt torque tables, and the closeout feedback sheet.',
  },
];

export default function JobPackageBuilder({
  lang = 'ar',
}: JobPackageBuilderProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    sop: true,
    safety: true,
    labor: true,
  });

  const isAr = lang === 'ar';
  const done = ITEMS.filter((i) => checked[i.id]).length;
  const percent = Math.round((done / ITEMS.length) * 100);
  const ready = percent === 100;
  const kitted = Boolean(checked.kitting);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'أداة تطبيقية: باني حزمة العمل — قائمة التحقق الستة للوصول إلى حالة RTS'
            : 'Applied Tool: Job Package Builder — Six-Item RTS Readiness Checklist'}
        </span>
        <span
          dir="ltr"
          className={`rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] ${
            ready ? 'text-emerald-300' : 'text-amber-300'
          }`}
        >
          {done} / {ITEMS.length} ({percent}%)
        </span>
      </div>

      <div className="space-y-4 bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div
          className={`rounded-xl border p-4 text-sm ${
            ready
              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100'
              : 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-100'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold">
              {ready
                ? isAr
                  ? 'جاهز للجدولة (RTS) — 100%'
                  : 'Ready to Schedule (RTS) — 100%'
                : isAr
                  ? `قيد التجهيز — ${percent}%`
                  : `In Preparation — ${percent}%`}
            </p>
            <p
              className="rounded bg-[#0f172a] px-2 py-0.5 font-mono text-[11px] font-bold text-slate-100"
              dir="ltr"
            >
              {ready ? 'GREEN LIGHT' : 'HOLD — NOT RTS'}
            </p>
          </div>
          <div
            dir="ltr"
            className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/80 dark:bg-slate-800"
          >
            <div
              className={`h-full rounded-full transition-all duration-300 motion-reduce:transition-none ${
                ready ? 'bg-emerald-600' : 'bg-amber-500'
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-2 text-xs leading-relaxed opacity-95">
            {ready
              ? isAr
                ? 'الحزمة متكاملة — يُسمح بإدراج أمر الشغل في جدول الأسبوع القادم بثقة.'
                : 'Package complete — this work order may enter next week’s frozen schedule.'
              : !kitted
                ? isAr
                  ? 'تنبيه: لا يُجدوَل أي أمر شغل قبل تجميع قطع الغيار فعلياً في صندوق المهمة بالمستودع.'
                  : 'Warning: never schedule a work order before physical parts are kitted in the staging bin.'
                : isAr
                  ? 'أكمل البنود المتبقية حتى تبلغ الجاهزية 100% قبل السماح بالجدولة.'
                  : 'Complete the remaining items to reach 100% readiness prior to scheduling.'}
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {ITEMS.map((item) => {
            const isChecked = Boolean(checked[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                className={`cursor-pointer rounded-xl border p-3.5 text-start transition-colors motion-reduce:transition-none ${
                  isChecked
                    ? 'border-emerald-500 bg-white dark:border-emerald-600 dark:bg-slate-900'
                    : 'border-slate-300 bg-white/70 hover:border-slate-500 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                  <span>{isAr ? item.titleAr : item.titleEn}</span>
                  <span
                    dir="ltr"
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      isChecked
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {isChecked ? 'READY' : 'OPEN'}
                  </span>
                </div>
                <p
                  className="mt-1 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-400"
                  dir="ltr"
                >
                  {item.code}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {isAr ? item.descAr : item.descEn}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setChecked({ sop: true, safety: true, labor: true })}
            className="cursor-pointer rounded-lg border border-slate-400 bg-white px-4 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            {isAr ? 'إعادة الضبط' : 'Reset'}
          </button>
          <button
            type="button"
            onClick={() =>
              setChecked({
                sop: true,
                safety: true,
                kitting: true,
                tools: true,
                labor: true,
                drawings: true,
              })
            }
            className="cursor-pointer rounded-lg border border-emerald-600 bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            {isAr ? 'تحديد الكل (RTS)' : 'Mark All Ready (RTS)'}
          </button>
        </div>
      </div>
    </div>
  );
}
