import { useState } from 'react';

interface RimeLoudestVoiceVisualProps {
  lang?: 'ar' | 'en';
}

export default function RimeLoudestVoiceVisual({
  lang = 'ar',
}: RimeLoudestVoiceVisualProps) {
  const [mode, setMode] = useState<'loudest' | 'rime'>('rime');
  const isAr = lang === 'ar';
  const isRime = mode === 'rime';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              isRime ? 'bg-emerald-400' : 'bg-rose-400'
            }`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'RIME DISPATCH // مختبر فرز الأولويات ومكافحة الصوت الأعلى'
              : 'RIME DISPATCH // PRIORITY & BACKLOG LAB'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('loudest')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              !isRime
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'متلازمة الصوت الأعلى' : 'Loudest Voice Syndrome'}
          </button>
          <button
            type="button"
            onClick={() => setMode('rime')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              isRime
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'الفرز الرياضي بمؤشر RIME' : 'Objective RIME Ranking'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div
            className={`rounded-lg border p-4 ${
              isRime
                ? 'border-emerald-500/40 bg-emerald-500/10'
                : 'border-slate-700 bg-[#121922] opacity-70'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span
                className={
                  isRime ? 'text-emerald-400 font-bold' : 'text-slate-400'
                }
              >
                {isRime ? '#1 PRIORITY // EXECUTE NOW' : '#2 QUEUED // DELAYED'}
              </span>
              <span className="font-bold text-white">RIME = 9 × 8 = 72</span>
            </div>
            <div className="mt-2 text-base font-bold text-white">
              {isAr
                ? 'طلمبة الغلاية الرئيسية (صيانة وقائية)'
                : 'Main Boiler Pump (PM Task)'}
            </div>
            <div className="mt-1 text-xs text-slate-300">
              {isAr
                ? 'حرجية الأصل ECR = 9 × فئة العمل WCR = 8'
                : 'Asset Criticality ECR = 9 × Work Class WCR = 8'}
            </div>
          </div>

          <div
            className={`rounded-lg border p-4 ${
              !isRime
                ? 'border-rose-500/40 bg-rose-500/10'
                : 'border-slate-700 bg-[#121922] opacity-75'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span
                className={
                  !isRime ? 'text-rose-400 font-bold' : 'text-slate-400'
                }
              >
                {!isRime
                  ? '#1 BREAK-IN // MANAGER PRESSURE'
                  : '#4 DEFERRED // OVERHAUL'}
              </span>
              <span className="font-bold text-white">RIME = 2 × 3 = 6</span>
            </div>
            <div className="mt-2 text-base font-bold text-white">
              {isAr
                ? 'مكيف مكتب المدير (إصلاح تجميلي)'
                : 'Manager Office AC (Cosmetic Fix)'}
            </div>
            <div className="mt-1 text-xs text-slate-300">
              {isAr
                ? 'حرجية الأصل ECR = 2 × فئة العمل WCR = 3'
                : 'Asset Criticality ECR = 2 × Work Class WCR = 3'}
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 text-sm">
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-3">
            <div className="text-xs text-slate-400">
              {isAr ? 'التراكم بالأسابيع (Backlog)' : 'Backlog (Weeks)'}
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-sky-400">
              {isAr ? '4.0 أسابيع (صحي: 2–6)' : '4.0 Weeks (Target: 2–6)'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-3">
            <div className="text-xs text-slate-400">
              {isAr ? 'النسبة الاستباقية' : 'Proactive Ratio'}
            </div>
            <div
              className={`mt-1 font-mono text-lg font-bold ${isRime ? 'text-emerald-400' : 'text-rose-400'}`}
            >
              {isRime ? '85% Planned / 15% Emg' : '35% Planned / 65% Chaos'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-3">
            <div className="text-xs text-slate-400">
              {isAr ? 'حماية الجدول الأسبوعي' : 'Schedule Integrity'}
            </div>
            <div
              className={`mt-1 font-mono text-lg font-bold ${isRime ? 'text-emerald-400' : 'text-rose-400'}`}
            >
              {isRime
                ? isAr
                  ? 'مُحصَّن بالأرقام'
                  : 'Protected by RIME'
                : isAr
                  ? 'منتهَك بالضغوط'
                  : 'Broken by Politics'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
