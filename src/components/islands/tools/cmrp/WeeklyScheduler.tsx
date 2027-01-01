import { useState } from 'react';

interface WeeklySchedulerProps {
  lang?: 'ar' | 'en';
}

export default function WeeklyScheduler({ lang = 'ar' }: WeeklySchedulerProps) {
  const [techs, setTechs] = useState(10);
  const [hoursPerTech, setHoursPerTech] = useState(40);
  const [deductions, setDeductions] = useState(70);
  const [scheduled, setScheduled] = useState(330);
  const [breakIns, setBreakIns] = useState(30);

  const isAr = lang === 'ar';
  const gross = techs * hoursPerTech;
  const net = Math.max(0, gross - deductions);
  const clampedScheduled = Math.min(scheduled, Math.max(net, 0));
  const load = net > 0 ? Math.round((clampedScheduled / net) * 100) : 0;
  const displaced = Math.min(clampedScheduled, breakIns);
  const executed = Math.max(0, clampedScheduled - displaced);
  const compliance =
    clampedScheduled > 0 ? (executed / clampedScheduled) * 100 : 0;
  const isSweetSpot = compliance >= 80 && compliance <= 90;
  const isSandbag = compliance >= 95 && load < 95;
  const good = compliance >= 80 && !isSandbag;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'أداة حساب الجدولة الأسبوعية — صافي الطاقة مقابل الحمل والطوارئ الدخيلة'
            : 'Weekly Scheduling Calculator — Net Capacity vs. Load & Break-Ins'}
        </span>
        <span
          dir="ltr"
          className={`font-mono text-[11px] font-extrabold ${
            isSweetSpot
              ? 'text-emerald-700 dark:text-emerald-300'
              : isSandbag
                ? 'text-violet-700 dark:text-violet-300'
                : good
                  ? 'text-teal-700 dark:text-teal-300'
                  : 'text-amber-700 dark:text-amber-300'
          }`}
        >
          {`LOAD ${load}% · COMPLIANCE ${compliance.toFixed(1)}%`}
        </span>
      </div>

      <div className="space-y-5 bg-[#F7F5F0] p-5 dark:bg-slate-950/60">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="flex justify-between text-sm font-semibold text-slate-800 dark:text-slate-200">
              <span>
                {isAr ? 'عدد الفنيين المتاحين' : 'Available Technicians'}
              </span>
              <span dir="ltr" className="font-mono font-bold">
                {techs}
              </span>
            </span>
            <input
              type="range"
              min={2}
              max={25}
              value={techs}
              onChange={(e) => setTechs(Number(e.target.value))}
              className="w-full cursor-pointer accent-slate-700"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="flex justify-between text-sm font-semibold text-slate-800 dark:text-slate-200">
              <span>
                {isAr ? 'ساعات الفني أسبوعياً' : 'Hours per Technician / Week'}
              </span>
              <span dir="ltr" className="font-mono font-bold">
                {hoursPerTech} hrs
              </span>
            </span>
            <input
              type="range"
              min={24}
              max={48}
              value={hoursPerTech}
              onChange={(e) => setHoursPerTech(Number(e.target.value))}
              className="w-full cursor-pointer accent-slate-700"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="flex justify-between text-sm font-semibold text-slate-800 dark:text-slate-200">
              <span>
                {isAr
                  ? 'الساعات المستقطعة (إجازات، تدريب، اجتماعات)'
                  : 'Deductions (Leave, Training, Meetings)'}
              </span>
              <span
                dir="ltr"
                className="font-mono font-bold text-rose-700 dark:text-rose-400"
              >
                -{deductions} hrs
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={200}
              step={5}
              value={deductions}
              onChange={(e) => setDeductions(Number(e.target.value))}
              className="w-full cursor-pointer accent-rose-600"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="flex justify-between text-sm font-semibold text-slate-800 dark:text-slate-200">
              <span>
                {isAr
                  ? 'ساعات الطوارئ الدخيلة (Break-ins)'
                  : 'Emergency Break-In Hours'}
              </span>
              <span
                dir="ltr"
                className="font-mono font-bold text-amber-700 dark:text-amber-400"
              >
                {breakIns} hrs
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={150}
              step={5}
              value={breakIns}
              onChange={(e) => setBreakIns(Number(e.target.value))}
              className="w-full cursor-pointer accent-amber-600"
            />
          </label>
        </div>

        <label className="block space-y-1.5 border-t border-slate-300/80 pt-4 dark:border-slate-700/80">
          <span className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <span>
              {isAr ? 'ساعات الأعمال المجدولة فعلياً' : 'Scheduled Craft Hours'}
            </span>
            <span
              dir="ltr"
              className="font-mono font-bold text-emerald-700 dark:text-emerald-400"
            >
              {clampedScheduled} / {net} hrs ({load}%)
            </span>
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(net, 1)}
            step={5}
            value={Math.min(clampedScheduled, Math.max(net, 1))}
            onChange={(e) => setScheduled(Number(e.target.value))}
            className="w-full cursor-pointer accent-emerald-600"
          />
        </label>

        <div className="grid gap-3 text-center sm:grid-cols-3">
          <div className="rounded-lg border border-slate-300 bg-[#EFECE4] p-3.5 dark:border-slate-700 dark:bg-slate-900">
            <p className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {isAr ? 'صافي الطاقة المتاحة' : 'Net Available Capacity'}
            </p>
            <p
              className="mt-1 font-mono text-xl font-black text-slate-900 dark:text-slate-100"
              dir="ltr"
            >
              {net} hrs
            </p>
            <p
              className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400"
              dir="ltr"
            >
              {gross} − {deductions} hrs
            </p>
          </div>

          <div className="rounded-lg border border-slate-300 bg-[#EFECE4] p-3.5 dark:border-slate-700 dark:bg-slate-900">
            <p className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {isAr ? 'نسبة تحميل الجدول' : 'Schedule Load Ratio'}
            </p>
            <p
              className={`mt-1 font-mono text-xl font-black ${
                load === 100
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
              }`}
              dir="ltr"
            >
              {load}%
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
              {isAr ? 'المعيار: 100% من الصافي' : 'Benchmark: 100% of Net'}
            </p>
          </div>

          <div
            className={`rounded-lg border p-3.5 ${
              isSweetSpot
                ? 'border-emerald-500/70 bg-emerald-50 dark:bg-emerald-950/30'
                : isSandbag
                  ? 'border-violet-500/70 bg-violet-50 dark:bg-violet-950/30'
                  : good
                    ? 'border-teal-500/70 bg-teal-50 dark:bg-teal-950/30'
                    : 'border-amber-500/70 bg-amber-50 dark:bg-amber-950/30'
            }`}
          >
            <p className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
              {isAr ? 'الالتزام بالجدول' : 'Schedule Compliance'}
            </p>
            <p
              className={`mt-1 font-mono text-xl font-black ${
                isSweetSpot
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : isSandbag
                    ? 'text-violet-700 dark:text-violet-300'
                    : good
                      ? 'text-teal-700 dark:text-teal-300'
                      : 'text-amber-700 dark:text-amber-300'
              }`}
              dir="ltr"
            >
              {compliance.toFixed(1)}%
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
              {isAr ? 'النطاق الذهبي: 80%–90%' : 'Sweet Spot: 80%–90%'}
            </p>
          </div>
        </div>

        <div
          className={`rounded-lg border px-4 py-3 text-xs leading-relaxed ${
            isSandbag
              ? 'border-violet-400/70 bg-violet-50 text-violet-900 dark:border-violet-700 dark:bg-violet-950/40 dark:text-violet-100'
              : good
                ? 'border-emerald-400/70 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                : 'border-amber-400/70 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100'
          }`}
        >
          {isAr ? (
            <p>
              {load < 100
                ? `يوجد ${net - clampedScheduled} ساعة غير مجدولة؛ وفق قانون باركنسون يميل العمل إلى التمدد وملء أي فراغ متعمد قبل وقوع الطوارئ. `
                : 'الجدول محمّل بالكامل (100% من صافي الطاقة) وفق قاعدة Doc Palmer وSMRP. '}
              {breakIns > 0
                ? `دخول ${breakIns} ساعة طارئة أزاح ${displaced} ساعة مخططة إلى المتأخرات وخفّض الالتزام إلى ${compliance.toFixed(1)}%.`
                : 'عدم وجود طوارئ دخيلة يسمح بإنجاز كامل المجدول دون إزاحة.'}
            </p>
          ) : (
            <p>
              {load < 100
                ? `${net - clampedScheduled} net hours remain unscheduled; under Parkinson's Law, active work stretches to consume intentional slack before emergencies strike. `
                : "The schedule commits a full 100% of net capacity per Doc Palmer's and SMRP's rule. "}
              {breakIns > 0
                ? `${breakIns} break-in hours displaced ${displaced} planned hours into backlog, reducing compliance to ${compliance.toFixed(1)}%.`
                : 'Zero emergency break-ins keep the entire weekly plan intact.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
