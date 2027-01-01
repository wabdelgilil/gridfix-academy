import { useId, useState } from 'react';

interface ReactiveVsProactiveLensVisualProps {
  lang?: 'ar' | 'en';
}

const SCENARIOS = [
  {
    id: 'bearing',
    arTitle: 'تكرار عطل المحمل',
    enTitle: 'Repeat Bearing Failure',
    arPrompt: 'محمل مضخة تغذية يتعطل كل 6 أسابيع رغم استبداله بانتظام.',
    enPrompt:
      'A boiler feed pump bearing fails every 6 weeks despite regular swaps.',
    arReactive: 'زيادة مخزون المحامل وتوبيخ الفني وتكثيف الشحم يدوياً.',
    enReactive:
      'Stock more bearings, blame the technician, and add extra grease.',
    arProactive:
      'تنفيذ RCA ومحاذاة ليزرية وإعادة ضبط المراقبة بالاهتزاز (CBM).',
    enProactive:
      'Run RCA, execute laser alignment, and monitor via vibration CBM.',
  },
  {
    id: 'budget',
    arTitle: 'ضغط خفض الميزانية',
    enTitle: 'Budget Cut Pressure',
    arPrompt: 'الإدارة تطلب تقليص مصروفات الصيانة بنسبة 15% هذا الربع.',
    enPrompt:
      'Leadership asks to cut maintenance spending by 15% this quarter.',
    arReactive: 'شراء أرخص قطع غيار متاحة وتأجيل الصيانة الوقائية الحرجة.',
    enReactive: 'Buy the cheapest spare parts and defer critical PM tasks.',
    arProactive:
      'المقارنة بتكلفة دورة الحياة (LCC) وحماية الصيانة المخططة وتقليل الطوارئ.',
    enProactive:
      'Defend LCC value, protect planned work, and eliminate emergency overtime.',
  },
  {
    id: 'safety',
    arTitle: 'ضغط سرعة الإنتاج',
    enTitle: 'Production Speed Shortcut',
    arPrompt: 'رئيس الوردية يطلب تخطي قفل LOTO لمدة 10 دقائق للحاق بالطلبية.',
    enPrompt:
      'A shift lead asks to skip LOTO for 10 minutes to meet a shipment.',
    arReactive: 'الموافقة هذه المرة فقط بحضور مشرف لأن المهمة سريعة.',
    enReactive:
      'Allow it once with a supervisor watching because the fix is fast.',
    arProactive:
      'إيقاف العمل فوراً وتطبيق Safety Override — لا استثناء مع العزل.',
    enProactive:
      'Stop work immediately — Safety Override never permits bypassing LOTO.',
  },
];

export default function ReactiveVsProactiveLensVisual({
  lang = 'ar',
}: ReactiveVsProactiveLensVisualProps) {
  const isAr = lang === 'ar';
  const [lens, setLens] = useState<'reactive' | 'proactive'>('proactive');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const sc = SCENARIOS[scenarioIdx];
  const isPro = lens === 'proactive';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'عدستا العقلية — كيف يقرأ ممتحن SMRP نفس السيناريو؟'
            : 'Reactive vs. Proactive Mindset Glasses — Same Scenario, Two Verdicts'}
        </span>
        <div className="flex rounded-lg border border-slate-300 bg-[#FAF7F0] p-0.5 text-[11px] dark:border-slate-600 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setLens('reactive')}
            className={`rounded-md px-2.5 py-1 font-bold transition-colors motion-reduce:transition-none ${
              !isPro
                ? 'bg-rose-600 text-white'
                : 'text-slate-700 hover:bg-slate-200 dark:text-slate-300'
            }`}
          >
            {isAr ? 'عدسة تفاعلية' : 'Reactive Lens'}
          </button>
          <button
            type="button"
            onClick={() => setLens('proactive')}
            className={`rounded-md px-2.5 py-1 font-bold transition-colors motion-reduce:transition-none ${
              isPro
                ? 'bg-emerald-600 text-white'
                : 'text-slate-700 hover:bg-slate-200 dark:text-slate-300'
            }`}
          >
            {isAr ? 'عدسة SMRP الاستباقية' : 'Proactive Lens'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-6 dark:bg-slate-950/60">
        {/* Scenario Switcher */}
        <div className="mb-4 flex flex-wrap justify-center gap-2">
          {SCENARIOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setScenarioIdx(idx)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-colors motion-reduce:transition-none ${
                idx === scenarioIdx
                  ? 'bg-slate-800 text-white dark:bg-sky-600'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {idx + 1}. {isAr ? item.arTitle : item.enTitle}
            </button>
          ))}
        </div>

        <svg
          viewBox="0 0 680 230"
          className="mx-auto block w-full max-w-2xl"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'نظارة تفاعلية تقارن بين رؤية إطفاء الحرائق ورؤية الموثوقية الاستباقية'
              : 'Dual-lens spectacles comparing reactive firefighting against proactive SMRP reliability thinking'
          }
        >
          <defs>
            <radialGradient id={`${uid}-red`} cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#ffe4e6" />
              <stop offset="100%" stopColor="#fda4af" stopOpacity="0.6" />
            </radialGradient>
            <radialGradient id={`${uid}-green`} cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#d1fae5" />
              <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.58" />
            </radialGradient>
          </defs>

          {/* Left Temple Arm */}
          <path
            d="M 52 96 L 106 112"
            stroke="#334155"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Right Temple Arm */}
          <path
            d="M 628 96 L 574 112"
            stroke="#334155"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Nose Bridge */}
          <path
            d="M 304 112 Q 340 82 376 112"
            fill="none"
            stroke="#334155"
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* LEFT LENS — Reactive */}
          <g
            opacity={!isPro ? 1 : 0.42}
            className="transition-opacity duration-300 motion-reduce:transition-none cursor-pointer"
            onClick={() => setLens('reactive')}
          >
            <circle
              cx="206"
              cy="118"
              r="94"
              fill={`url(#${uid}-red)`}
              stroke={!isPro ? '#e11d48' : '#64748b'}
              strokeWidth={!isPro ? 8 : 5}
            />
            <path
              d="M 142 74 Q 170 46 218 52"
              fill="none"
              stroke="#ffffff"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.55"
            />
            <text
              x="206"
              y="88"
              textAnchor="middle"
              fontSize="13"
              fontWeight="800"
              fill="#9f1239"
            >
              {isAr ? 'تفاعلي' : 'REACTIVE'}
            </text>
            <text
              x="206"
              y="114"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#881337"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'إطفاء حرائق • لوم • ترقيع' : 'Firefighting • Blame'}
            </text>
            <text
              x="206"
              y="134"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#881337"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'أرخص قطعة • تشغيل أسرع' : 'Cheapest part • Rush'}
            </text>
            <rect
              x="160"
              y="152"
              width="92"
              height="22"
              rx="11"
              fill="#be123c"
            />
            <text
              x="206"
              y="167"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill="#ffffff"
            >
              WRONG ON EXAM
            </text>
          </g>

          {/* RIGHT LENS — Proactive */}
          <g
            opacity={isPro ? 1 : 0.42}
            className="transition-opacity duration-300 motion-reduce:transition-none cursor-pointer"
            onClick={() => setLens('proactive')}
          >
            <circle
              cx="474"
              cy="118"
              r="94"
              fill={`url(#${uid}-green)`}
              stroke={isPro ? '#059669' : '#64748b'}
              strokeWidth={isPro ? 8 : 5}
            />
            <path
              d="M 410 74 Q 438 46 486 52"
              fill="none"
              stroke="#ffffff"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.55"
            />
            <text
              x="474"
              y="88"
              textAnchor="middle"
              fontSize="13"
              fontWeight="800"
              fill="#065f46"
            >
              {isAr ? 'استباقي' : 'PROACTIVE'}
            </text>
            <text
              x="474"
              y="114"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#064e3b"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'RCA • LCC • سلامة أولاً' : 'RCA • LCC • Safety First'}
            </text>
            <text
              x="474"
              y="134"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#064e3b"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'CBM • تخطيط وجدولة' : 'CBM • Planned Work'}
            </text>
            <rect
              x="426"
              y="152"
              width="96"
              height="22"
              rx="11"
              fill="#047857"
            />
            <text
              x="474"
              y="167"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill="#ffffff"
            >
              RIGHT ON EXAM
            </text>
          </g>
        </svg>

        {/* Verdict Readout */}
        <div
          className={`mt-2 rounded-lg border px-4 py-3 text-xs sm:text-sm ${
            isPro
              ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100'
              : 'border-rose-300 bg-rose-50/80 text-rose-950 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-100'
          }`}
        >
          <div className="mb-1 text-[11px] font-bold uppercase tracking-wide opacity-80">
            {isAr ? 'الموقف الامتحاني:' : 'Exam Scenario:'}{' '}
            {isAr ? sc.arPrompt : sc.enPrompt}
          </div>
          <div className="font-bold">
            {isPro
              ? isAr
                ? `إجابة SMRP الاستباقية: ${sc.arProactive}`
                : `Proactive SMRP Choice: ${sc.enProactive}`
              : isAr
                ? `فخ العقلية التفاعلية (خطأ): ${sc.arReactive}`
                : `Reactive Trap (Wrong): ${sc.enReactive}`}
          </div>
        </div>
      </div>
    </figure>
  );
}
