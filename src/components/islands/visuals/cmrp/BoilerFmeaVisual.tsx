import { useState } from 'react';

interface BoilerFmeaVisualProps {
  lang?: 'ar' | 'en';
}

export default function BoilerFmeaVisual({
  lang = 'ar',
}: BoilerFmeaVisualProps) {
  const [tab, setTab] = useState<'rpn' | 'anatomy'>('rpn');
  const [selectedCase, setSelectedCase] = useState<'valve' | 'leak'>('valve');
  const isAr = lang === 'ar';
  const isValve = selectedCase === 'valve';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              tab === 'rpn'
                ? isValve
                  ? 'bg-rose-500'
                  : 'bg-emerald-400'
                : 'bg-sky-400'
            }`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'WORKSHOP // مختبر تشريح الأعطال وفخ RPN'
              : 'WORKSHOP // FAILURE DISSECTION & RPN TRAP LAB'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('rpn')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'rpn'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? '1. فخ RPN (60 مقابل 180)' : '1. RPN Trap (60 vs 180)'}
          </button>
          <button
            type="button"
            onClick={() => setTab('anatomy')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'anatomy'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? '2. تشريح النمط والسبب والأثر' : '2. Mode / Cause / Effect'}
          </button>
        </div>
      </div>

      {tab === 'rpn' ? (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-bold text-white">
                {isAr
                  ? 'أيهما تعالجه فوراً: RPN = 180 أم RPN = 60؟'
                  : 'Which Do You Fix First: RPN = 180 or RPN = 60?'}
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                {isAr
                  ? 'بدّل بين الحالتين لتشاهد كيف يخدع الرقم الإجمالي فرق الصيانة غير المدربة.'
                  : 'Switch between the two cases to see how the total score deceives untrained teams.'}
              </p>
            </div>

            <div className="flex rounded-lg border border-slate-700 bg-[#090d11] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSelectedCase('valve')}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  isValve
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr
                  ? 'صمام غلاية ملتصق (RPN=60)'
                  : 'Stuck Boiler Valve (RPN=60)'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedCase('leak')}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  !isValve
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'تسريب زيت خفيف (RPN=180)' : 'Light Oil Leak (RPN=180)'}
              </button>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Cutaway SVG */}
            <div className="rounded-lg border border-slate-800 bg-[#090d12] p-4 lg:col-span-6">
              <svg
                viewBox="0 0 420 230"
                className="h-auto w-full"
                style={{ direction: 'ltr' }}
                aria-label="Steam Boiler Safety Valve Cutaway"
              >
                <rect width="420" height="230" fill="#090d12" rx="6" />
                {isValve ? (
                  <>
                    {/* Boiler Vessel */}
                    <rect
                      x="36"
                      y="70"
                      width="170"
                      height="130"
                      rx="16"
                      fill="#18222f"
                      stroke="#f43f5e"
                      strokeWidth="3"
                    />
                    <rect
                      x="44"
                      y="135"
                      width="154"
                      height="57"
                      rx="8"
                      fill="#0284c7"
                      opacity="0.4"
                    />
                    <text
                      x="121"
                      y="112"
                      fill="#fda4af"
                      fontSize="13"
                      fontFamily="monospace"
                      textAnchor="middle"
                      fontWeight="700"
                    >
                      STEAM 18.5 BAR (OVERPRESSURE)
                    </text>
                    {/* Safety Valve Neck + Blocked Seat */}
                    <rect
                      x="103"
                      y="34"
                      width="36"
                      height="36"
                      fill="#334155"
                      stroke="#94a3b8"
                      strokeWidth="2"
                    />
                    <line
                      x1="103"
                      y1="52"
                      x2="139"
                      y2="52"
                      stroke="#f43f5e"
                      strokeWidth="6"
                    />
                    <text
                      x="275"
                      y="64"
                      fill="#fb7185"
                      fontSize="13"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      VALVE SEAT SEIZED!
                    </text>
                    <text
                      x="275"
                      y="92"
                      fill="#cbd5e1"
                      fontSize="12"
                      fontFamily="monospace"
                    >
                      S = 10 (LETHAL)
                    </text>
                    <text
                      x="275"
                      y="114"
                      fill="#94a3b8"
                      fontSize="12"
                      fontFamily="monospace"
                    >
                      O = 2 (RARE)
                    </text>
                    <text
                      x="275"
                      y="136"
                      fill="#94a3b8"
                      fontSize="12"
                      fontFamily="monospace"
                    >
                      D = 3 (DETECTABLE)
                    </text>
                    <rect
                      x="270"
                      y="152"
                      width="124"
                      height="34"
                      rx="6"
                      fill="#4c0519"
                      stroke="#f43f5e"
                      strokeWidth="1.5"
                    />
                    <text
                      x="332"
                      y="174"
                      fill="#fecdd3"
                      fontSize="14"
                      fontFamily="monospace"
                      textAnchor="middle"
                      fontWeight="800"
                    >
                      RPN = 60
                    </text>
                  </>
                ) : (
                  <>
                    {/* Drip Pan */}
                    <rect
                      x="42"
                      y="70"
                      width="160"
                      height="110"
                      rx="10"
                      fill="#18222f"
                      stroke="#10b981"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="70"
                      y="182"
                      width="104"
                      height="16"
                      rx="4"
                      fill="#f59e0b"
                      opacity="0.65"
                    />
                    <circle cx="122" cy="172" r="5" fill="#fbbf24" />
                    <text
                      x="122"
                      y="128"
                      fill="#6ee7b7"
                      fontSize="13"
                      fontFamily="monospace"
                      textAnchor="middle"
                      fontWeight="700"
                    >
                      MINOR LUBE WEEPING
                    </text>
                    <text
                      x="270"
                      y="64"
                      fill="#34d399"
                      fontSize="13"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      NO SAFETY THREAT
                    </text>
                    <text
                      x="270"
                      y="92"
                      fill="#cbd5e1"
                      fontSize="12"
                      fontFamily="monospace"
                    >
                      S = 3 (MINOR)
                    </text>
                    <text
                      x="270"
                      y="114"
                      fill="#cbd5e1"
                      fontSize="12"
                      fontFamily="monospace"
                    >
                      O = 10 (FREQUENT)
                    </text>
                    <text
                      x="270"
                      y="136"
                      fill="#cbd5e1"
                      fontSize="12"
                      fontFamily="monospace"
                    >
                      D = 6 (MODERATE)
                    </text>
                    <rect
                      x="266"
                      y="152"
                      width="128"
                      height="34"
                      rx="6"
                      fill="#064e3b"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                    <text
                      x="330"
                      y="174"
                      fill="#a7f3d0"
                      fontSize="14"
                      fontFamily="monospace"
                      textAnchor="middle"
                      fontWeight="800"
                    >
                      RPN = 180
                    </text>
                  </>
                )}
              </svg>
            </div>

            {/* Decision Verdict */}
            <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-800 bg-[#121922] p-4 lg:col-span-6">
              <div>
                <div className="font-mono text-xs text-slate-400">
                  {isAr
                    ? 'القرار الهندسي الصحيح'
                    : 'CORRECT ENGINEERING VERDICT'}
                </div>
                <div
                  className={`mt-2 inline-block rounded-md border px-3 py-1 font-mono text-sm font-extrabold ${
                    isValve
                      ? 'border-rose-500/40 bg-rose-500/20 text-rose-300'
                      : 'border-emerald-500/40 bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {isValve
                    ? isAr
                      ? 'أولوية قصوى فورية (S = 10)'
                      : 'IMMEDIATE PRIORITY #1 (S = 10)'
                    : isAr
                      ? 'أولوية ثانوية رغم ارتفاع RPN'
                      : 'SECONDARY PRIORITY DESPITE RPN=180'}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {isValve
                    ? isAr
                      ? 'رغم أن RPN = 60 رقم صغير، فإن الشدة = 10 تعني انفجار الغلاية وفقدان أرواح. يُفرز الجدول حسب أعلى شدة (9 أو 10) أولاً دائماً.'
                      : 'Even though RPN = 60 looks small, Severity = 10 means a lethal boiler explosion. Always sort by Severity 9 or 10 first.'
                    : isAr
                      ? 'رغم أن RPN = 180 أكبر بثلاث مرات، فإن الشدة = 3 فقط؛ لا يهدد الأرواح ولا يوقف خط الإنتاج، فيُعالج بعد البنود عالية الشدة.'
                      : 'Even though RPN = 180 is 3x higher, Severity = 3 threatens no lives and does not stop production, so it waits behind high-severity items.'}
                </p>
              </div>

              <div className="rounded-md border border-slate-700/70 bg-[#0b1016] p-3 text-xs text-slate-300">
                {isAr
                  ? 'ترتيب خفض الخطر: 1) خفض الشدة بإعادة التصميم ← 2) خفض الحدوث بتحسين المواد والتزييت ← 3) تحسين الكشف بمجسات CBM.'
                  : 'Risk reduction order: 1) Redesign for Severity → 2) Materials/lubrication for Occurrence → 3) CBM sensors for Detection.'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6">
          <h4 className="mb-4 text-base font-bold text-white">
            {isAr
              ? 'فكك العطل بدقة: لا تكتب الأثر أو السبب داخل خانة النمط!'
              : 'Dissect Precisely: Never Mix Cause or Effect into Failure Mode!'}
          </h4>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-sky-500/40 bg-[#121922] p-4">
              <div className="font-mono text-[11px] font-bold text-sky-400">
                1. FAILURE MODE // {isAr ? 'النمط (كيف؟)' : 'HOW?'}
              </div>
              <div className="mt-2 text-lg font-extrabold text-white">
                {isAr ? 'احتراق ملفات العضو الثابت' : 'Stator Winding Burnout'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {isAr
                  ? 'المظهر الفيزيائي المرصود على المكون نفسه (كسر، انسداد، تسريب، قصر).'
                  : 'The physical manifestation observed on the component itself.'}
              </p>
            </div>

            <div className="rounded-lg border border-amber-500/40 bg-[#121922] p-4">
              <div className="font-mono text-[11px] font-bold text-amber-400">
                2. FAILURE CAUSE // {isAr ? 'السبب (لماذا؟)' : 'WHY?'}
              </div>
              <div className="mt-2 text-lg font-extrabold text-white">
                {isAr
                  ? 'حمل زائد أو انسداد التبريد'
                  : 'Overload / Blocked Cooling'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {isAr
                  ? 'الجذر الفيزيائي أو التشغيلي الذي أدى لحدوث النمط.'
                  : 'The physical or human root that triggered the failure mode.'}
              </p>
            </div>

            <div className="rounded-lg border border-rose-500/40 bg-[#121922] p-4">
              <div className="font-mono text-[11px] font-bold text-rose-400">
                3. FAILURE EFFECT // {isAr ? 'الأثر (ماذا ترتب؟)' : 'IMPACT?'}
              </div>
              <div className="mt-2 text-sm font-bold text-white">
                {isAr
                  ? 'محلي: سخونة ← نظامي: توقف المضخة ← نهائي: خسارة $50k/ساعة'
                  : 'Local: Heat → System: Pump Stop → Final: $50k/hr Loss'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {isAr
                  ? 'يُقاس على ثلاثة مستويات لتحديد شدة السقوط (Severity).'
                  : 'Evaluated across three levels to score Severity accurately.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
