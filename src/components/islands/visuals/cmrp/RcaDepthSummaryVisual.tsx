import { useId, useState } from 'react';

interface RcaDepthSummaryVisualProps {
  lang?: 'ar' | 'en';
}

interface DepthLevelItem {
  level: 1 | 2 | 3 | 4;
  titleAr: string;
  titleEn: string;
  tagAr: string;
  tagEn: string;
  questionAr: string;
  questionEn: string;
  exampleAr: string;
  exampleEn: string;
  impactAr: string;
  impactEn: string;
  eliminatesAr: string;
  eliminatesEn: string;
  riskPct: number;
  indentClass: string;
  accentHex: string;
  barHex: string;
  nodeBgClass: string;
  activeCardClass: string;
  idleCardClass: string;
  badgeClass: string;
  eliminatesPillClass: string;
  titleTextClass: string;
  iconBgClass: string;
  iconStrokeHex: string;
}

const DEPTH_LEVELS: DepthLevelItem[] = [
  {
    level: 1,
    titleAr: 'الطبقة 1 — معالجة العَرَض',
    titleEn: 'Level 1 — Symptom Fix',
    tagAr: 'Symptom Fix',
    tagEn: 'Quick Restart',
    questionAr: 'كيف أعيد التشغيل الآن؟',
    questionEn: 'How do I restart right now?',
    exampleAr: 'استبدال العمود والمحمل وإعادة التشغيل',
    exampleEn: 'Swap shaft & bearing and restart',
    impactAr: 'التكرار مضمون خلال أسابيع',
    impactEn: 'Repeat guaranteed within weeks',
    eliminatesAr: 'لا',
    eliminatesEn: 'No',
    riskPct: 95,
    indentClass: 'sm:ms-0',
    accentHex: '#be123c',
    barHex: '#e11d48',
    nodeBgClass: 'bg-rose-700 text-white border-rose-900',
    activeCardClass:
      'border-rose-600 bg-rose-50/90 shadow-md ring-1 ring-rose-500/40 dark:border-rose-500 dark:bg-rose-950/40',
    idleCardClass:
      'border-slate-300/90 bg-[#FBF9F4] hover:border-rose-400 dark:border-slate-700 dark:bg-slate-900/90 dark:hover:border-rose-600',
    badgeClass:
      'bg-rose-100 text-rose-900 border border-rose-300 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800',
    eliminatesPillClass:
      'bg-rose-900/90 text-rose-100 border border-rose-500/50',
    titleTextClass: 'text-rose-900 dark:text-rose-200',
    iconBgClass: 'bg-rose-100 dark:bg-rose-950/70',
    iconStrokeHex: '#be123c',
  },
  {
    level: 2,
    titleAr: 'الطبقة 2 — السبب المادي',
    titleEn: 'Level 2 — Physical Root',
    tagAr: 'Physical Root',
    tagEn: 'Hardware Damage',
    questionAr: 'ماذا انكسر فيزيائياً؟',
    questionEn: 'What broke physically?',
    exampleAr: 'قفل المحمل الخلفي بسبب جفاف الشحم',
    exampleEn: 'Rear bearing seized from grease starvation',
    impactAr: 'يشرح الآلية ولا يمنع التكرار',
    impactEn: 'Explains mechanism, does not stop repeats',
    eliminatesAr: 'لا',
    eliminatesEn: 'No',
    riskPct: 70,
    indentClass: 'sm:ms-6',
    accentHex: '#c2410c',
    barHex: '#ea580c',
    nodeBgClass: 'bg-orange-700 text-white border-orange-900',
    activeCardClass:
      'border-orange-600 bg-orange-50/90 shadow-md ring-1 ring-orange-500/40 dark:border-orange-500 dark:bg-orange-950/40',
    idleCardClass:
      'border-slate-300/90 bg-[#FBF9F4] hover:border-orange-400 dark:border-slate-700 dark:bg-slate-900/90 dark:hover:border-orange-600',
    badgeClass:
      'bg-orange-100 text-orange-900 border border-orange-300 dark:bg-orange-950/70 dark:text-orange-200 dark:border-orange-800',
    eliminatesPillClass:
      'bg-orange-900/90 text-orange-100 border border-orange-500/50',
    titleTextClass: 'text-orange-900 dark:text-orange-200',
    iconBgClass: 'bg-orange-100 dark:bg-orange-950/70',
    iconStrokeHex: '#c2410c',
  },
  {
    level: 3,
    titleAr: 'الطبقة 3 — السبب البشري',
    titleEn: 'Level 3 — Human Root',
    tagAr: 'Human Root',
    tagEn: 'Human Action',
    questionAr: 'ما الخطأ الذي وقع؟',
    questionEn: 'Which error occurred?',
    exampleAr: 'تخطي حلمة التشحيم المخفية خلف الواقي',
    exampleEn: 'Hidden grease fitting behind guard was skipped',
    impactAr: 'اللوم يبقي الفخ مفتوحاً',
    impactEn: 'Blame leaves the trap open',
    eliminatesAr: 'جزئي',
    eliminatesEn: 'Partial',
    riskPct: 50,
    indentClass: 'sm:ms-12',
    accentHex: '#b45309',
    barHex: '#d97706',
    nodeBgClass: 'bg-amber-700 text-white border-amber-900',
    activeCardClass:
      'border-amber-600 bg-amber-50/90 shadow-md ring-1 ring-amber-500/40 dark:border-amber-500 dark:bg-amber-950/40',
    idleCardClass:
      'border-slate-300/90 bg-[#FBF9F4] hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900/90 dark:hover:border-amber-600',
    badgeClass:
      'bg-amber-100 text-amber-900 border border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800',
    eliminatesPillClass:
      'bg-amber-900/90 text-amber-100 border border-amber-500/50',
    titleTextClass: 'text-amber-900 dark:text-amber-200',
    iconBgClass: 'bg-amber-100 dark:bg-amber-950/70',
    iconStrokeHex: '#b45309',
  },
  {
    level: 4,
    titleAr: 'الطبقة 4 — السبب الكامن',
    titleEn: 'Level 4 — Latent System Root',
    tagAr: 'Latent System Root',
    tagEn: 'Systemic Fix',
    questionAr: 'لماذا سمح النظام بالخطأ؟',
    questionEn: 'Why did the system allow the error?',
    exampleAr: 'غياب SOP مصوّرة وأداة ليزر ووصلة خارجية',
    exampleEn: 'Missing illustrated SOP, laser tool, and external lube line',
    impactAr: 'يمنع العطل عبر كل الورديات والمضخات',
    impactEn: 'Prevents recurrence plant-wide',
    eliminatesAr: 'نعم — دائم',
    eliminatesEn: 'Yes — Permanent',
    riskPct: 5,
    indentClass: 'sm:ms-[4.5rem]',
    accentHex: '#047857',
    barHex: '#10b981',
    nodeBgClass: 'bg-emerald-700 text-white border-emerald-900',
    activeCardClass:
      'border-emerald-600 bg-emerald-50/95 shadow-md ring-1 ring-emerald-500/40 dark:border-emerald-500 dark:bg-emerald-950/40',
    idleCardClass:
      'border-slate-300/90 bg-[#FBF9F4] hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900/90 dark:hover:border-emerald-600',
    badgeClass:
      'bg-emerald-100 text-emerald-900 border border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800',
    eliminatesPillClass:
      'bg-emerald-900/95 text-emerald-100 border border-emerald-500/60',
    titleTextClass: 'text-emerald-900 dark:text-emerald-200',
    iconBgClass: 'bg-emerald-100 dark:bg-emerald-950/70',
    iconStrokeHex: '#047857',
  },
];

function DepthIcon({
  level,
  stroke,
}: {
  level: 1 | 2 | 3 | 4;
  stroke: string;
}) {
  if (level === 1) {
    // Wrench / quick mechanical patch
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        style={{ direction: 'ltr' }}
        aria-hidden="true"
      >
        <path
          d="M14.7 6.3a4.5 4.5 0 0 0-5.85 5.85L4.5 16.5a2.12 2.12 0 1 0 3 3l4.35-4.35a4.5 4.5 0 0 0 5.85-5.85l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (level === 2) {
    // Cracked bearing ring
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        style={{ direction: 'ltr' }}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="8.2" stroke={stroke} strokeWidth="1.9" />
        <circle cx="12" cy="12" r="3.6" stroke={stroke} strokeWidth="1.6" />
        <path
          d="M14.2 4.1 12.6 7.8l1.6 1.1M9.2 15.6l-1.5 2.1 1.4 2.2"
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (level === 3) {
    // Operator with alert mark
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        style={{ direction: 'ltr' }}
        aria-hidden="true"
      >
        <circle cx="9.5" cy="8" r="3.1" stroke={stroke} strokeWidth="1.9" />
        <path
          d="M3.5 19c.4-3.3 2.8-5.4 6-5.4 3.2 0 5.6 2.1 6 5.4"
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M19 6.5v5.2M19 14.8h.01"
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  // Shield + check mark (systemic protection)
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      style={{ direction: 'ltr' }}
      aria-hidden="true"
    >
      <path
        d="M12 3.2 5 6.2v5.4c0 4.5 2.9 7.8 7 9.3 4.1-1.5 7-4.8 7-9.3V6.2l-7-3Z"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="m8.7 12.2 2.2 2.2 4.5-4.6"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function RcaDepthSummaryVisual({
  lang = 'ar',
}: RcaDepthSummaryVisualProps) {
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3 | 4>(4);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const spineGradId = `${uid}-spine`;
  const arrowGradId = `${uid}-arrow`;
  const active =
    DEPTH_LEVELS.find((item) => item.level === selectedLevel) ??
    DEPTH_LEVELS[3];

  const barMaxWidth = 228;
  const filledBarWidth = Math.max(
    12,
    Math.round((active.riskPct / 100) * barMaxWidth)
  );

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Header strip */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'سلّم عمق التحقيق الجذري: مقارنة خطر تكرار العطل عبر الطبقات الأربع (P-204)'
          : 'RCA Investigation Depth Ladder: Repeat-Failure Risk Across All Four Levels (P-204)'}
      </div>

      {/* Inner warm drafting canvas */}
      <div
        className="space-y-4 bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60"
        style={{
          backgroundImage:
            'radial-gradient(rgba(100,116,139,0.16) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      >
        {/* Top Compact High-Contrast Readout (#0f172a) */}
        <div className="rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-slate-100 shadow-sm">
          <div className="grid gap-3 md:grid-cols-12 md:items-center">
            {/* Depth Chevron Indicator */}
            <div className="md:col-span-4 flex items-center gap-3">
              <svg
                viewBox="0 0 112 36"
                className="h-9 w-28 shrink-0"
                style={{ direction: 'ltr' }}
                role="img"
                aria-label={
                  isAr
                    ? `عمق التحقيق ${active.level} من 4`
                    : `Investigation depth level ${active.level} of 4`
                }
              >
                <defs>
                  <linearGradient
                    id={arrowGradId}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#e11d48" />
                    <stop offset="35%" stopColor="#ea580c" />
                    <stop offset="68%" stopColor="#d97706" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
                {/* 4 progressive downward steps */}
                {[1, 2, 3, 4].map((step) => {
                  const x = 6 + (step - 1) * 24;
                  const y = 4 + (step - 1) * 6;
                  const isActive = step === active.level;
                  const isReached = step <= active.level;
                  const fill =
                    step === 1
                      ? '#e11d48'
                      : step === 2
                        ? '#ea580c'
                        : step === 3
                          ? '#d97706'
                          : '#10b981';
                  return (
                    <g key={step}>
                      <rect
                        x={x}
                        y={y}
                        width="19"
                        height={28 - (step - 1) * 5}
                        rx="3"
                        fill={isReached ? fill : '#1e293b'}
                        stroke={isActive ? '#f8fafc' : '#475569'}
                        strokeWidth={isActive ? 1.8 : 1}
                        opacity={isActive ? 1 : isReached ? 0.65 : 0.45}
                      />
                      <text
                        x={x + 9.5}
                        y={y + 11}
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="9"
                        fontWeight="800"
                        fontFamily="monospace"
                      >
                        {step}
                      </text>
                    </g>
                  );
                })}
                <path
                  d="M 103 6 L 103 28 M 99 24 L 103 29 L 107 24"
                  stroke={`url(#${arrowGradId})`}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>

              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-slate-300">
                  {isAr ? 'الطبقة المحددة' : 'Selected Depth'}
                </div>
                <div className="truncate text-sm font-extrabold text-white">
                  {isAr ? active.titleAr : active.titleEn}
                </div>
              </div>
            </div>

            {/* Repeat-Risk Meter SVG */}
            <div className="md:col-span-5 space-y-1">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-slate-300">
                  {isAr ? 'مؤشر خطر تكرار العطل' : 'Repeat-Failure Risk Meter'}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-sm font-extrabold"
                  style={{ color: active.barHex }}
                >
                  {active.riskPct}%
                </span>
              </div>
              <svg
                viewBox="0 0 240 20"
                className="h-5 w-full"
                style={{ direction: 'ltr' }}
                role="img"
                aria-label={
                  isAr
                    ? `نسبة خطر التكرار ${active.riskPct}%`
                    : `Repeat failure risk ${active.riskPct}%`
                }
              >
                <rect
                  x="6"
                  y="4"
                  width={barMaxWidth}
                  height="12"
                  rx="6"
                  fill="#1e293b"
                  stroke="#334155"
                  strokeWidth="1"
                />
                {/* Reference tick marks at 25%, 50%, 75% */}
                {[0.25, 0.5, 0.75].map((tick) => (
                  <line
                    key={tick}
                    x1={6 + barMaxWidth * tick}
                    y1="3"
                    x2={6 + barMaxWidth * tick}
                    y2="17"
                    stroke="#334155"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                ))}
                <rect
                  x="6"
                  y="4"
                  width={filledBarWidth}
                  height="12"
                  rx="6"
                  fill={active.barHex}
                  style={{
                    transition:
                      'width 320ms cubic-bezier(0.22, 1, 0.36, 1), fill 240ms ease',
                  }}
                  className="motion-reduce:transition-none"
                />
              </svg>
            </div>

            {/* Eliminates Future Failures Readout */}
            <div className="md:col-span-3 flex items-center justify-between gap-2 md:flex-col md:items-end md:gap-1">
              <span className="text-[11px] font-semibold text-slate-300">
                {isAr
                  ? 'هل يمنع التكرار نهائياً؟'
                  : 'Eliminates Future Failures?'}
              </span>
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-extrabold ${active.eliminatesPillClass}`}
              >
                {isAr ? active.eliminatesAr : active.eliminatesEn}
              </span>
            </div>
          </div>
        </div>

        {/* 4 Progressive Digging-Deeper Staircase Cards */}
        <div className="relative">
          {/* Vertical Spine Connecting All 4 Depth Levels */}
          <svg
            className="pointer-events-none hidden sm:block sm:absolute sm:top-4 sm:bottom-4 sm:w-4 start-2.5"
            viewBox="0 0 16 100"
            preserveAspectRatio="none"
            style={{ direction: 'ltr' }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={spineGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#be123c" />
                <stop offset="33%" stopColor="#c2410c" />
                <stop offset="66%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
            </defs>
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="100"
              stroke={`url(#${spineGradId})`}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-3">
            {DEPTH_LEVELS.map((item) => {
              const isSelected = item.level === selectedLevel;
              return (
                <div
                  key={item.level}
                  className="relative flex items-stretch gap-3"
                >
                  {/* Color-coded timeline node */}
                  <div className="hidden sm:flex w-9 shrink-0 items-center justify-center z-10">
                    <button
                      type="button"
                      onClick={() => setSelectedLevel(item.level)}
                      aria-label={isAr ? item.titleAr : item.titleEn}
                      className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold shadow-sm transition motion-reduce:transition-none ${item.nodeBgClass} ${
                        isSelected
                          ? 'scale-110 ring-2 ring-slate-900/30 dark:ring-white/40'
                          : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                      {item.level}
                    </button>
                  </div>

                  {/* Stepped depth card (always readable!) */}
                  <button
                    type="button"
                    onClick={() => setSelectedLevel(item.level)}
                    aria-pressed={isSelected}
                    className={`group flex-1 cursor-pointer rounded-lg border px-4 py-3 text-start transition motion-reduce:transition-none ${item.indentClass} ${
                      isSelected ? item.activeCardClass : item.idleCardClass
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-300/70 dark:border-slate-700 ${item.iconBgClass}`}
                        >
                          <DepthIcon
                            level={item.level}
                            stroke={item.iconStrokeHex}
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-sm font-extrabold ${item.titleTextClass}`}
                            >
                              {isAr ? item.titleAr : item.titleEn}
                            </span>
                            <span
                              dir="ltr"
                              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${item.badgeClass}`}
                            >
                              {isAr ? item.tagAr : item.tagEn}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                            {isAr ? item.questionAr : item.questionEn}
                          </p>
                        </div>
                      </div>

                      {/* Compact inline risk indicator */}
                      <div className="flex items-center gap-2 rounded-md border border-slate-300/80 bg-[#EFECE4] px-2.5 py-1 dark:border-slate-700 dark:bg-slate-800/90">
                        <span className="h-2 w-14 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700">
                          <span
                            className="block h-full rounded-full transition-all motion-reduce:transition-none"
                            style={{
                              width: `${item.riskPct}%`,
                              backgroundColor: item.barHex,
                            }}
                          />
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono text-xs font-extrabold text-slate-900 dark:text-slate-100"
                        >
                          {item.riskPct}%
                        </span>
                      </div>
                    </div>

                    {/* Details row: P-204 example + Impact badge */}
                    <div className="mt-2.5 flex flex-col gap-2 border-t border-slate-300/70 pt-2.5 text-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-700/80">
                      <p className="text-slate-800 dark:text-slate-200">
                        <span className="font-extrabold text-slate-900 dark:text-white">
                          {isAr ? 'مثال P-204: ' : 'P-204 Example: '}
                        </span>
                        {isAr ? item.exampleAr : item.exampleEn}
                      </p>
                      <span
                        className={`inline-flex shrink-0 items-center self-start rounded px-2 py-0.5 text-[11px] font-bold sm:self-auto ${item.badgeClass}`}
                      >
                        {isAr ? item.impactAr : item.impactEn}
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer caption */}
      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'نسب خطر التكرار توضيحية لمقارنة أثر عمق التحقيق: النزول من معالجة العَرَض إلى السبب الكامن يرفع الحماية إلى مستوى المصنع بأكمله.'
          : 'Illustrative repeat-risk benchmarks showing investigation leverage: descending from symptom repair to the latent root protects assets plant-wide.'}
      </figcaption>
    </figure>
  );
}
