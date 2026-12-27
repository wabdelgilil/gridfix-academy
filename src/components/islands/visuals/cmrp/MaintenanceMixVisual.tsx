import { useId, useState } from 'react';

interface MaintenanceMixVisualProps {
  lang?: 'ar' | 'en';
}

type TacticKey = 'cbm' | 'pm' | 'proactive' | 'rtf';

interface TacticSlice {
  key: TacticKey;
  labelAr: string;
  labelEn: string;
  shortTag: string;
  worldClassPct: number;
  reactivePct: number;
  color: string;
  colorDark: string;
  betaRuleAr: string;
  betaRuleEn: string;
  assetsAr: string;
  assetsEn: string;
  whyAr: string;
  whyEn: string;
}

const SLICES: TacticSlice[] = [
  {
    key: 'cbm',
    labelAr: 'صيانة مشروطة وتنبؤية (CBM / PdM)',
    labelEn: 'Condition-Based / Predictive (CBM)',
    shortTag: 'CBM',
    worldClassPct: 50,
    reactivePct: 10,
    color: '#0284c7',
    colorDark: '#0c4a6e',
    betaRuleAr: 'β ≤ 1 أو تآكل مبكر (1 < β < 2.5) للأصول الحرجة (Class A & B)',
    betaRuleEn:
      'β ≤ 1 or early wear (1 < β < 2.5) on Critical Assets (Class A & B)',
    assetsAr: 'محركات كهربائية، توربينات، مضخات طرد مركزي، ضواغط، محولات.',
    assetsEn:
      'Electric motors, turbines, centrifugal pumps, compressors, transformers.',
    whyAr:
      'لأن 89% من الأعطال عشوائية، المراقبة بالاهتزاز والحرارة والزيت والموجات فوق الصوتية تحمي الأصل دون فكه.',
    whyEn:
      'Because 89% of failures are random, vibration, thermography, oil, and ultrasound protect assets without invasive teardown.',
  },
  {
    key: 'pm',
    labelAr: 'صيانة وقائية بالزمن (Time-Based PM)',
    labelEn: 'Time-Based Preventive (PM)',
    shortTag: 'PM',
    worldClassPct: 25,
    reactivePct: 30,
    color: '#0d9488',
    colorDark: '#134e4a',
    betaRuleAr:
      'فقط عندما β > 1 بوضوح (خصوصاً β ≥ 2.5) + مهام التزييت والنظافة والاختبار',
    betaRuleEn:
      'Strictly where β > 1 (especially β ≥ 2.5) + lubrication & proof tests',
    assetsAr:
      'بطانات الفرامل، الفلاتر، السيور الاحتكاكية، بطانات الكسارات، اختبارات صمامات الأمان (FFT).',
    assetsEn:
      'Brake linings, filters, friction belts, crusher liners, safety-valve failure-finding tests (FFT).',
    whyAr:
      'هنا فقط يوجد عمر تقادم حقيقي يمكن التنبؤ به؛ الاستبدال قبل عمر B10 يمنع الانهيار الحتمي.',
    whyEn:
      'Only here does a true wear-out cliff exist; replacing before B10 life prevents inevitable failure.',
  },
  {
    key: 'proactive',
    labelAr: 'صيانة استباقية ودقيقة (Proactive / Precision)',
    labelEn: 'Proactive & Precision Maintenance',
    shortTag: 'PRO',
    worldClassPct: 15,
    reactivePct: 5,
    color: '#7c3aed',
    colorDark: '#4c1d95',
    betaRuleAr:
      'عندما β < 1 (وفيات الرضع) أو لتكرار الأعطال المزمنة (Bad Actors)',
    betaRuleEn:
      'When β < 1 (Infant Mortality) or eliminating chronic Bad Actors',
    assetsAr:
      'المحاذاة الليزرية، الاتزان الديناميكي، ضبط عزم الربط، ترشيح الزيت، وتحليل RCA.',
    assetsEn:
      'Laser alignment, dynamic balancing, precision torque, oil filtration, and RCA redesigns.',
    whyAr:
      'تقتلع جذور وفيات الرضع وتمدّ العمر المميز (η) للمعدة بدل مجرد إصلاح نفس العطل مراراً.',
    whyEn:
      'Eliminates infant-mortality root causes and extends characteristic life (η) instead of repeating the same repair.',
  },
  {
    key: 'rtf',
    labelAr: 'تشغيل مدروس حتى العطل (Deliberate RTF)',
    labelEn: 'Deliberate Run-to-Failure (RTF)',
    shortTag: 'RTF',
    worldClassPct: 10,
    reactivePct: 55,
    color: '#e11d48',
    colorDark: '#881337',
    betaRuleAr:
      'β = 1 للأصول غير الحرجة (Class C) منخفضة التكلفة وبدون أثر سلامة',
    betaRuleEn:
      'β = 1 on non-critical Class C assets with zero safety or production impact',
    assetsAr:
      'مراوح التهوية البسيطة، مصابيح الممرات، مضخات الصرف الثانوية غير الحرجة.',
    assetsEn:
      'Simple exhaust fans, hallway lighting, non-critical secondary sump pumps.',
    whyAr:
      'قرار اقتصادي واعٍ (وليس إهمالاً!) يوفّر وقت الفنيين لتوجيهه إلى الأصول الحرجة.',
    whyEn:
      'A conscious economic choice (not neglect!) that frees craft hours for critical plant equipment.',
  },
];

export default function MaintenanceMixVisual({
  lang = 'ar',
}: MaintenanceMixVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [mode, setMode] = useState<'worldclass' | 'reactive'>('worldclass');
  const [selected, setSelected] = useState<TacticKey>('cbm');
  const isAr = lang === 'ar';

  const activeSlice = SLICES.find((s) => s.key === selected) ?? SLICES[0];
  const plannedPct = mode === 'worldclass' ? 90 : 45;

  // Stacked horizontal segments (total width = 460)
  let cursor = 20;
  const barSegments = SLICES.map((s) => {
    const pct = mode === 'worldclass' ? s.worldClassPct : s.reactivePct;
    const width = (pct / 100) * 460;
    const seg = { ...s, pct, x: cursor, width };
    cursor += width;
    return seg;
  });

  // 3D Donut Ring geometry (r = 58, circumference = 364.42)
  const radius = 58;
  const circ = 2 * Math.PI * radius;
  let ringOffset = 0;
  const ringSegments = SLICES.map((s) => {
    const pct = mode === 'worldclass' ? s.worldClassPct : s.reactivePct;
    const len = (pct / 100) * circ;
    const seg = { ...s, pct, len, offset: ringOffset };
    ringOffset += len;
    return seg;
  });

  const bezelGradId = `${uid}-bezel`;
  const hubGradId = `${uid}-hub`;
  const trackGradId = `${uid}-track`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 2.4D // المزيج المثالي لتكتيكات الصيانة (Optimal Maintenance Mix)'
              : 'FIG 2.4D // Optimal Maintenance Mix (SMRP Best-Practice Benchmark)'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'كيف يوزّع مصنع عالمي جهده بين التكتيكات الأربعة بناءً على بيتا (β) والحرجية؟'
              : 'How does a World-Class plant split its tactics by Beta (β) and Criticality?'}
          </div>
        </div>

        <div className="flex rounded-md border border-slate-300 bg-white p-0.5 text-xs font-bold shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMode('worldclass')}
            className={`cursor-pointer rounded px-2.5 py-1 transition ${
              mode === 'worldclass'
                ? 'bg-[#1482DB] text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {isAr ? 'مصنع عالمي (SMRP)' : 'World-Class (SMRP)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('reactive')}
            className={`cursor-pointer rounded px-2.5 py-1 transition ${
              mode === 'reactive'
                ? 'bg-rose-600 text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {isAr ? 'مصنع إطفاء حرائق' : 'Reactive Plant'}
          </button>
        </div>
      </div>

      <div className="p-5">
        {/* Dark SCADA Recessed Visualization Stage: 3D Segmented Donut + Beveled Bar */}
        <div className="grid gap-4 rounded-lg border border-[#2a3342] bg-[#0c1118] p-4 shadow-inner lg:grid-cols-[190px_1fr] lg:items-center">
          {/* 3D Beveled Segmented Donut Ring */}
          <svg
            viewBox="0 0 180 180"
            className="mx-auto h-auto w-full max-w-[172px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مخطط حلقي ثلاثي الأبعاد لتوزيع تكتيكات الصيانة'
                : '3D segmented maintenance mix donut gauge'
            }
          >
            <defs>
              <linearGradient
                id={bezelGradId}
                x1="12%"
                y1="8%"
                x2="88%"
                y2="92%"
              >
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="45%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <radialGradient id={hubGradId} cx="45%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#06090f" />
              </radialGradient>
            </defs>

            {/* Outer steel bezel ring */}
            <circle cx="90" cy="90" r="78" fill={`url(#${bezelGradId})`} />
            <circle cx="90" cy="90" r="71" fill="#090d14" />

            {/* Donut arc segments */}
            <g transform="rotate(-90 90 90)">
              {ringSegments.map((seg) => {
                const isSelected = selected === seg.key;
                return (
                  <circle
                    key={seg.key}
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={isSelected ? 22 : 17}
                    strokeDasharray={`${Math.max(0, seg.len - 2.5)} ${circ}`}
                    strokeDashoffset={-seg.offset}
                    opacity={isSelected ? 1 : 0.72}
                    className="cursor-pointer motion-reduce:transition-none"
                    style={{
                      transition:
                        'stroke-dasharray 520ms ease-out, stroke-dashoffset 520ms ease-out, stroke-width 200ms ease, opacity 200ms ease',
                    }}
                    onClick={() => setSelected(seg.key)}
                  />
                );
              })}
            </g>

            {/* Recessed dark center hub */}
            <circle
              cx="90"
              cy="90"
              r="44"
              fill={`url(#${hubGradId})`}
              stroke="#334155"
              strokeWidth="1.4"
            />
            <text
              x="90"
              y="88"
              textAnchor="middle"
              fontSize="24"
              fontWeight="900"
              fill={mode === 'worldclass' ? '#38bdf8' : '#fb7185'}
              fontFamily="monospace"
            >
              {plannedPct}%
            </text>
            <text
              x="90"
              y="105"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#94a3b8"
              fontFamily="monospace"
            >
              {mode === 'worldclass' ? 'PROACTIVE' : 'PLANNED'}
            </text>
          </svg>

          {/* 3D Beveled Stacked Horizontal Bar */}
          <div className="w-full">
            <svg
              viewBox="0 0 500 108"
              className="w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'شريط توزيع المزيج المثالي لتكتيكات الصيانة'
                  : 'Optimal maintenance mix distribution bar'
              }
            >
              <defs>
                <linearGradient
                  id={trackGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                {SLICES.map((s) => (
                  <linearGradient
                    key={s.key}
                    id={`${uid}-seg-${s.key}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
                    <stop offset="22%" stopColor={s.color} />
                    <stop offset="100%" stopColor={s.colorDark} />
                  </linearGradient>
                ))}
              </defs>

              <text
                x={20}
                y={18}
                fontSize="10.2"
                fontWeight="bold"
                fill={mode === 'worldclass' ? '#38bdf8' : '#fb7185'}
                fontFamily="monospace"
              >
                {mode === 'worldclass'
                  ? 'WORLD-CLASS MIX: 90% PROACTIVE / PLANNED • ≤10% DELIBERATE RTF'
                  : 'REACTIVE PLANT: 55% FIREFIGHTING • 30% BLIND CALENDAR PM'}
              </text>

              {/* Recessed steel bar track */}
              <rect
                x={18}
                y={30}
                width={464}
                height={48}
                rx={7}
                fill={`url(#${trackGradId})`}
                stroke="#334155"
                strokeWidth="1.2"
              />

              {barSegments.map((seg) => {
                const isSelected = selected === seg.key;
                const w = Math.max(seg.width - 3, 0);
                return (
                  <g
                    key={seg.key}
                    className="cursor-pointer"
                    onClick={() => setSelected(seg.key)}
                  >
                    <rect
                      x={seg.x}
                      y={34}
                      width={w}
                      height={40}
                      rx={5}
                      fill={`url(#${uid}-seg-${seg.key})`}
                      opacity={isSelected ? 1 : 0.72}
                      stroke={isSelected ? '#f8fafc' : 'rgba(15,23,42,0.5)'}
                      strokeWidth={isSelected ? 2 : 0.8}
                      className="motion-reduce:transition-none"
                      style={{
                        transition:
                          'x 500ms cubic-bezier(0.22, 1, 0.36, 1), width 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease',
                      }}
                    />
                    {/* Top specular glass highlight */}
                    <rect
                      x={seg.x + 2}
                      y={36}
                      width={Math.max(w - 4, 0)}
                      height={8}
                      rx={3}
                      fill="#ffffff"
                      opacity={isSelected ? 0.28 : 0.16}
                      className="motion-reduce:transition-none"
                      style={{
                        transition:
                          'x 500ms cubic-bezier(0.22, 1, 0.36, 1), width 500ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    />
                    {seg.width >= 38 && (
                      <text
                        x={seg.x + seg.width / 2}
                        y={58}
                        textAnchor="middle"
                        fontSize="12.5"
                        fontWeight="bold"
                        fill="#ffffff"
                        fontFamily="monospace"
                      >
                        {seg.pct}%
                      </text>
                    )}
                    {seg.width >= 58 && (
                      <text
                        x={seg.x + seg.width / 2}
                        y={69}
                        textAnchor="middle"
                        fontSize="7.5"
                        fontWeight="700"
                        fill="rgba(255,255,255,0.82)"
                        fontFamily="monospace"
                      >
                        {seg.shortTag}
                      </text>
                    )}
                  </g>
                );
              })}

              <text
                x={20}
                y={98}
                fontSize="9.5"
                fill="#94a3b8"
                fontFamily="monospace"
              >
                Click any ring arc, bar segment, or card below to inspect β rule
              </text>
            </svg>
          </div>
        </div>

        {/* 4 Interactive Tactic Cards */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {SLICES.map((s) => {
            const pct = mode === 'worldclass' ? s.worldClassPct : s.reactivePct;
            const isSelected = selected === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setSelected(s.key)}
                className={`cursor-pointer rounded-md border p-3 text-start transition ${
                  isSelected
                    ? 'bg-white shadow-sm dark:bg-slate-800'
                    : 'border-slate-300 bg-gradient-to-b from-white/80 to-[#f6f4ef]/70 hover:bg-white dark:border-slate-700 dark:from-slate-800/60 dark:to-slate-800/40'
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: s.color,
                        boxShadow: `0 0 0 1.5px ${s.color}`,
                      }
                    : undefined
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  <span
                    dir="ltr"
                    className="font-mono text-base font-black"
                    style={{ color: s.color }}
                  >
                    {pct}%
                  </span>
                </div>
                <div className="mt-1.5 text-xs font-bold leading-snug text-slate-900 dark:text-slate-100">
                  {isAr ? s.labelAr : s.labelEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Tactic Deep Dive */}
        <div
          className="mt-4 rounded-md border-s-4 bg-white p-4 text-xs leading-relaxed shadow-xs dark:bg-slate-800/80"
          style={{ borderColor: activeSlice.color }}
        >
          <div className="font-bold text-slate-900 dark:text-white">
            {isAr ? activeSlice.labelAr : activeSlice.labelEn}
          </div>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {isAr ? 'شرط ويبول والحرجية' : 'Weibull & Criticality Rule'}
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {isAr ? activeSlice.betaRuleAr : activeSlice.betaRuleEn}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {isAr ? 'أمثلة من المصنع' : 'Plant Asset Examples'}
              </span>
              <span className="text-slate-700 dark:text-slate-300">
                {isAr ? activeSlice.assetsAr : activeSlice.assetsEn}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {isAr ? 'السبب الهندسي' : 'Engineering Rationale'}
              </span>
              <span className="text-slate-700 dark:text-slate-300">
                {isAr ? activeSlice.whyAr : activeSlice.whyEn}
              </span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
