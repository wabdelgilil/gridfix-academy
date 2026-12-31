import { useState } from 'react';

interface WorkOrderFlowProps {
  lang?: 'ar' | 'en';
}

const stagesData = [
  {
    code: '01',
    ar: {
      title: 'اكتشاف العمل وتحديده',
      subtitle: 'Work Identification',
      owner: 'المشغل أو الفني أو حساسات المراقبة',
      status: 'WR-NEW',
      desc: 'يرصد المشغل أو الفني الخلل ويسجل طلب عمل (Work Request) في نظام CMMS يصف الأعراض الفيزيائية بدقة مع رقم الأصل وموقعه، دون تخمين عشوائي للسبب الجذري.',
      tip: 'جودة الوصف هنا تحدد دقة كل ما يليها: عرض واضح يعني تخطيطاً سليماً.',
    },
    en: {
      title: 'Work Identification',
      subtitle: 'Request Intake',
      owner: 'Operator, technician, or condition sensor',
      status: 'WR-NEW',
      desc: 'An operator or technician detects a defect and submits a Work Request in the CMMS describing the observed physical symptoms, asset tag, and location without guessing root cause.',
      tip: 'The clarity of the symptom report governs the quality of every downstream step.',
    },
  },
  {
    code: '02',
    ar: {
      title: 'التصفية وحراسة البوابة',
      subtitle: 'Screening & Gatekeeping',
      owner: 'مشرف الصيانة وممثل التشغيل',
      status: 'WO-APPR',
      desc: 'مراجعة يومية مشتركة لطلبات العمل للتحقق من الحاجة الفعلية، ودمج الطلبات المكررة، ورفض غير المجدية، ثم تحويل الطلب الحقيقي إلى أمر شغل رسمي ممول.',
      tip: 'صمام الأمان الذي يمنع إغراق المخطط بطلبات وهمية أو تجميلية قبل دخول التخطيط.',
    },
    en: {
      title: 'Screening & Gatekeeping',
      subtitle: 'Daily Joint Review',
      owner: 'Maintenance lead & Operations representative',
      status: 'WO-APPR',
      desc: 'A short daily review validates true operational need, merges duplicate tickets, rejects low-value wishes, and converts genuine faults into authorized Work Orders.',
      tip: 'The gatekeeping filter protects the Planner from wasting hours on unvalidated noise.',
    },
  },
  {
    code: '03',
    ar: {
      title: 'التخطيط التفصيلي',
      subtitle: 'Detailed Planning',
      owner: 'مخطط الصيانة (Planner)',
      status: 'WO-PLAN',
      desc: 'يجيب المخطط عن ماذا وكيف: خطوات العمل، التخصصات المطلوبة، الأدوات الخاصة، تصاريح السلامة والعزل، تقدير الساعات، وحجز قطع الغيار ضمن حزمة عمل جاهزة.',
      tip: 'المخطط يبني خطط المستقبل (الأسبوع القادم وما بعده) ولا يطارد أعطال اليوم.',
    },
    en: {
      title: 'Detailed Planning',
      subtitle: 'What & How',
      owner: 'Maintenance Planner',
      status: 'WO-PLAN',
      desc: 'The Planner answers what and how: detailed steps, required crafts, special tools, LOTO permits, labor estimates, and staged spare parts assembled into a ready job package.',
      tip: 'Planners engineer future weeks — they never get pulled into fighting today’s emergencies.',
    },
  },
  {
    code: '04',
    ar: {
      title: 'الجدولة والتنسيق الأسبوعي',
      subtitle: 'Weekly Scheduling',
      owner: 'منسق الجدولة (Scheduler)',
      status: 'WO-SCHD',
      desc: 'يجيب المجدول عن متى ومن: التنسيق مع الإنتاج لحجز نافذة تسليم المعدة، وتخصيص أسماء الفنيين ضمن صافي الساعات المتاحة في الجدول الأسبوعي المعتمد.',
      tip: 'الجدول الأسبوعي التزام متبادل بين الصيانة والإنتاج، وليس مجرد قائمة رغبات داخلية.',
    },
    en: {
      title: 'Weekly Scheduling',
      subtitle: 'When & Who',
      owner: 'Maintenance Scheduler',
      status: 'WO-SCHD',
      desc: 'The Scheduler answers when and who: locking equipment release windows with Operations and assigning named technicians up to 100% of net available weekly capacity.',
      tip: 'A weekly schedule is a binding agreement between Maintenance and Operations.',
    },
  },
  {
    code: '05',
    ar: {
      title: 'التنفيذ والتغذية الراجعة',
      subtitle: 'Execution & Feedback',
      owner: 'فنيو الصيانة ومشرف الميدان',
      status: 'WO-INPR',
      desc: 'يستلم الفنيون حزمة العمل وتصاريح السلامة، ينفذون الإصلاح وفق الخطوات، ويسجلون الساعات الفعلية والقطع المستهلكة ورموز العطل ISO 14224 وملاحظات الفحص.',
      tip: 'التغذية الراجعة الميدانية هي الوقود الوحيد لتحسين الخطط وكشف الأعطال المتكررة.',
    },
    en: {
      title: 'Execution & Craft Feedback',
      subtitle: 'Field Work',
      owner: 'Craft technicians & Field Supervisor',
      status: 'WO-INPR',
      desc: 'Crews pick up the staged job package and permits, execute the repair per steps, and log actual labor hours, parts consumed, ISO 14224 codes, and observed defects.',
      tip: 'Honest field feedback is the fuel that refines job plans and exposes chronic bad actors.',
    },
  },
  {
    code: '06',
    ar: {
      title: 'الإغلاق الفني والمالي',
      subtitle: 'Work Order Closure',
      owner: 'المخطط والمشرف ومحاسب التكاليف',
      status: 'WO-CLSD',
      desc: 'مراجعة انحراف الساعات والتكاليف عن المخطط، ترحيل المصاريف الفعلية إلى مركز تكلفة الأصل، وتحديث سجل تاريخ المعدة لخدمة تحليل الموثوقية مستقبلاً.',
      tip: 'أمر الشغل المفتوح وعاء مالي مفتوح يشوّه مؤشر التراكم والتقارير الشهرية.',
    },
    en: {
      title: 'Technical & Financial Closure',
      subtitle: 'Cost Settlement',
      owner: 'Planner, Supervisor & Cost Accountant',
      status: 'WO-CLSD',
      desc: 'Review planned-vs-actual variance, post all labor and material charges to the asset cost center, and archive failure codes into the permanent asset history.',
      tip: 'An unclosed work order stays an open financial bucket that corrupts backlog metrics.',
    },
  },
];

export default function WorkOrderFlow({ lang = 'ar' }: WorkOrderFlowProps) {
  const [idx, setIdx] = useState(0);
  const isAr = lang === 'ar';
  const entry = stagesData[idx];
  const s = isAr ? entry.ar : entry.en;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'أداة تفاعلية — مخطط تدفق أمر الشغل في نظام CMMS'
            : 'Interactive Tool — 6-Stage CMMS Work Order Flowchart'}
        </span>
        <span
          dir="ltr"
          className="rounded bg-[#0f172a] px-2 py-0.5 font-mono text-[11px] font-bold text-sky-300"
        >
          {s.status}
        </span>
      </div>

      <div className="space-y-4 bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
          {stagesData.map((st, i) => {
            const label = isAr ? st.ar.title : st.en.title;
            return (
              <button
                key={st.code}
                type="button"
                onClick={() => setIdx(i)}
                className={`flex cursor-pointer flex-col gap-1 rounded-lg border px-2.5 py-2.5 text-start transition motion-reduce:transition-none ${
                  i === idx
                    ? 'border-[#0369a1] bg-[#0369a1] text-white shadow-sm'
                    : i < idx
                      ? 'border-emerald-500/60 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <span
                  dir="ltr"
                  className="font-mono text-[11px] font-bold opacity-85"
                >
                  #{st.code}
                </span>
                <span className="text-[11px] font-bold leading-snug">
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="!m-0 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              {isAr
                ? `المرحلة ${idx + 1} من 6: ${s.title}`
                : `Stage ${idx + 1} of 6: ${s.title}`}{' '}
              <span
                dir="ltr"
                className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400"
              >
                ({s.subtitle})
              </span>
            </h4>
            <span className="rounded-md border border-slate-600 bg-[#0f172a] px-2.5 py-1 text-[11px] font-bold text-slate-200">
              {isAr ? `المسؤول: ${s.owner}` : `Owner: ${s.owner}`}
            </span>
          </div>

          <p className="!mb-0 mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {s.desc}
          </p>

          <p className="!mb-0 mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
            <strong>{isAr ? 'الممارسة الفضلى:' : 'Best Practice:'}</strong>{' '}
            {s.tip}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((v) => v - 1)}
            className="cursor-pointer rounded-md border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            {isAr ? 'المرحلة السابقة' : 'Previous Stage'}
          </button>
          <span
            dir="ltr"
            className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300"
          >
            {idx + 1} / 6
          </span>
          <button
            type="button"
            disabled={idx === stagesData.length - 1}
            onClick={() => setIdx((v) => v + 1)}
            className="cursor-pointer rounded-md border border-[#0369a1] bg-[#0369a1] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#075985] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isAr ? 'المرحلة التالية' : 'Next Stage'}
          </button>
        </div>
      </div>
    </figure>
  );
}
