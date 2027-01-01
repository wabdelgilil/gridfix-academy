import { useState } from 'react';

interface OeeClockLossesVisualProps {
  lang?: 'ar' | 'en';
}

const SHIFT_MIN = 480; // 08:00 to 16:00 full shift
const LUNCH_MIN = 30; // Scheduled unpaid break, excluded from OEE
const PLANNED_MIN = SHIFT_MIN - LUNCH_MIN; // 450 min planned production time
const WORLD_CLASS_RATIO = 0.85;
const WORLD_CLASS_MIN = PLANNED_MIN * WORLD_CLASS_RATIO; // 382.5 min (exact 85% of 450)
const WORLD_CLASS_POS_PCT = (WORLD_CLASS_MIN / SHIFT_MIN) * 100; // 79.6875%
const WORLD_CLASS_ALLOWED_LOSS_MIN = PLANNED_MIN - WORLD_CLASS_MIN; // 67.5 min
const SEGMENT_LABEL_THRESHOLD_PCT = 9; // Show minute label inside segment only when width >= 9%

const SHIFT_HOURS = [
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
];

const LUNCH_HATCH_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(135deg, rgba(100,116,139,0.42) 0px, rgba(100,116,139,0.42) 5px, rgba(148,163,184,0.18) 5px, rgba(148,163,184,0.18) 10px)',
};

const ALLOWED_LOSS_HATCH_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(135deg, rgba(245,158,11,0.72) 0px, rgba(245,158,11,0.72) 6px, rgba(217,119,6,0.48) 6px, rgba(217,119,6,0.48) 12px)',
};

export default function OeeClockLossesVisual({
  lang = 'ar',
}: OeeClockLossesVisualProps) {
  const [availLoss, setAvailLoss] = useState(90);
  const [perfLoss, setPerfLoss] = useState(60);
  const [qualLoss, setQualLoss] = useState(18);
  const isAr = lang === 'ar';

  const clampedAvailLoss = Math.min(Math.max(0, availLoss), PLANNED_MIN);
  const runTime = Math.max(0, PLANNED_MIN - clampedAvailLoss);
  const clampedPerfLoss = Math.min(Math.max(0, perfLoss), runTime);
  const netTime = Math.max(0, runTime - clampedPerfLoss);
  const clampedQualLoss = Math.min(Math.max(0, qualLoss), netTime);
  const goodMin = Math.max(0, netTime - clampedQualLoss);

  const availPct = PLANNED_MIN > 0 ? (runTime / PLANNED_MIN) * 100 : 0;
  const perfPct = runTime > 0 ? (netTime / runTime) * 100 : 0;
  const qualPct = netTime > 0 ? (goodMin / netTime) * 100 : 0;
  const oeePct = (availPct / 100) * (perfPct / 100) * (qualPct / 100) * 100;
  const totalLoss = PLANNED_MIN - goodMin;

  const isWorldClass = oeePct >= 85;
  const isMidTier = oeePct >= 60 && oeePct < 85;
  const oeeColorClass = isWorldClass
    ? 'text-emerald-400'
    : isMidTier
      ? 'text-amber-400'
      : 'text-rose-400';

  const gapToWorldClass = Math.max(0, 383 - goodMin);
  const shareOfShift = (min: number) => (min / SHIFT_MIN) * 100;

  // Circular 8-hour shift ring geometry (r=68 inside 180x180 viewBox)
  const ringRadius = 68;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringSegments = (() => {
    const raw = [
      { id: 'good', min: goodMin, stroke: '#059669' },
      { id: 'qual', min: clampedQualLoss, stroke: '#db2777' },
      { id: 'perf', min: clampedPerfLoss, stroke: '#f59e0b' },
      { id: 'avail', min: clampedAvailLoss, stroke: '#f43f5e' },
      { id: 'lunch', min: LUNCH_MIN, stroke: '#94a3b8' },
    ];
    let offsetMin = 0;
    return raw.map((seg) => {
      const length = (seg.min / SHIFT_MIN) * ringCircumference;
      const offset = -(offsetMin / SHIFT_MIN) * ringCircumference;
      offsetMin += seg.min;
      return { ...seg, length, offset };
    });
  })();
  const ringCenterColor = isWorldClass
    ? '#34d399'
    : isMidTier
      ? '#fbbf24'
      : '#fb7185';

  const applyPreset = (a: number, p: number, q: number) => {
    setAvailLoss(a);
    setPerfLoss(p);
    setQualLoss(q);
  };

  const isBaselineActive =
    availLoss === 90 && perfLoss === 60 && qualLoss === 18;
  const isWorldClassPresetActive =
    availLoss === 45 && perfLoss === 20 && qualLoss === 2;

  const dominantFactor = (() => {
    if (totalLoss === 0) return null;
    const candidates = [
      {
        key: 'avail' as const,
        value: clampedAvailLoss,
        ar: 'خسائر الإتاحة (الأعطال وتبديل القوالب)',
        en: 'Availability losses (breakdowns & changeovers)',
      },
      {
        key: 'perf' as const,
        value: clampedPerfLoss,
        ar: 'خسائر الأداء (التوقفات الدقيقة وبطء السرعة)',
        en: 'Performance losses (minor stops & slow speed)',
      },
      {
        key: 'qual' as const,
        value: clampedQualLoss,
        ar: 'خسائر الجودة (الخردة وإحماء التشغيل)',
        en: 'Quality losses (scrap & startup rejects)',
      },
    ];
    candidates.sort((a, b) => b.value - a.value);
    return candidates[0];
  })();

  const shiftSegments = [
    {
      id: 'good',
      min: goodMin,
      className: 'bg-emerald-600 text-white',
      title: isAr
        ? `وقت إنتاج سليم: ${goodMin} دقيقة`
        : `Fully productive time: ${goodMin} min`,
    },
    {
      id: 'qual',
      min: clampedQualLoss,
      className: 'bg-pink-600 text-white',
      title: isAr
        ? `خردة وإحماء وعيوب: ${clampedQualLoss} دقيقة`
        : `Quality scrap & startup rejects: ${clampedQualLoss} min`,
    },
    {
      id: 'perf',
      min: clampedPerfLoss,
      className: 'bg-amber-500 text-slate-950',
      title: isAr
        ? `توقف دقيق وبطء سرعة: ${clampedPerfLoss} دقيقة`
        : `Performance micro-stops & slow speed: ${clampedPerfLoss} min`,
    },
    {
      id: 'avail',
      min: clampedAvailLoss,
      className: 'bg-rose-500 text-white',
      title: isAr
        ? `أعطال وتبديل قوالب: ${clampedAvailLoss} دقيقة`
        : `Availability breakdowns & changeovers: ${clampedAvailLoss} min`,
    },
    {
      id: 'lunch',
      min: LUNCH_MIN,
      className: 'bg-slate-400/50 text-slate-900 dark:text-slate-100',
      style: LUNCH_HATCH_STYLE,
      title: isAr
        ? 'استراحة غداء مخططة (مستبعدة من OEE): 30 دقيقة'
        : 'Planned lunch break (excluded from OEE): 30 min',
    },
  ];

  const legendItems = [
    {
      id: 'good',
      label: isAr ? 'إنتاج سليم فعلي' : 'Productive Time',
      min: goodMin,
      swatchClass: 'bg-emerald-600',
    },
    {
      id: 'qual',
      label: isAr ? 'خردة وعيوب جودة' : 'Quality Scrap',
      min: clampedQualLoss,
      swatchClass: 'bg-pink-600',
    },
    {
      id: 'perf',
      label: isAr ? 'توقف دقيق وبطء' : 'Speed & Minor Stops',
      min: clampedPerfLoss,
      swatchClass: 'bg-amber-500',
    },
    {
      id: 'avail',
      label: isAr ? 'أعطال وتبديل' : 'Breakdowns & Setup',
      min: clampedAvailLoss,
      swatchClass: 'bg-rose-500',
    },
    {
      id: 'lunch',
      label: isAr ? 'غداء مخطط (مستبعد)' : 'Planned Lunch (Excluded)',
      min: LUNCH_MIN,
      swatchClass: 'bg-slate-400/50 border border-slate-400',
      swatchStyle: LUNCH_HATCH_STYLE,
    },
  ];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الخط الزمني الحقيقي لوردية 8 ساعات (08:00 ← 16:00) ومقارنتها بالمعيار العالمي 85%'
            : 'Real 8-Hour Shift Timeline (08:00 → 16:00) vs World-Class 85%'}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset(90, 60, 18)}
            aria-pressed={isBaselineActive}
            className={`cursor-pointer rounded border px-2.5 py-1 text-[11px] font-bold transition-colors motion-reduce:transition-none ${
              isBaselineActive
                ? 'border-slate-700 bg-slate-800 text-white dark:border-slate-400 dark:bg-slate-200 dark:text-slate-900'
                : 'border-slate-400/70 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {isAr ? 'الخط المرجعي ' : 'Baseline '}
            <span dir="ltr" className="font-mono">
              63%
            </span>
          </button>
          <button
            type="button"
            onClick={() => applyPreset(45, 20, 2)}
            aria-pressed={isWorldClassPresetActive}
            className={`cursor-pointer rounded border px-2.5 py-1 text-[11px] font-bold transition-colors motion-reduce:transition-none ${
              isWorldClassPresetActive
                ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                : 'border-emerald-600/60 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-500/60 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:bg-emerald-900/60'
            }`}
          >
            {isAr ? 'عالمي ' : 'World-Class '}
            <span dir="ltr" className="font-mono">
              85%
            </span>
          </button>
        </div>
      </div>

      {/* Drafting paper workspace */}
      <div
        className="space-y-5 bg-[#F7F5F0] p-5 dark:bg-slate-950/60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      >
        {/* High-contrast compact dark KPI strip */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2.5 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الإتاحة (A)' : 'Availability (A)'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-base font-extrabold text-sky-400"
            >
              {availPct.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2.5 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الأداء (P)' : 'Performance (P)'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-base font-extrabold text-amber-400"
            >
              {perfPct.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2.5 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الجودة (Q)' : 'Quality (Q)'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-base font-extrabold text-pink-400"
            >
              {qualPct.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2.5 text-center">
            <div className="text-[11px] font-semibold text-slate-200">
              {isAr ? 'صافي OEE' : 'Net OEE'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-lg font-black ${oeeColorClass}`}
            >
              {oeePct.toFixed(1)}%
            </div>
          </div>
          <div className="col-span-2 rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2.5 text-center sm:col-span-1">
            <div className="text-[11px] font-semibold text-slate-200">
              {isAr ? 'الوقت الضائع' : 'Total Loss'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-base font-extrabold text-rose-300"
            >
              {totalLoss} min
            </div>
          </div>
        </div>

        {/* 8-Hour Shift Ring + Real Shift Timeline paired side-by-side */}
        <div className="rounded-xl border border-slate-300 bg-white/90 p-4 dark:border-slate-700 dark:bg-slate-900/90">
          <div className="grid items-center gap-5 lg:grid-cols-[206px_1fr]">
            {/* Crisp Circular 8-Hour Shift Ring (NO needle, pure center % readout) */}
            <div className="flex flex-col items-center">
              <div className="relative h-[180px] w-[180px]">
                <svg
                  width="180"
                  height="180"
                  viewBox="0 0 180 180"
                  className="h-full w-full"
                  style={{ direction: 'ltr' }}
                  role="img"
                  aria-label={
                    isAr
                      ? `حلقة وردية 8 ساعات: OEE ${oeePct.toFixed(1)}%، إنتاج سليم ${goodMin} دقيقة، خردة ${clampedQualLoss}، بطء ${clampedPerfLoss}، أعطال ${clampedAvailLoss}، غداء 30`
                      : `8-hour shift ring: OEE ${oeePct.toFixed(1)}%, productive ${goodMin} min, scrap ${clampedQualLoss}, slow ${clampedPerfLoss}, breakdowns ${clampedAvailLoss}, lunch 30`
                  }
                >
                  {/* Subtle outer 8-hour tick marks (one per hour) */}
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((hr) => {
                    const angle = (hr * 45 - 90) * (Math.PI / 180);
                    const x1 = 90 + Math.cos(angle) * 81;
                    const y1 = 90 + Math.sin(angle) * 81;
                    const x2 = 90 + Math.cos(angle) * 86;
                    const y2 = 90 + Math.sin(angle) * 86;
                    return (
                      <line
                        key={hr}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={hr === 0 ? '#059669' : '#94a3b8'}
                        strokeWidth={hr === 0 ? 2.4 : 1.4}
                        strokeLinecap="round"
                      />
                    );
                  })}

                  {/* Background track */}
                  <circle
                    cx="90"
                    cy="90"
                    r={ringRadius}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="22"
                  />

                  {/* Dynamic carved slices around the 8-hour shift ring */}
                  <g
                    style={{
                      transform: 'rotate(-90deg)',
                      transformBox: 'view-box',
                      transformOrigin: '90px 90px',
                    }}
                  >
                    {ringSegments.map((seg) =>
                      seg.min > 0 ? (
                        <circle
                          key={seg.id}
                          cx="90"
                          cy="90"
                          r={ringRadius}
                          fill="none"
                          stroke={seg.stroke}
                          strokeWidth="22"
                          strokeDasharray={`${seg.length} ${ringCircumference}`}
                          strokeDashoffset={seg.offset}
                          className="transition-all duration-300 motion-reduce:transition-none"
                        />
                      ) : null
                    )}
                  </g>

                  {/* Crisp dark instrument core (zero needle crossing text) */}
                  <circle
                    cx="90"
                    cy="90"
                    r="50"
                    fill="#0f172a"
                    stroke="#334155"
                    strokeWidth="1.5"
                  />
                  <text
                    x="90"
                    y="72"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#cbd5e1"
                  >
                    OEE
                  </text>
                  <text
                    x="90"
                    y="100"
                    textAnchor="middle"
                    fontSize="26"
                    fontWeight="900"
                    fill={ringCenterColor}
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {oeePct.toFixed(0)}%
                  </text>
                  <text
                    x="90"
                    y="119"
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="700"
                    fill="#cbd5e1"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {goodMin}/450m
                  </text>
                </svg>
              </div>
              <div className="mt-1.5 text-center text-[11px] font-bold text-slate-700 dark:text-slate-300">
                {isAr
                  ? 'حلقة الوردية (8 ساعات)'
                  : '8-Hour Shift Ring (480 min)'}
              </div>
            </div>

            {/* Real 8-Hour Shift Timeline (forced LTR so time always flows left -> right) */}
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {isAr
                    ? 'المحور الزمني للوردية (480 دقيقة إجمالي = 450 مخططة + 30 غداء)'
                    : 'Shift Timeline Axis (480 min total = 450 planned + 30 lunch)'}
                </span>
                <span
                  dir="ltr"
                  className="rounded border border-emerald-600/50 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/60 dark:text-emerald-300"
                >
                  85% = 383 min
                </span>
              </div>

              <div dir="ltr" className="relative pt-1">
                {/* Hour ruler ticks */}
                <div className="mb-1.5 flex items-end justify-between font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300">
                  {SHIFT_HOURS.map((hour) => (
                    <div key={hour} className="flex flex-col items-center">
                      <span>{hour}</span>
                      <span className="mt-0.5 h-2 w-px bg-slate-400 dark:bg-slate-500" />
                    </div>
                  ))}
                </div>

                {/* Bars wrapper with shared dashed vertical 85% reference line */}
                <div className="relative space-y-3">
                  {/* Dashed vertical emerald reference line across BOTH bars */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1 bottom-0 z-10 border-l-2 border-dashed border-emerald-600 dark:border-emerald-400"
                    style={{ left: `${WORLD_CLASS_POS_PCT}%` }}
                  >
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-600 bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white shadow-sm">
                      85%
                    </span>
                  </div>

                  {/* Bar 1: Your Shift Now */}
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                      <span
                        dir={isAr ? 'rtl' : 'ltr'}
                        className="text-slate-800 dark:text-slate-100"
                      >
                        {isAr ? 'وردية مصنعك الآن' : 'Your Shift Now'}
                      </span>
                      <span className="font-mono text-slate-600 dark:text-slate-300">
                        {goodMin} / 450 min ({oeePct.toFixed(1)}%)
                      </span>
                    </div>
                    <div
                      className="flex h-14 w-full overflow-hidden rounded-lg border border-slate-400/70 bg-slate-200 dark:border-slate-600 dark:bg-slate-800"
                      role="img"
                      aria-label={
                        isAr
                          ? `توزيع وردية مصنعك: ${goodMin} دقيقة إنتاج سليم، ${clampedQualLoss} خردة، ${clampedPerfLoss} بطء وتوقف دقيق، ${clampedAvailLoss} أعطال وتبديل، 30 غداء مخطط`
                          : `Your shift breakdown: ${goodMin} min productive, ${clampedQualLoss} min scrap, ${clampedPerfLoss} min speed loss, ${clampedAvailLoss} min breakdowns, 30 min lunch`
                      }
                    >
                      {shiftSegments.map((seg) => {
                        const widthPct = shareOfShift(seg.min);
                        if (seg.min <= 0) return null;
                        const showText =
                          widthPct >= SEGMENT_LABEL_THRESHOLD_PCT;
                        return (
                          <div
                            key={seg.id}
                            title={seg.title}
                            style={{ width: `${widthPct}%`, ...seg.style }}
                            className={`flex h-full items-center justify-center overflow-hidden border-r border-white/25 font-mono text-xs font-extrabold transition-all duration-300 last:border-r-0 motion-reduce:transition-none ${seg.className}`}
                          >
                            {showText && (
                              <span className="whitespace-nowrap px-1 drop-shadow-sm">
                                {seg.min} min
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bar 2: World-Class 85% Reference */}
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                      <span
                        dir={isAr ? 'rtl' : 'ltr'}
                        className="text-emerald-800 dark:text-emerald-300"
                      >
                        {isAr ? 'المعيار العالمي 85%' : 'World-Class 85%'}
                      </span>
                      <span className="font-mono text-emerald-800 dark:text-emerald-300">
                        383 / 450 min (85.0%)
                      </span>
                    </div>
                    <div className="flex h-11 w-full overflow-hidden rounded-lg border border-emerald-700/40 bg-slate-200 dark:border-emerald-500/40 dark:bg-slate-800">
                      <div
                        style={{ width: `${WORLD_CLASS_POS_PCT}%` }}
                        className="flex h-full items-center justify-center overflow-hidden border-r border-white/25 bg-emerald-600/90 font-mono text-xs font-extrabold text-white"
                        title={
                          isAr
                            ? 'إنتاج سليم مستهدف: 383 دقيقة'
                            : 'Target productive time: 383 min'
                        }
                      >
                        <span className="whitespace-nowrap px-1">383 min</span>
                      </div>
                      <div
                        style={{
                          width: `${shareOfShift(WORLD_CLASS_ALLOWED_LOSS_MIN)}%`,
                          ...ALLOWED_LOSS_HATCH_STYLE,
                        }}
                        className="flex h-full items-center justify-center overflow-hidden border-r border-white/25 font-mono text-[11px] font-extrabold text-slate-950"
                        title={
                          isAr
                            ? 'الحد الأقصى للخسائر المسموحة عالمياً: 67 دقيقة'
                            : 'World-class allowed losses: 67 min'
                        }
                      >
                        <span className="whitespace-nowrap px-1">67 min</span>
                      </div>
                      <div
                        style={{
                          width: `${shareOfShift(LUNCH_MIN)}%`,
                          ...LUNCH_HATCH_STYLE,
                        }}
                        className="flex h-full items-center justify-center overflow-hidden"
                        title={
                          isAr
                            ? 'استراحة غداء مخططة: 30 دقيقة'
                            : 'Planned lunch: 30 min'
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recoverable Opportunity Pill */}
          <div className="mt-4 flex justify-center">
            {goodMin < 383 ? (
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-amber-500/60 bg-amber-50 px-4 py-1.5 text-xs font-bold text-amber-950 dark:border-amber-500/50 dark:bg-amber-950/50 dark:text-amber-200">
                <span>
                  {isAr
                    ? 'فرصة الاسترداد للوصول للمعيار العالمي في كل وردية:'
                    : 'Recoverable opportunity to reach World-Class every shift:'}
                </span>
                <span
                  dir="ltr"
                  className="rounded bg-amber-200/80 px-2 py-0.5 font-mono font-black text-amber-950 dark:bg-amber-800/70 dark:text-amber-100"
                >
                  +{gapToWorldClass} min
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/60 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-900 dark:border-emerald-500/60 dark:bg-emerald-950/60 dark:text-emerald-200">
                <span>
                  {isAr
                    ? 'أداء عالمي — فوق خط 85%'
                    : 'World-Class Performance — Above 85% Line'}
                </span>
                <span dir="ltr" className="font-mono font-black">
                  ({goodMin} / 450 min)
                </span>
              </div>
            )}
          </div>

          {/* Clean HTML Legend Row */}
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3.5 text-[11px] sm:grid-cols-3 lg:grid-cols-5 dark:border-slate-700">
            {legendItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-2 rounded-md border border-slate-200/80 bg-[#F7F5F0] px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800/60"
              >
                <span
                  className={`h-3 w-3 shrink-0 rounded-sm ${item.swatchClass}`}
                  style={item.swatchStyle}
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-bold text-slate-800 dark:text-slate-100">
                    {item.label}
                  </div>
                  <div
                    dir="ltr"
                    className="font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300"
                  >
                    {item.min} min
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Interactive Loss Sliders */}
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="text-rose-800 dark:text-rose-300">
                {isAr ? 'أعطال وتبديل قوالب' : 'Breakdowns & Changeovers'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-[11px] font-extrabold text-rose-700 dark:text-rose-300"
              >
                {clampedAvailLoss} min
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={180}
              value={availLoss}
              onChange={(e) => setAvailLoss(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-rose-600"
            />
          </label>

          <label className="rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="text-amber-800 dark:text-amber-300">
                {isAr ? 'توقف دقيق وبطء سرعة' : 'Micro-Stops & Slow Speed'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-[11px] font-extrabold text-amber-700 dark:text-amber-300"
              >
                {clampedPerfLoss} min
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={140}
              value={perfLoss}
              onChange={(e) => setPerfLoss(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-amber-600"
            />
          </label>

          <label className="rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="text-pink-800 dark:text-pink-300">
                {isAr ? 'خردة وإحماء وعيوب' : 'Scrap & Startup Rejects'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-[11px] font-extrabold text-pink-700 dark:text-pink-300"
              >
                {clampedQualLoss} min
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={80}
              value={qualLoss}
              onChange={(e) => setQualLoss(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-pink-600"
            />
          </label>
        </div>
      </div>

      {/* Bottom 1-line engineering status bar */}
      <div className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
        {dominantFactor ? (
          <span>
            {isAr ? 'أكبر مؤثر سلبي حالياً: ' : 'Primary OEE drag: '}
            <strong className="font-extrabold">
              {isAr ? dominantFactor.ar : dominantFactor.en}
            </strong>
            {' — '}
            <span dir="ltr" className="font-mono font-bold">
              {dominantFactor.value} min (
              {((dominantFactor.value / totalLoss) * 100).toFixed(0)}%)
            </span>
            {isAr ? ' من إجمالي خسائر الوردية.' : ' of total shift losses.'}
          </span>
        ) : (
          <span>
            {isAr
              ? 'صفر خسائر مسجّلة خلال 450 دقيقة المخططة للإنتاج.'
              : 'Zero recorded losses across the 450-minute planned window.'}
          </span>
        )}
      </div>
    </figure>
  );
}
