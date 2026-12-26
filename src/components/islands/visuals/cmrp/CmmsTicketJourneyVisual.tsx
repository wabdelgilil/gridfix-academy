import { useState } from 'react';

interface CmmsTicketJourneyVisualProps {
  lang?: 'ar' | 'en';
}

export default function CmmsTicketJourneyVisual({
  lang = 'ar',
}: CmmsTicketJourneyVisualProps) {
  const [step, setStep] = useState(0);
  const isAr = lang === 'ar';

  const stages = isAr
    ? [
        {
          code: '01',
          short: 'طلب عمل',
          status: 'WR - NEW',
          owner: 'المشغّل / الفني',
          color: '#0284c7',
          title: 'اكتشاف الخلل: طلب عمل (Work Request)',
          body: 'المشغّل شاف تسريب بسيط في طلمبة P-104 ففتح "طلب عمل" سريع برقم المعدة ووصف العرض. لسه ما اتوافقش عليه وما اتصرفلوش ميزانية.',
        },
        {
          code: '02',
          short: 'حراسة البوابة',
          status: 'WO - APPROVED',
          owner: 'اجتماع الصيانة + التشغيل',
          color: '#7c3aed',
          title: 'التصفية وحراسة البوابة (Screening)',
          body: 'مراجعة يومية مشتركة: هل الطلب حقيقي؟ ولا مكرر؟ لو مهم بيتحوّل إلى "أمر شغل رسمي" (Work Order) عشان يبدأ يتخطط له.',
        },
        {
          code: '03',
          short: 'التخطيط',
          status: 'READY TO SCHEDULE',
          owner: 'المخطط (ماذا وكيف)',
          color: '#1482DB',
          title: 'التخطيط التفصيلي (Planner)',
          body: 'المخطط بيجاوب على: هنعمل إيه وإزاي؟ يزور الموقع، يكتب الخطوات، يحدد التصاريح، ويحجز قطع الغيار جوه صندوق المهمة.',
        },
        {
          code: '04',
          short: 'الجدولة',
          status: 'SCHEDULED',
          owner: 'المجدول (متى ومن)',
          color: '#d97706',
          title: 'الجدولة الأسبوعية (Scheduler)',
          body: 'المجدول بيجاوب على: إمتى ومين بالاسم؟ يحجز ميعاد إيقاف الطلمبة مع الإنتاج ويكتب اسم الفني في جدول الأسبوع.',
        },
        {
          code: '05',
          short: 'التنفيذ',
          status: 'IN PROGRESS',
          owner: 'الفني الميداني',
          color: '#D9480F',
          title: 'التنفيذ والتغذية الراجعة',
          body: 'الفني ينزل ومعاه كل حاجة جاهزة، ينفذ الشغل، ويسجل الساعات الفعلية والقطع اللي استهلكها وملاحظاته الحقيقية.',
        },
        {
          code: '06',
          short: 'الإغلاق',
          status: 'CLOSED',
          owner: 'الإغلاق الفني والمالي',
          color: '#16a34a',
          title: 'الإغلاق وتحديث تاريخ المعدة',
          body: 'تتقفل التكاليف على مركز تكلفة الطلمبة P-104 ويتحدث ملفها الطبي جوه نظام CMMS عشان نعرف نِحسب MTBF وMTTR صح!',
        },
      ]
    : [
        {
          code: '01',
          short: 'Request',
          status: 'WR - NEW',
          owner: 'Operator / Tech',
          color: '#0284c7',
          title: 'Work Identification (Work Request)',
          body: 'An operator spots a leak on pump P-104 and logs an unapproved Work Request with the asset ID and symptoms.',
        },
        {
          code: '02',
          short: 'Gatekeep',
          status: 'WO - APPROVED',
          owner: 'Ops + Maintenance',
          color: '#7c3aed',
          title: 'Screening & Gatekeeping',
          body: 'A quick joint daily review merges duplicates, rejects low-value items, and converts real needs into official Work Orders.',
        },
        {
          code: '03',
          short: 'Plan',
          status: 'READY TO SCHEDULE',
          owner: 'Planner (What & How)',
          color: '#1482DB',
          title: 'Detailed Planning',
          body: 'The Planner answers what & how: steps, permits, craft hours, and kitted spare parts reserved before scheduling.',
        },
        {
          code: '04',
          short: 'Schedule',
          status: 'SCHEDULED',
          owner: 'Scheduler (When & Who)',
          color: '#d97706',
          title: 'Weekly Scheduling',
          body: 'The Scheduler answers when & who: locks the release window with operations and assigns a named technician.',
        },
        {
          code: '05',
          short: 'Execute',
          status: 'IN PROGRESS',
          owner: 'Field Technician',
          color: '#D9480F',
          title: 'Execution & Craft Feedback',
          body: 'The technician arrives with a complete kit, finishes the job, and logs actual hours, parts used, and findings.',
        },
        {
          code: '06',
          short: 'Close',
          status: 'CLOSED',
          owner: 'Technical & Financial',
          color: '#16a34a',
          title: 'Closure & Asset History',
          body: 'Costs post to pump P-104 and the CMMS medical record updates — making MTBF, MTTR, and root-cause analysis accurate!',
        },
      ];

  const current = stages[step];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 4.1 // رحلة تذكرة أمر الشغل جوه نظام CMMS'
              : 'FIG 4.1 // Work Order Ticket Journey in CMMS'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'تابع التذكرة من أول بلاغ المشغّل لحد ما تتقفل مالياً'
              : 'Follow one real ticket from operator report to financial closure'}
          </div>
        </div>
        <span
          dir="ltr"
          className="rounded border px-2.5 py-1 font-mono text-[11px] font-bold text-white"
          style={{ backgroundColor: current.color, borderColor: current.color }}
        >
          {current.status}
        </span>
      </div>

      {/* 6-Station Track */}
      <div className="p-5">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {stages.map((s, idx) => {
            const active = step === idx;
            const passed = idx < step;
            return (
              <button
                key={s.code}
                type="button"
                onClick={() => setStep(idx)}
                className={`cursor-pointer rounded-md border px-2 py-2.5 text-center transition-all ${
                  active
                    ? 'scale-[1.03] border-transparent text-white shadow-md'
                    : passed
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
                style={active ? { backgroundColor: s.color } : undefined}
              >
                <span
                  dir="ltr"
                  className="block font-mono text-[10px] font-bold opacity-85"
                >
                  {s.code}
                </span>
                <span className="mt-0.5 block text-xs font-bold">
                  {s.short}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Ticket Progress Card */}
        <div className="mt-4 rounded-md border border-slate-300 bg-[#F8F6F1] p-4 shadow-inner dark:border-slate-700 dark:bg-[#11151d]">
          <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${((step + 1) / stages.length) * 100}%`,
                backgroundColor: current.color,
              }}
            />
          </div>

          <div
            className="gf-fade-slide rounded-md border-s-4 bg-white p-4 dark:bg-slate-900/90"
            style={{ borderColor: current.color }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="!m-0 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                {current.title}
              </h4>
              <span className="rounded bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {isAr ? `المسؤول: ${current.owner}` : `Owner: ${current.owner}`}
              </span>
            </div>
            <p className="!mb-0 !mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {current.body}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="cursor-pointer rounded border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            {isAr ? 'المرحلة السابقة' : 'Previous Stage'}
          </button>
          <span
            dir="ltr"
            className="font-mono text-xs font-bold text-slate-500"
          >
            STAGE {step + 1} / 6
          </span>
          <button
            type="button"
            disabled={step === stages.length - 1}
            onClick={() => setStep((s) => Math.min(stages.length - 1, s + 1))}
            className="cursor-pointer rounded border border-[#1482DB] bg-[#1482DB] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0f6fc0] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isAr ? 'المرحلة التالية' : 'Next Stage'}
          </button>
        </div>
      </div>
    </figure>
  );
}
