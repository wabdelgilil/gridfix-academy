import { useState } from 'react';

interface CriticalityPlantVisualProps {
  lang?: 'ar' | 'en';
}

export default function CriticalityPlantVisual({
  lang = 'ar',
}: CriticalityPlantVisualProps) {
  const [tab, setTab] = useState<'redundancy' | 'priority'>('redundancy');
  const [hasStandby, setHasStandby] = useState(false);
  const [hasOilLeak, setHasOilLeak] = useState(true);
  const isAr = lang === 'ar';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      {/* Top engineering header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              tab === 'redundancy'
                ? hasStandby
                  ? 'bg-emerald-400'
                  : 'bg-rose-500'
                : hasOilLeak
                  ? 'bg-amber-400'
                  : 'bg-emerald-400'
            }`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'P&ID + CMMS // مختبر تحليل الحرجية والأولوية'
              : 'P&ID + CMMS // CRITICALITY & PRIORITY LAB'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('redundancy')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'redundancy'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? '1. أثر الازدواجية (P&ID)' : '1. Redundancy (P&ID)'}
          </button>
          <button
            type="button"
            onClick={() => setTab('priority')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'priority'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr
              ? '2. الحرجية مقابل الأولوية (CMMS)'
              : '2. Criticality vs Priority'}
          </button>
        </div>
      </div>

      {tab === 'redundancy' ? (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-bold text-white">
                {isAr
                  ? 'خط البسترة الحرج: نفس المضخة، سياق تشغيل مختلف'
                  : 'Critical Pasteurization Line: Same Pump, Different Context'}
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                {isAr
                  ? 'بدّل بين تشغيل مضخة واحدة وبين وجود مضخة احتياطية مركبة لمشاهدة تغيّر الفئة والمخزون والتكتيك.'
                  : 'Toggle between a single pump and an installed standby pump to see how tier, spares, and tactics change.'}
              </p>
            </div>

            <div className="flex rounded-lg border border-slate-700 bg-[#090d11] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setHasStandby(false)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  !hasStandby
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'بدون بديل (SPOF)' : 'No Standby (SPOF)'}
              </button>
              <button
                type="button"
                onClick={() => setHasStandby(true)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  hasStandby
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'مع بديل مركب (1+1)' : 'Installed Standby (1+1)'}
              </button>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* P&ID Schematic */}
            <div className="rounded-lg border border-slate-800 bg-[#090d12] p-4 lg:col-span-7">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>P&ID // LINE-PST-04</span>
                <span
                  className={hasStandby ? 'text-emerald-400' : 'text-rose-400'}
                >
                  {hasStandby
                    ? isAr
                      ? 'وضع: ازدواجية فعّالة 1+1'
                      : 'MODE: 1+1 REDUNDANT'
                    : isAr
                      ? 'وضع: نقطة فشل مفردة'
                      : 'MODE: SINGLE POINT OF FAILURE'}
                </span>
              </div>

              <svg
                viewBox="0 0 560 220"
                className="h-auto w-full"
                style={{ direction: 'ltr' }}
                aria-label="Pasteurization Line P&ID Schematic"
              >
                <defs>
                  <pattern
                    id="pidGrid"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="#1b2633"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="560" height="220" fill="url(#pidGrid)" rx="6" />

                {/* Tank */}
                <rect
                  x="20"
                  y="72"
                  width="64"
                  height="80"
                  rx="6"
                  fill="#17212c"
                  stroke="#64748b"
                  strokeWidth="2"
                />
                <rect
                  x="24"
                  y="102"
                  width="56"
                  height="46"
                  rx="3"
                  fill="#0284c7"
                  opacity="0.45"
                />
                <text
                  x="52"
                  y="94"
                  fill="#cbd5e1"
                  fontSize="11"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  TK-101
                </text>

                {/* Main pipe from tank */}
                <line
                  x1="84"
                  y1="112"
                  x2="155"
                  y2="112"
                  stroke="#38bdf8"
                  strokeWidth="4"
                />

                {/* Branch A (Top / Main) */}
                <path
                  d="M 155 112 L 155 62 L 245 62"
                  fill="none"
                  stroke={hasStandby ? '#38bdf8' : '#f43f5e'}
                  strokeWidth="4"
                />
                {/* Pump P-101A */}
                <circle
                  cx="280"
                  cy="62"
                  r="24"
                  fill="#131c26"
                  stroke={hasStandby ? '#38bdf8' : '#f43f5e'}
                  strokeWidth="3"
                />
                <polygon
                  points="272,50 296,62 272,74"
                  fill={hasStandby ? '#38bdf8' : '#f43f5e'}
                />
                <text
                  x="280"
                  y="28"
                  fill="#e2e8f0"
                  fontSize="11"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  P-101A (ACTIVE)
                </text>
                <path
                  d="M 304 62 L 405 62 L 405 112"
                  fill="none"
                  stroke={hasStandby ? '#38bdf8' : '#f43f5e'}
                  strokeWidth="4"
                />

                {/* Branch B (Standby) */}
                <path
                  d="M 155 112 L 155 164 L 245 164"
                  fill="none"
                  stroke={hasStandby ? '#10b981' : '#334155'}
                  strokeWidth={hasStandby ? '4' : '2'}
                  strokeDasharray={hasStandby ? undefined : '6 5'}
                />
                <circle
                  cx="280"
                  cy="164"
                  r="24"
                  fill="#131c26"
                  stroke={hasStandby ? '#10b981' : '#334155'}
                  strokeWidth={hasStandby ? '3' : '1.5'}
                  strokeDasharray={hasStandby ? undefined : '5 4'}
                />
                {hasStandby ? (
                  <>
                    <polygon points="272,152 296,164 272,176" fill="#10b981" />
                    <text
                      x="280"
                      y="204"
                      fill="#34d399"
                      fontSize="11"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      P-101B (STANDBY READY)
                    </text>
                  </>
                ) : (
                  <text
                    x="280"
                    y="168"
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    NO BACKUP
                  </text>
                )}
                <path
                  d="M 304 164 L 405 164 L 405 112"
                  fill="none"
                  stroke={hasStandby ? '#10b981' : '#334155'}
                  strokeWidth={hasStandby ? '4' : '2'}
                  strokeDasharray={hasStandby ? undefined : '6 5'}
                />

                {/* Heat Exchanger */}
                <line
                  x1="405"
                  y1="112"
                  x2="455"
                  y2="112"
                  stroke="#38bdf8"
                  strokeWidth="4"
                />
                <rect
                  x="455"
                  y="74"
                  width="84"
                  height="76"
                  rx="6"
                  fill="#17212c"
                  stroke="#64748b"
                  strokeWidth="2"
                />
                <path
                  d="M 467 96 L 527 96 L 467 112 L 527 112 L 467 128 L 527 128"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
                <text
                  x="497"
                  y="166"
                  fill="#cbd5e1"
                  fontSize="11"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  HX-201 LINE
                </text>
              </svg>
            </div>

            {/* Live Engineering Decision Panel */}
            <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-800 bg-[#121922] p-4 lg:col-span-5">
              <div>
                <div className="font-mono text-xs text-slate-400">
                  {isAr
                    ? 'التصنيف الناتج للمضخة P-101A'
                    : 'RESULTING TIER FOR P-101A'}
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <span
                    className={`rounded-md px-3 py-1 font-mono text-lg font-extrabold ${
                      hasStandby
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    }`}
                  >
                    {hasStandby ? 'TIER B' : 'TIER A'}
                  </span>
                  <span className="text-sm font-semibold text-slate-200">
                    {hasStandby
                      ? isAr
                        ? 'أصل أساسي ببديل'
                        : 'Essential with Standby'
                      : isAr
                        ? 'أصل حرج (توقف تام عند العطل)'
                        : 'Critical (Full Line Stoppage)'}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-slate-800 pt-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">
                    {isAr ? 'تكتيك الصيانة:' : 'Maintenance Tactic:'}
                  </span>
                  <span className="font-semibold text-white">
                    {hasStandby
                      ? isAr
                        ? 'PM دوري + فحص شهري'
                        : 'Periodic PM + Monthly Check'
                      : isAr
                        ? 'CBM بمجسات اهتزاز مستمرة'
                        : 'Online Continuous CBM'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">
                    {isAr ? 'سياسة قطع الغيار:' : 'Spares Policy:'}
                  </span>
                  <span className="font-semibold text-white">
                    {hasStandby
                      ? isAr
                        ? 'مخزون قياسي (Min/Max)'
                        : 'Standard Min/Max Stock'
                      : isAr
                        ? 'قطع تأمينية مخصصة (Insurance)'
                        : 'Dedicated Insurance Spares'}
                  </span>
                </div>
              </div>

              <div className="rounded-md border border-slate-700/70 bg-[#0b1016] p-3 text-xs leading-relaxed text-slate-300">
                {isAr
                  ? 'القاعدة: الحرجية صفة الوظيفة وسياق التشغيل، وليست صفة المعدن المصنوعة منه المضخة.'
                  : 'Principle: Criticality belongs to the function and operating context, not the metal of the pump.'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-bold text-white">
                {isAr
                  ? 'مروحة تهوية فرعية (فئة C): لماذا قفز أمر الشغل إلى أولوية طارئة؟'
                  : 'Auxiliary Exhaust Fan (Tier C): Why Did the Work Order Jump to P1?'}
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                {isAr
                  ? 'حرجية الأصل ثابتة بالتصميم، بينما أولوية أمر الشغل تتغير لحظياً حسب درجة الإلحاح والخطر.'
                  : 'Asset criticality is fixed by design, while work order priority shifts dynamically with urgency.'}
              </p>
            </div>

            <div className="flex rounded-lg border border-slate-700 bg-[#090d11] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setHasOilLeak(false)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  !hasOilLeak
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'تآكل عادي بدون خطر' : 'Normal Wear'}
              </button>
              <button
                type="button"
                onClick={() => setHasOilLeak(true)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  hasOilLeak
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr
                  ? 'تسرب زيت على الممر (EHS)'
                  : 'Oil Leak on Walkway (EHS)'}
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
              <div className="font-mono text-[11px] text-slate-400">
                {isAr
                  ? '1. حرجية الأصل (ثابتة)'
                  : '1. ASSET CRITICALITY (STATIC)'}
              </div>
              <div className="mt-2 text-2xl font-extrabold text-emerald-400">
                TIER C
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {isAr
                  ? 'لا تتغير لأن المروحة غير مؤثرة على خط الإنتاج الرئيسي.'
                  : 'Unchanged because the fan does not stop the main line.'}
              </p>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
              <div className="font-mono text-[11px] text-slate-400">
                {isAr ? '2. درجة الإلحاح اللحظي' : '2. MOMENTARY URGENCY'}
              </div>
              <div
                className={`mt-2 text-2xl font-extrabold ${
                  hasOilLeak ? 'text-rose-400' : 'text-sky-400'
                }`}
              >
                {hasOilLeak
                  ? isAr
                    ? 'حرج (سلامة EHS)'
                    : 'CRITICAL (EHS)'
                  : isAr
                    ? 'منخفض'
                    : 'LOW'}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {hasOilLeak
                  ? isAr
                    ? 'خطر انزلاق وإصابة فورية للفنيين في الممر.'
                    : 'Immediate slip and injury hazard on the technician walkway.'
                  : isAr
                    ? 'عطل تشغيلي بسيط لا يهدد السلامة أو الإنتاج.'
                    : 'Minor wear with no safety or production threat.'}
              </p>
            </div>

            <div
              className={`rounded-lg border p-4 ${
                hasOilLeak
                  ? 'border-rose-500/50 bg-rose-950/25'
                  : 'border-slate-800 bg-[#121922]'
              }`}
            >
              <div className="font-mono text-[11px] text-slate-400">
                {isAr
                  ? '3. أولوية أمر الشغل (ديناميكية)'
                  : '3. WORK ORDER PRIORITY (DYNAMIC)'}
              </div>
              <div
                className={`mt-2 text-2xl font-extrabold ${
                  hasOilLeak ? 'text-rose-400' : 'text-slate-200'
                }`}
              >
                {hasOilLeak ? 'P1 — URGENT' : 'P3 — ROUTINE'}
              </div>
              <p className="mt-1 text-xs text-slate-300">
                {hasOilLeak
                  ? isAr
                    ? 'تنفيذ فوري اليوم بسبب الإلحاح، دون رفع تصنيف المعدة نفسها!'
                    : 'Immediate dispatch today due to urgency, without changing asset tier!'
                  : isAr
                    ? 'يُجدول ضمن خطة الأسبوع الاعتيادية.'
                    : 'Scheduled within the standard weekly backlog.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
