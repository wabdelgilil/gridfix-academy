import { useState } from 'react';

interface WrenchTimeCalculatorProps {
  lang?: 'ar' | 'en';
}

export default function WrenchTimeCalculator({
  lang = 'ar',
}: WrenchTimeCalculatorProps) {
  const isAr = lang === 'ar';
  const [wrench, setWrench] = useState(150);
  const [travel, setTravel] = useState(80);
  const [waiting, setWaiting] = useState(150);
  const [meetings, setMeetings] = useState(40);

  const shift = 480;
  const allocated = wrench + travel + waiting + meetings;
  const balance = shift - allocated;
  const percent = Math.round((wrench / shift) * 100);
  const travelPct = Math.round((travel / shift) * 100);
  const waitingPct = Math.round((waiting / shift) * 100);
  const meetingsPct = Math.round((meetings / shift) * 100);
  const otherPct = Math.max(
    0,
    100 - percent - travelPct - waitingPct - meetingsPct
  );

  const worldClass = percent >= 55;
  const typical = percent >= 25 && percent <= 35;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'حاسبة زمن المفتاح — توزيع الوردية (480 دقيقة)'
            : 'Wrench Time Calculator — Shift Breakdown (480 min)'}
        </span>
        <span
          dir="ltr"
          className={`font-mono text-[11px] font-bold ${
            balance < 0
              ? 'text-rose-700 dark:text-rose-400'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {allocated} / {shift} min
        </span>
      </div>

      <div className="space-y-5 bg-[#FAF7F0] p-5 dark:bg-slate-950/70">
        {/* Stacked visual bar */}
        <div>
          <div className="flex h-6 w-full overflow-hidden rounded-full border border-[#D4CEC0] bg-[#E5E0D4] dark:border-slate-700 dark:bg-slate-800">
            <div
              style={{ width: `${Math.min(100, percent)}%` }}
              className="bg-emerald-600 transition-all duration-300 motion-reduce:transition-none"
              title={isAr ? 'العمل المباشر' : 'Hands-on'}
            />
            <div
              style={{ width: `${Math.min(100, waitingPct)}%` }}
              className="bg-amber-500 transition-all duration-300 motion-reduce:transition-none"
              title={isAr ? 'انتظار القطع والتصاريح' : 'Waiting'}
            />
            <div
              style={{ width: `${Math.min(100, travelPct)}%` }}
              className="bg-rose-500 transition-all duration-300 motion-reduce:transition-none"
              title={isAr ? 'التنقل' : 'Travel'}
            />
            <div
              style={{ width: `${Math.min(100, meetingsPct)}%` }}
              className="bg-slate-500 transition-all duration-300 motion-reduce:transition-none"
              title={isAr ? 'اجتماعات' : 'Meetings'}
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
              {isAr ? 'عمل مباشر' : 'Hands-on'}{' '}
              <span dir="ltr" className="font-mono font-bold">
                {percent}%
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              {isAr ? 'انتظار' : 'Waiting'}{' '}
              <span dir="ltr" className="font-mono font-bold">
                {waitingPct}%
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              {isAr ? 'تنقل' : 'Travel'}{' '}
              <span dir="ltr" className="font-mono font-bold">
                {travelPct}%
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
              {isAr ? 'اجتماعات' : 'Meetings'}{' '}
              <span dir="ltr" className="font-mono font-bold">
                {meetingsPct}%
              </span>
            </span>
            {balance > 0 && (
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D4CEC0] dark:bg-slate-600" />
                {isAr ? 'غير مخصص' : 'Unassigned'}{' '}
                <span dir="ltr" className="font-mono font-bold">
                  {otherPct}%
                </span>
              </span>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            <div className="flex items-center justify-between">
              <span>
                {isAr ? 'العمل المباشر على المعدة' : 'Hands-on Tool Time'}
              </span>
              <span dir="ltr" className="font-mono font-bold">
                {wrench} min
              </span>
            </div>
            <input
              type="range"
              min={60}
              max={350}
              step={10}
              value={wrench}
              onChange={(e) => setWrench(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-emerald-700 dark:accent-emerald-500"
            />
          </label>

          <label className="block space-y-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <div className="flex items-center justify-between">
              <span>
                {isAr ? 'انتظار القطع والتصاريح' : 'Parts & Permits Wait'}
              </span>
              <span dir="ltr" className="font-mono font-bold">
                {waiting} min
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={200}
              step={10}
              value={waiting}
              onChange={(e) => setWaiting(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-amber-600 dark:accent-amber-500"
            />
          </label>

          <label className="block space-y-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <div className="flex items-center justify-between">
              <span>{isAr ? 'التنقل داخل المصنع' : 'Walking & Travel'}</span>
              <span dir="ltr" className="font-mono font-bold">
                {travel} min
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={150}
              step={10}
              value={travel}
              onChange={(e) => setTravel(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-rose-600 dark:accent-rose-500"
            />
          </label>

          <label className="block space-y-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <div className="flex items-center justify-between">
              <span>{isAr ? 'اجتماعات وتنسيق' : 'Briefings & Meetings'}</span>
              <span dir="ltr" className="font-mono font-bold">
                {meetings} min
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={120}
              step={10}
              value={meetings}
              onChange={(e) => setMeetings(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-slate-600 dark:accent-slate-400"
            />
          </label>
        </div>

        <div
          className={`rounded-xl border p-4 text-sm ${
            balance < 0
              ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200'
              : worldClass
                ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                : 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
          }`}
        >
          <p className="font-bold">
            {isAr ? 'زمن المفتاح: ' : 'Wrench Time: '}
            <strong dir="ltr" className="font-mono">
              {percent}%
            </strong>
            {' — '}
            {balance < 0
              ? isAr
                ? 'مجموع الدقائق يتجاوز وردية 480 دقيقة، عدّل التوزيع.'
                : 'Total minutes exceed the 480-minute shift; rebalance the buckets.'
              : worldClass
                ? isAr
                  ? 'مستوى عالمي ممتاز (55% إلى 65%)'
                  : 'World-class tier (55%–65%)'
                : typical
                  ? isAr
                    ? 'مستوى تفاعلي معتاد (25% إلى 35%)'
                    : 'Typical reactive tier (25%–35%)'
                  : isAr
                    ? 'نطاق انتقالي — استهدف خفض الانتظار والتنقل.'
                    : 'Transitional tier — focus on trimming wait and travel.'}
          </p>
          <p className="mt-1 text-xs leading-relaxed opacity-90">
            {isAr
              ? 'تلميح تطبيقي: تقليص 60 دقيقة من انتظار القطع عبر التجهيز المسبق (Kitting) يرفع زمن المفتاح بنحو +12.5 نقطة مئوية فوراً دون زيادة عدد الفنيين.'
              : 'Practical rule: cutting 60 min of parts waiting through pre-kitting immediately lifts wrench time by +12.5 percentage points with the exact same crew.'}
          </p>
        </div>
      </div>
    </div>
  );
}
