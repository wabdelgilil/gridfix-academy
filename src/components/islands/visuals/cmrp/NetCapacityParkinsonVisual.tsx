import { useState } from 'react';

interface NetCapacityParkinsonVisualProps {
  lang?: 'ar' | 'en';
}

export default function NetCapacityParkinsonVisual({
  lang = 'ar',
}: NetCapacityParkinsonVisualProps) {
  const [rule, setRule] = useState<'70' | '100'>('100');
  const isAr = lang === 'ar';
  const isFull = rule === '100';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${isFull ? 'bg-emerald-400' : 'bg-amber-400'}`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'SCHEDULING LAB // صافي الطاقة وقانون باركنسون'
              : 'SCHEDULING LAB // NET CAPACITY & PARKINSON LAW'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setRule('70')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              !isFull
                ? 'bg-amber-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr
              ? 'جدولة 70% (ترك فراغ للطوارئ)'
              : '70% Scheduled (Leave Buffer)'}
          </button>
          <button
            type="button"
            onClick={() => setRule('100')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              isFull
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr
              ? 'جدولة 100% من صافي الطاقة (330 س)'
              : '100% Net Capacity (330 hrs)'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="grid gap-3 sm:grid-cols-4 text-xs">
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-3">
            <div className="text-slate-400">
              {isAr ? 'إجمالي 10 فنيين × 40 س' : 'Gross (10 × 40 hrs)'}
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-200">
              400 hrs
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-3">
            <div className="text-slate-400">
              {isAr ? 'خصم إجازة/تدريب/اجتماعات' : 'Leave + Train + Meet'}
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-rose-400">
              -70 hrs
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-3">
            <div className="text-slate-400">
              {isAr ? 'صافي الطاقة المتاحة' : 'Net Available Capacity'}
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-sky-400">
              330 hrs
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-3">
            <div className="text-slate-400">
              {isAr ? 'الساعات المجدولة فعلياً' : 'Scheduled Hours'}
            </div>
            <div
              className={`mt-1 font-mono text-lg font-bold ${isFull ? 'text-emerald-400' : 'text-amber-400'}`}
            >
              {isFull ? '330 hrs (100%)' : '231 hrs (70%)'}
            </div>
          </div>
        </div>

        <div
          className={`rounded-lg border p-4 text-sm ${
            isFull
              ? 'border-emerald-500/40 bg-emerald-500/10'
              : 'border-amber-500/40 bg-amber-500/10'
          }`}
        >
          <div
            className={`font-bold ${isFull ? 'text-emerald-400' : 'text-amber-400'}`}
          >
            {isFull
              ? isAr
                ? 'معيار SMRP الصحيح: جدولة 100% من صافي الطاقة (330 ساعة)'
                : 'SMRP Standard: Schedule 100% of Net Capacity (330 hrs)'
              : isAr
                ? 'فخ قانون باركنسون: الـ 99 ساعة الفارغة تتبخر في التباطؤ!'
                : "Parkinson's Law Trap: The 99-hour buffer evaporates into slowdown!"}
          </div>
          <div className="mt-1 text-slate-200">
            {isFull
              ? isAr
                ? 'نملأ الـ 330 ساعة بأعمال جاهزة ومخصصة للفني بالاسم، وعند حدوث طارئ حقيقي نزيح عملاً منخفض الأولوية، لنحقق التزاماً بالجدول 80%–85%.'
                : 'Fill all 330 hours with ready work assigned by name. Displace low-priority work only if a real emergency occurs to achieve 80%–85% compliance.'
              : isAr
                ? 'العمل يتمدد تلقائياً ليملأ الوقت المتاح؛ لذا ترك فراغ احتياطي يخفض الإنتاجية ولا يحمي الجدول.'
                : 'Work expands to fill available time; leaving empty buffer lowers productivity instead of protecting the schedule.'}
          </div>
        </div>
      </div>
    </div>
  );
}
