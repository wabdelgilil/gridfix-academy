import { useId, useState } from 'react';

interface CriticalitySafetyOverrideVisualProps {
  lang?: 'ar' | 'en';
}

export default function CriticalitySafetyOverrideVisual({
  lang = 'ar',
}: CriticalitySafetyOverrideVisualProps) {
  const [probability, setProbability] = useState(1);
  const [ehsConsequence, setEhsConsequence] = useState(5);
  const isAr = lang === 'ar';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const vesselId = `${uid}-vessel`;
  const metalId = `${uid}-metal`;
  const domeId = `${uid}-dome`;
  const glowId = `${uid}-glow`;
  const gridId = `${uid}-grid`;

  const rawScore = probability * ehsConsequence;
  const isOverrideActive = ehsConsequence === 5 && rawScore < 15;
  const finalTier: 'A' | 'B' | 'C' =
    ehsConsequence === 5 || rawScore >= 15
      ? 'A'
      : rawScore >= 6 || ehsConsequence >= 3
        ? 'B'
        : 'C';
  const blindTier: 'A' | 'B' | 'C' =
    rawScore >= 15 ? 'A' : rawScore >= 6 ? 'B' : 'C';

  // Physical reaction metrics driven directly by sliders
  const pressurePct = Math.min(100, 18 + ehsConsequence * 16.4);
  const springCompression = Math.max(0, (ehsConsequence - 1) * 4);
  const valveLift = ehsConsequence === 5 ? 10 : ehsConsequence === 4 ? 4 : 0;
  const needleAngle = -110 + (pressurePct / 100) * 220;

  const probLabel = isAr
    ? ['نادر جداً (كل 10 سنوات)', 'غير محتمل', 'محتمل سنوياً', 'مرتفع', 'متكرر'][
        probability - 1
      ]
    : [
        'Very Rare (10 yr)',
        'Unlikely',
        'Possible (1 yr)',
        'Likely',
        'Frequent',
      ][probability - 1];

  const ehsLabel = isAr
    ? [
        'لا أثر',
        'إسعاف أولي',
        'إصابة طبية',
        'إصابة جسيمة',
        'كارثي (وفاة/انفجار)',
      ][ehsConsequence - 1]
    : ['None', 'First Aid', 'Medical Case', 'Serious Injury', 'Catastrophic'][
        ehsConsequence - 1
      ];

  const statusLine = isAr
    ? isOverrideActive
      ? `تجاوز السلامة مفعّل: حاصل الضرب الحسابي (${probability} × ${ehsConsequence} = ${rawScore}) يعطي فئة ${blindTier} بالخطأ، لكن عواقب EHS = 5 ترفع صمام الأمان PSV فوراً إلى فئة A لحماية الأرواح.`
      : ehsConsequence === 5
        ? `خطر كارثي مضاعف: الاحتمالية ${probability} مع عواقب سلامة 5 (${rawScore}/25) — الصمام فئة A بحكم الدرجة وتجاوز السلامة معاً.`
        : `تقييم عادي: مع عواقب EHS = ${ehsConsequence} (< 5)، لا يُفعّل تجاوز السلامة، ويُحسم التصنيف بالمعادلة (${probability} × ${ehsConsequence} = ${rawScore}) ← فئة ${finalTier}.`
    : isOverrideActive
      ? `Safety Override Active: blind multiplication (${probability} × ${ehsConsequence} = ${rawScore}) falsely suggests Tier ${blindTier}, yet EHS = 5 locks the PSV automatically into Tier A.`
      : ehsConsequence === 5
        ? `Severe Exposure: probability ${probability} paired with EHS level 5 (${rawScore}/25) keeps the PSV at Tier A by both score and override.`
        : `Standard Scoring: at EHS level ${ehsConsequence} (< 5), the safety override stays off and the matrix (${probability} × ${ehsConsequence} = ${rawScore}) assigns Tier ${finalTier}.`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Single learning objective line */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: إثبات أن عواقب السلامة والبيئة (EHS = 5) تتجاوز أي احتمال منخفض وترفع الأصل تلقائياً إلى فئة A.'
          : 'Learning objective: Prove why EHS consequence level 5 overrides low probability and forces the asset directly into Tier A.'}
      </div>

      <div className="grid gap-5 p-5 lg:grid-cols-12 lg:items-center">
        {/* Left/Center 3D Pressure Vessel + PSV Cutaway SVG */}
        <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-7">
          <svg
            viewBox="0 0 460 250"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label="3D Gas Pressure Vessel with Pressure Safety Valve PSV"
          >
            <defs>
              <pattern
                id={gridId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(100,116,139,0.14)"
                  strokeWidth="0.7"
                />
              </pattern>
              <linearGradient id={vesselId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="28%" stopColor="#64748b" />
                <stop offset="52%" stopColor="#cbd5e1" />
                <stop offset="82%" stopColor="#475569" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id={metalId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="45%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={domeId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop
                  offset="0%"
                  stopColor={ehsConsequence === 5 ? '#fca5a5' : '#93c5fd'}
                />
                <stop
                  offset="45%"
                  stopColor={ehsConsequence === 5 ? '#dc2626' : '#0284c7'}
                />
                <stop
                  offset="100%"
                  stopColor={ehsConsequence === 5 ? '#7f1d1d' : '#0c4a6e'}
                />
              </linearGradient>
              <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.65" />
                <stop offset="60%" stopColor="#f97316" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="460" height="250" fill={`url(#${gridId})`} rx="6" />

            {/* Ground shadow */}
            <ellipse
              cx="190"
              cy="226"
              rx="126"
              ry="10"
              fill="rgba(15,23,42,0.18)"
            />

            {/* Overpressure hazard halo behind PSV at EHS=5 */}
            {ehsConsequence === 5 && (
              <ellipse
                cx="190"
                cy="66"
                rx="62"
                ry="44"
                fill={`url(#${glowId})`}
                className="gf-pulse-heat"
              />
            )}

            {/* Vessel steel support legs */}
            <rect
              x="108"
              y="188"
              width="20"
              height="36"
              rx="2"
              fill={`url(#${metalId})`}
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            <rect
              x="252"
              y="188"
              width="20"
              height="36"
              rx="2"
              fill={`url(#${metalId})`}
              stroke="#0f172a"
              strokeWidth="1.5"
            />

            {/* 3D Horizontal Gas Pressure Vessel Body */}
            <rect
              x="84"
              y="112"
              width="212"
              height="84"
              rx="42"
              fill={`url(#${vesselId})`}
              stroke="#0f172a"
              strokeWidth="2.2"
            />
            {/* Gas fill window reacting to EHS consequence */}
            <rect
              x="118"
              y="136"
              width="144"
              height="36"
              rx="6"
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="1.4"
            />
            <rect
              x="120"
              y="138"
              width={Math.max(12, (pressurePct / 100) * 140)}
              height="32"
              rx="4"
              fill={
                ehsConsequence === 5
                  ? '#dc2626'
                  : ehsConsequence >= 3
                    ? '#d97706'
                    : '#0284c7'
              }
              style={{ transition: 'width 260ms ease, fill 260ms ease' }}
            />
            <text
              x="190"
              y="159"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="12"
              fontFamily="monospace"
              fontWeight="700"
            >
              V-101 GAS • EHS {ehsConsequence}/5
            </text>

            {/* Nozzle neck connecting vessel to PSV */}
            <rect
              x="174"
              y="88"
              width="32"
              height="26"
              fill={`url(#${metalId})`}
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <rect
              x="166"
              y="98"
              width="48"
              height="7"
              rx="1.5"
              fill="#cbd5e1"
              stroke="#0f172a"
              strokeWidth="1.3"
            />

            {/* PSV Body + Vent Pipe */}
            <rect
              x="170"
              y={66 - valveLift * 0.4}
              width="40"
              height="26"
              rx="3"
              fill={`url(#${domeId})`}
              stroke="#0f172a"
              strokeWidth="1.8"
              style={{ transition: 'y 240ms ease' }}
            />
            {/* Vent discharge horn */}
            <path
              d="M 210 74 L 244 74 L 252 62 L 252 88 L 244 82 L 210 82 Z"
              fill={`url(#${metalId})`}
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            {/* Spring bonnet */}
            <rect
              x="179"
              y={32 + springCompression * 0.5 - valveLift * 0.4}
              width="22"
              height={34 - springCompression * 0.5}
              rx="3"
              fill={`url(#${metalId})`}
              stroke="#0f172a"
              strokeWidth="1.6"
              style={{ transition: 'all 240ms ease' }}
            />
            {/* Top cap */}
            <rect
              x="174"
              y={26 + springCompression * 0.5 - valveLift * 0.4}
              width="32"
              height="8"
              rx="2"
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth="1.4"
              style={{ transition: 'all 240ms ease' }}
            />
            <text
              x="148"
              y="56"
              textAnchor="end"
              fill="#334155"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="700"
            >
              PSV-101
            </text>

            {/* Vector relief wisps when EHS=5 */}
            {ehsConsequence === 5 && (
              <g aria-hidden="true">
                <path
                  d="M 258 68 Q 274 62 288 68"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="gf-smoke-rise"
                />
                <path
                  d="M 258 76 Q 278 78 294 72"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="gf-smoke-rise-delay"
                />
              </g>
            )}

            {/* Right compact matte gauge screen inside drafting canvas */}
            <g transform="translate(318, 36)">
              <rect
                x="0"
                y="0"
                width="126"
                height="182"
                rx="8"
                fill="#111317"
                stroke="#334155"
                strokeWidth="1.8"
              />
              <text
                x="63"
                y="22"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                SAFETY GAUGE
              </text>

              {/* Semicircle analog pressure dial */}
              <path
                d="M 25 84 A 38 38 0 1 1 101 84"
                fill="none"
                stroke="#334155"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 25 84 A 38 38 0 0 1 63 46"
                fill="none"
                stroke="#10b981"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 63 46 A 38 38 0 0 1 101 84"
                fill="none"
                stroke="#ef4444"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <g
                transform={`translate(63,84) rotate(${needleAngle})`}
                style={{ transition: 'transform 300ms ease-out' }}
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-30"
                  stroke="#f8fafc"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r="4.5" fill="#f59e0b" />
              </g>

              {/* Blind score vs Final Tier */}
              <text
                x="63"
                y="112"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="8.5"
                fontFamily="monospace"
              >
                P × C = {rawScore} / 25
              </text>
              <text
                x="63"
                y="128"
                textAnchor="middle"
                fill={isOverrideActive ? '#fca5a5' : '#cbd5e1'}
                fontSize="9"
                fontFamily="monospace"
              >
                BLIND: TIER {blindTier}
              </text>
              <rect
                x="14"
                y="138"
                width="98"
                height="30"
                rx="5"
                fill={
                  finalTier === 'A'
                    ? '#7f1d1d'
                    : finalTier === 'B'
                      ? '#78350f'
                      : '#064e3b'
                }
                stroke={
                  finalTier === 'A'
                    ? '#ef4444'
                    : finalTier === 'B'
                      ? '#f59e0b'
                      : '#10b981'
                }
                strokeWidth="1.5"
              />
              <text
                x="63"
                y="157"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="800"
              >
                FINAL: {finalTier}
              </text>
            </g>
          </svg>
        </div>

        {/* Right Controls */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-bold">
              <span>
                {isAr ? 'احتمالية الفشل (P)' : 'Failure Probability (P)'}
              </span>
              <span className="font-mono text-[#1482DB]" dir="ltr">
                {probability} / 5
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={probability}
              onChange={(e) => setProbability(Number(e.target.value))}
              className="w-full cursor-pointer accent-[#1482DB]"
            />
            <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              {probLabel}
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-bold">
              <span>
                {isAr ? 'عواقب السلامة والبيئة (EHS)' : 'EHS Consequence (C)'}
              </span>
              <span
                className={`font-mono ${
                  ehsConsequence === 5
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
                dir="ltr"
              >
                {ehsConsequence} / 5
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={ehsConsequence}
              onChange={(e) => setEhsConsequence(Number(e.target.value))}
              className="w-full cursor-pointer accent-rose-600"
            />
            <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              {ehsLabel}
            </div>
          </div>

          {/* Override Lock Indicator */}
          <div
            className={`rounded-lg border p-3.5 text-xs ${
              isOverrideActive
                ? 'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500/60 dark:bg-rose-950/40 dark:text-rose-100'
                : 'border-slate-300 bg-white/80 text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200'
            }`}
          >
            <div className="flex items-center justify-between font-bold">
              <span>
                {isAr ? 'حالة تجاوز السلامة' : 'Safety Override Gate'}
              </span>
              <span
                className={`rounded px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                  ehsConsequence === 5
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {ehsConsequence === 5
                  ? isAr
                    ? 'مفعّل — فئة A'
                    : 'LOCKED — TIER A'
                  : isAr
                    ? 'غير مفعّل'
                    : 'INACTIVE'}
              </span>
            </div>
            <p className="mt-1.5 leading-relaxed opacity-90">
              {isAr
                ? 'القاعدة الهندسية: لا يدخل خطر فقدان الأرواح أو الانفجار في عملية ضرب حسابية لتخفيض الفئة.'
                : 'Engineering rule: life-safety and explosion hazards are never multiplied down or averaged away.'}
            </p>
          </div>
        </div>
      </div>

      {/* Live physical status line */}
      <div
        className={`border-t px-5 py-3 text-xs font-semibold leading-relaxed ${
          isOverrideActive
            ? 'border-rose-300 bg-rose-100/80 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : 'border-slate-300 bg-[#E6E2D8] text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'
        }`}
      >
        {statusLine}
      </div>
    </figure>
  );
}
