import { useState } from 'react';

interface WorkOrderLifecycleVisualProps {
  lang?: 'ar' | 'en';
}

export default function WorkOrderLifecycleVisual({
  lang = 'ar',
}: WorkOrderLifecycleVisualProps) {
  const [mode, setMode] = useState<'bypass' | 'lifecycle'>('lifecycle');
  const isAr = lang === 'ar';
  const isBypass = mode === 'bypass';

  const stages = [
    {
      num: '1',
      ar: 'طلب العمل (WR)',
      en: 'Work Request',
      role: isAr ? 'المشغل / الفني' : 'Operator / Tech',
    },
    {
      num: '2',
      ar: 'حراسة البوابة',
      en: 'Gatekeeping',
      role: isAr ? 'صيانة + تشغيل' : 'Maint + Ops',
    },
    {
      num: '3',
      ar: 'التخطيط (ماذا وكيف)',
      en: 'Planning (What/How)',
      role: isAr ? 'المخطط (Planner)' : 'Planner',
    },
    {
      num: '4',
      ar: 'الجدولة (متى ومن)',
      en: 'Scheduling (When/Who)',
      role: isAr ? 'المجدول (Scheduler)' : 'Scheduler',
    },
    {
      num: '5',
      ar: 'التنفيذ والتغذية',
      en: 'Execution & Feedback',
      role: isAr ? 'الفنيون' : 'Craft Crew',
    },
    {
      num: '6',
      ar: 'الإغلاق المالي والفني',
      en: 'Closure & History',
      role: isAr ? 'سجل CMMS' : 'CMMS Ledger',
    },
  ];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              isBypass ? 'bg-rose-400' : 'bg-emerald-400'
            }`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'WORK MANAGEMENT // مختبر دورة حياة أمر الشغل في CMMS'
              : 'WORK MANAGEMENT // CMMS WORK ORDER LIFECYCLE LAB'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('bypass')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              isBypass
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'صيانة خارج النظام (فوضى)' : 'Unrecorded Work (Bypass)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('lifecycle')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              !isBypass
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'دورة الحياة الستية (CMMS)' : '6-Stage CMMS Lifecycle'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {isBypass ? (
          <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-5">
            <div className="font-mono text-xs font-bold text-rose-400">
              {isAr
                ? 'تحذير CMMS // العمل غير المسجل لم يحدث!'
                : 'CMMS WARNING // UNRECORDED WORK NEVER HAPPENED'}
            </div>
            <h4 className="mt-1.5 text-lg font-bold text-white">
              {isAr
                ? 'إصلاح شفهي بدون أمر شغل = محو ذاكرة المصنع'
                : 'Verbal Fix Without a Work Order = Erased Plant Memory'}
            </h4>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
              <div className="rounded-md border border-rose-500/30 bg-[#0a0e13] p-3">
                <div className="text-xs text-slate-400">
                  {isAr ? 'دقة MTBF / MTTR' : 'MTBF / MTTR Accuracy'}
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-rose-400">
                  {isAr ? 'مُضلِّلة (0% ثقة)' : 'Corrupted (0% Trust)'}
                </div>
              </div>
              <div className="rounded-md border border-rose-500/30 bg-[#0a0e13] p-3">
                <div className="text-xs text-slate-400">
                  {isAr ? 'تكلفة الأصل الحقيقية' : 'True Asset Cost'}
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-rose-400">
                  {isAr ? 'مجهولة ومُرحَّلة خطأ' : 'Hidden / Unallocated'}
                </div>
              </div>
              <div className="rounded-md border border-rose-500/30 bg-[#0a0e13] p-3">
                <div className="text-xs text-slate-400">
                  {isAr ? 'النتيجة في امتحان CMRP' : 'CMRP Exam Verdict'}
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-rose-400">
                  {isAr ? 'خرق القاعدة الذهبية' : 'Golden Rule Violation'}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {stages.map((s) => (
                <div
                  key={s.num}
                  className="rounded-lg border border-slate-700/80 bg-[#121922] p-3 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-sky-400">
                      0{s.num}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="mt-2 text-sm font-bold text-white">
                    {isAr ? s.ar : s.en}
                  </div>
                  <div className="mt-2 text-[11px] font-semibold text-slate-400">
                    {s.role}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-sky-500/40 bg-sky-500/10 p-3.5">
                <div className="font-mono text-xs font-bold text-sky-400">
                  {isAr ? 'PLANNER // المخطط' : 'PLANNER'}
                </div>
                <div className="mt-1 text-sm font-bold text-white">
                  {isAr
                    ? 'يجيب عن: ماذا وكيف؟ (المستقبل الفني)'
                    : 'Answers: What & How? (Technical Future)'}
                </div>
                <div className="mt-1 text-xs text-slate-300">
                  {isAr
                    ? 'زيارة الموقع، الخطوات، التصاريح، وحجز قطع الغيار — بدون مطاردة طوارئ اليوم.'
                    : 'Site walkdown, job steps, permits, and parts kitting — never chasing today’s emergencies.'}
                </div>
              </div>

              <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3.5">
                <div className="font-mono text-xs font-bold text-emerald-400">
                  {isAr ? 'SCHEDULER // المجدول' : 'SCHEDULER'}
                </div>
                <div className="mt-1 text-sm font-bold text-white">
                  {isAr
                    ? 'يجيب عن: متى ومن؟ (الأسبوع الحالي)'
                    : 'Answers: When & Who? (Current Week)'}
                </div>
                <div className="mt-1 text-xs text-slate-300">
                  {isAr
                    ? 'حجز نافذة تسليم المعدة مع الإنتاج وتسمية الفنيين ومطابقة ساعاتهم المتاحة.'
                    : 'Coordinating equipment release windows with Operations and assigning technicians.'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
