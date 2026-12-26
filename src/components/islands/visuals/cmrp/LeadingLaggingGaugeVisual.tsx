import { useState } from 'react';

interface LeadingLaggingGaugeVisualProps {
  lang?: 'ar' | 'en';
}

export default function LeadingLaggingGaugeVisual({
  lang = 'ar',
}: LeadingLaggingGaugeVisualProps) {
  const [view, setView] = useState<'car' | 'plant'>('car');
  const isAr = lang === 'ar';
  const isCar = view === 'car';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 6.2 // تابلوه العربية vs لوحة قيادة المصنع'
              : 'FIG 6.2 // Car Dashboard vs Plant KPIs'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'إزاي تفهم الفرق بين المؤشر القيادي (Leading) والتأخيري (Lagging) في 5 ثواني؟'
              : 'Grasp Leading vs Lagging KPIs in 5 seconds'}
          </div>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setView('car')}
            className={`cursor-pointer rounded border px-3 py-1 text-xs font-bold transition ${
              isCar
                ? 'border-[#1482DB] bg-[#1482DB] text-white'
                : 'border-slate-400 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'تشبيه العربية' : 'Car Analogy'}
          </button>
          <button
            type="button"
            onClick={() => setView('plant')}
            className={`cursor-pointer rounded border px-3 py-1 text-xs font-bold transition ${
              !isCar
                ? 'border-[#D9480F] bg-[#D9480F] text-white'
                : 'border-slate-400 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'جوه المصنع' : 'In the Plant'}
          </button>
        </div>
      </div>

      <div className="grid gap-4 p-5 md:grid-cols-2">
        {/* Leading Side */}
        <div className="rounded-md border-2 border-teal-500/70 bg-[#F8F6F1] p-4 shadow-inner dark:bg-[#11151d]">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-teal-600 px-2 py-0.5 text-[11px] font-bold text-white">
              {isAr ? 'قيادي (Leading)' : 'LEADING'}
            </span>
            <span
              className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-400"
              dir="ltr"
            >
              {isCar ? 'WINDSHIELD & GAUGES' : 'INPUTS YOU CONTROL'}
            </span>
          </div>

          <svg
            width="280"
            height="120"
            viewBox="0 0 280 120"
            className="mx-auto h-auto w-full max-w-[280px]"
            style={{ direction: 'ltr' }}
            aria-label="Leading gauge"
          >
            <defs>
              <linearGradient
                id="llg-bezel"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="50%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <radialGradient id="llg-dial" cx="50%" cy="60%" r="55%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#020617" />
              </radialGradient>
            </defs>
            <circle
              cx="140"
              cy="76"
              r="62"
              fill="url(#llg-bezel)"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <circle cx="140" cy="76" r="54" fill="url(#llg-dial)" />
            <path
              d="M 96 86 A 46 46 0 0 1 184 86"
              fill="none"
              stroke="#334155"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 96 86 A 46 46 0 0 1 172 44"
              fill="none"
              stroke="#14b8a6"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <line
              x1="140"
              y1="76"
              x2="169"
              y2="48"
              stroke="#fef08a"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="140" cy="76" r="7" fill="url(#llg-bezel)" />
            <text
              x="140"
              y="106"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#5eead4"
            >
              {isCar ? 'FUEL & TEMP' : 'PM 96% • KITTING 92%'}
            </text>
          </svg>

          <p className="!mb-0 !mt-2 text-center text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {isCar
              ? isAr
                ? 'عداد البنزين والحرارة: بتبص عليه قدامك عشان تتصرف *قبل* ما العربية تقف في الطريق!'
                : 'Fuel & temp gauges: act *before* you stall on the highway!'
              : isAr
                ? 'الالتزام بالوقائية، مسارات الفحص (PdM)، التدريب، وتجهيز القطع (Kitting) — مدخلات بنحكمها اليوم!'
                : 'PM compliance, PdM routes, training, and kitting — inputs you control today!'}
          </p>
        </div>

        {/* Lagging Side */}
        <div className="rounded-md border-2 border-rose-500/70 bg-[#F8F6F1] p-4 shadow-inner dark:bg-[#11151d]">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white">
              {isAr ? 'تأخيري (Lagging)' : 'LAGGING'}
            </span>
            <span
              className="font-mono text-[11px] font-bold text-rose-700 dark:text-rose-400"
              dir="ltr"
            >
              {isCar ? 'REARVIEW MIRROR' : 'PAST OUTCOMES'}
            </span>
          </div>

          <svg
            width="280"
            height="120"
            viewBox="0 0 280 120"
            className="mx-auto h-auto w-full max-w-[280px]"
            style={{ direction: 'ltr' }}
            aria-label="Lagging rearview mirror"
          >
            <defs>
              <linearGradient
                id="llg-glass"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#090d14" />
              </linearGradient>
            </defs>
            <rect
              x="44"
              y="24"
              width="192"
              height="74"
              rx="18"
              fill="url(#llg-bezel)"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <rect
              x="52"
              y="32"
              width="176"
              height="58"
              rx="13"
              fill="url(#llg-glass)"
            />
            {/* Fading road behind */}
            <path
              d="M 106 90 L 130 42 H 150 L 174 90 Z"
              fill="#475569"
              opacity="0.55"
            />
            <line
              x1="140"
              y1="44"
              x2="140"
              y2="88"
              stroke="#f87171"
              strokeWidth="2.5"
              strokeDasharray="5 5"
            />
            <text
              x="140"
              y="72"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#fca5a5"
            >
              {isCar ? 'PAST MILES' : 'DOWNTIME • COST • MTTR'}
            </text>
          </svg>

          <p className="!mb-0 !mt-2 text-center text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {isCar
              ? isAr
                ? 'المراية الخلفية: بتوريك اللي عدّى خلاص — مستحيل تسوق بيها لوحدها أو تغيّر الماضي!'
                : 'Rearview mirror: shows only what is already behind you!'
              : isAr
                ? 'ساعات التوقف، التكلفة الإجمالية، معدل الحوادث، و MTTR — نتائج حصلت وانتهت!'
                : 'Unplanned downtime, total cost, safety incidents, and MTTR — past results!'}
          </p>
        </div>
      </div>
    </figure>
  );
}
