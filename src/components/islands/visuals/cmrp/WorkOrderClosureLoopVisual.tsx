import { useId, useState } from 'react';

interface WorkOrderClosureLoopVisualProps {
  lang?: 'ar' | 'en';
}

function MiniGlyph({
  kind,
  active,
  accent,
}: {
  kind: 'weibull' | 'pareto' | 'variance';
  active: boolean;
  accent: string;
}) {
  if (kind === 'weibull') {
    return (
      <g opacity={active ? 1 : 0.3}>
        <line x1={0} y1={30} x2={54} y2={30} stroke="#475569" strokeWidth="1" />
        <line x1={0} y1={2} x2={0} y2={30} stroke="#475569" strokeWidth="1" />
        <path
          d={active ? 'M 2,28 Q 22,26 32,16 T 52,3' : 'M 2,22 L 52,22'}
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray={active ? undefined : '4 3'}
        />
        {active && <circle cx={42} cy={9} r={2.8} fill={accent} />}
      </g>
    );
  }
  if (kind === 'pareto') {
    const heights = active ? [24, 17, 11, 6] : [8, 8, 8, 8];
    return (
      <g opacity={active ? 1 : 0.3}>
        <line x1={0} y1={30} x2={54} y2={30} stroke="#475569" strokeWidth="1" />
        {heights.map((h, i) => (
          <rect
            key={`bar-${i}`}
            x={4 + i * 12}
            y={30 - h}
            width={8}
            height={h}
            rx={1}
            fill={
              i === 1 && active ? '#38bdf8' : active ? '#0ea5e9' : '#64748b'
            }
            opacity={i === 1 ? 1 : 0.65}
          />
        ))}
        {active && (
          <path
            d="M 8,18 L 20,10 L 32,6 L 44,4"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        )}
      </g>
    );
  }
  return (
    <g opacity={active ? 1 : 0.3}>
      <path
        d="M 5,26 A 22,22 0 0,1 49,26"
        fill="none"
        stroke="#334155"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d={active ? 'M 5,26 A 22,22 0 0,1 39,8' : 'M 5,26 A 22,22 0 0,1 14,10'}
        fill="none"
        stroke={accent}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <line
        x1={27}
        y1={26}
        x2={active ? 37 : 12}
        y2={active ? 11 : 17}
        stroke="#f8fafc"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx={27} cy={26} r={3} fill={accent} />
    </g>
  );
}

export default function WorkOrderClosureLoopVisual({
  lang = 'ar',
}: WorkOrderClosureLoopVisualProps) {
  const [mode, setMode] = useState<'structured' | 'lazy'>('structured');
  const isAr = lang === 'ar';
  const isGood = mode === 'structured';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const ids = {
    steelFrame: `${uid}-steel-frame`,
    clipChrome: `${uid}-clip-chrome`,
    gateGlass: `${uid}-gate-glass`,
    shadow: `${uid}-shadow`,
    glow: `${uid}-glow`,
    flowAnim: `${uid}-flow`,
  };

  const feedbackRows = [
    {
      key: 'PROBLEM',
      val: isGood ? 'LEK (Seal leak)' : '"Fixed it"',
      led: isGood ? '#10b981' : '#f43f5e',
      bg: isGood ? '#064e3b' : '#2a0f18',
      txt: isGood ? '#a7f3d0' : '#fda4af',
    },
    {
      key: 'CAUSE',
      val: isGood ? 'WEC (Wear/Age)' : 'MISSING',
      led: isGood ? '#38bdf8' : '#f43f5e',
      bg: isGood ? '#0c4a6e' : '#2a0f18',
      txt: isGood ? '#bae6fd' : '#fda4af',
    },
    {
      key: 'REMEDY',
      val: isGood ? 'RPL (Replaced)' : 'MISSING',
      led: isGood ? '#f59e0b' : '#f43f5e',
      bg: isGood ? '#451a03' : '#2a0f18',
      txt: isGood ? '#fde68a' : '#fda4af',
    },
    {
      key: 'HOURS',
      val: isGood ? '5.5 h' : '—',
      led: isGood ? '#10b981' : '#f43f5e',
      bg: isGood ? '#0f172a' : '#2a0f18',
      txt: isGood ? '#e2e8f0' : '#fda4af',
    },
    {
      key: 'SPARES',
      val: isGood ? '#4412' : '—',
      led: isGood ? '#22d3ee' : '#f43f5e',
      bg: isGood ? '#0f172a' : '#2a0f18',
      txt: isGood ? '#e2e8f0' : '#fda4af',
    },
  ];

  const validationChecks = [
    {
      label: 'Failure Mode',
      detail: isGood ? 'LEK • Valid' : 'NULL • Empty',
      pass: isGood,
    },
    {
      label: 'Root Cause',
      detail: isGood ? 'WEC • Valid' : 'NULL • Empty',
      pass: isGood,
    },
    {
      label: 'Cost Posted',
      detail: isGood ? '5.5 h • $1,240' : 'UNPOSTED',
      pass: isGood,
    },
  ];

  const scorecards: Array<{
    id: 'weibull' | 'pareto' | 'variance';
    y: number;
    title: string;
    value: string;
    status: string;
    accent: string;
  }> = [
    {
      id: 'weibull',
      y: 28,
      title: 'WEIBULL β',
      value: isGood ? '2.4' : 'NO DATA',
      status: isGood ? 'WEAR-OUT CURVE' : 'LOCKED • BLIND',
      accent: isGood ? '#34d399' : '#fb7185',
    },
    {
      id: 'pareto',
      y: 113,
      title: 'PARETO RANK',
      value: isGood ? '#2' : 'NO DATA',
      status: isGood ? 'BAD ACTOR OK' : 'LOCKED • BLIND',
      accent: isGood ? '#38bdf8' : '#fb7185',
    },
    {
      id: 'variance',
      y: 198,
      title: 'LABOR VAR',
      value: isGood ? '-8%' : 'NO DATA',
      status: isGood ? '5.5 h / 6.0 h' : 'LOCKED • BLIND',
      accent: isGood ? '#fbbf24' : '#fb7185',
    },
  ];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 4.5 — بوابة إغلاق أمر الشغل ورموز الأعطال (ISO 14224): تغذية راجعة قياسية مقابل الإغلاق السطحي'
            : 'FIG 4.5 — ISO 14224 Validation Terminal: Structured Codes vs Lazy "Fixed It" Closure'}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('lazy')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              !isGood
                ? 'border-rose-800 bg-rose-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'إغلاق سطحي: «تم الإصلاح»' : 'Lazy: "Fixed It"'}
          </button>
          <button
            type="button"
            onClick={() => setMode('structured')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              isGood
                ? 'border-emerald-800 bg-emerald-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'إغلاق قياسي ISO 14224' : 'Structured ISO 14224'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 800 296"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'محطة تحقق بيانات ISO 14224 تربط بين حافظة الفني الميدانية ومؤشرات الموثوقية مثل ويبول وباريتو وفروق العمالة'
                : 'ISO 14224 data-validation terminal linking the craft feedback tablet to Weibull, Pareto, and labor variance scorecards'
            }
          >
            <defs>
              <style>{`
                @keyframes ${ids.flowAnim} {
                  from { stroke-dashoffset: 24; }
                  to { stroke-dashoffset: 0; }
                }
                .${uid}-data-flow {
                  animation: ${ids.flowAnim} 1.2s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                  .${uid}-data-flow {
                    animation: none !important;
                  }
                }
              `}</style>
              <linearGradient
                id={ids.steelFrame}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="48%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient
                id={ids.clipChrome}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="48%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={ids.gateGlass}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="55%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <filter
                id={ids.shadow}
                x="-12%"
                y="-12%"
                width="124%"
                height="132%"
              >
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="3.5"
                  floodColor="#0f172a"
                  floodOpacity="0.2"
                />
              </filter>
              <filter
                id={ids.glow}
                x="-40%"
                y="-40%"
                width="180%"
                height="180%"
              >
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Engineering dot grid */}
            <pattern
              id={`${uid}-grid`}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="0.8" fill="#cbd5e1" opacity="0.55" />
            </pattern>
            <rect
              x="0"
              y="0"
              width="800"
              height="296"
              fill={`url(#${uid}-grid)`}
            />

            {/* LEFT: 3D Field Tablet / Steel Clipboard */}
            <g filter={`url(#${ids.shadow})`}>
              <rect
                x={16}
                y={34}
                width={230}
                height={232}
                rx={13}
                fill={`url(#${ids.steelFrame})`}
                stroke="#1e293b"
                strokeWidth="1.8"
              />
              <rect
                x={22}
                y={40}
                width={218}
                height={220}
                rx={10}
                fill="#1e293b"
                stroke={isGood ? '#10b981' : '#f43f5e'}
                strokeWidth="1.6"
              />
              <rect
                x={27}
                y={45}
                width={208}
                height={210}
                rx={8}
                fill="#0f172a"
              />

              {/* Top Clipboard Clip */}
              <rect
                x={92}
                y={12}
                width={78}
                height={20}
                rx={7}
                fill={`url(#${ids.clipChrome})`}
                stroke="#1e293b"
                strokeWidth="1.4"
              />
              <circle
                cx={131}
                cy={20}
                r={3.8}
                fill="#0f172a"
                stroke="#cbd5e1"
                strokeWidth="1.1"
              />
              <rect
                x={76}
                y={26}
                width={110}
                height={22}
                rx={5}
                fill={`url(#${ids.clipChrome})`}
                stroke="#1e293b"
                strokeWidth="1.5"
              />

              {/* Header */}
              <rect
                x={36}
                y={58}
                width={190}
                height={26}
                rx={5}
                fill={isGood ? '#047857' : '#9f1239'}
                stroke={isGood ? '#6ee7b7' : '#fda4af'}
                strokeWidth="1"
              />
              <text
                x={131}
                y={75}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="10"
                fontWeight="800"
                fill="#ffffff"
              >
                CRAFT FEEDBACK • P-104
              </text>

              {/* Blinking warning bar in lazy mode */}
              {!isGood && (
                <g className="animate-pulse motion-reduce:animate-none">
                  <rect
                    x={36}
                    y={90}
                    width={190}
                    height={20}
                    rx={4}
                    fill="#be123c"
                    stroke="#fda4af"
                    strokeWidth="1"
                  />
                  <text
                    x={131}
                    y={103.5}
                    textAnchor="middle"
                    fontFamily="monospace"
                    fontSize="9.4"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    MISSING CODES
                  </text>
                </g>
              )}

              {/* 5 Feedback Fields */}
              {feedbackRows.map((row, idx) => {
                const ry = isGood ? 94 + idx * 30.5 : 116 + idx * 26;
                const rh = isGood ? 24 : 21;
                return (
                  <g key={row.key}>
                    <rect
                      x={36}
                      y={ry}
                      width={190}
                      height={rh}
                      rx={4}
                      fill={row.bg}
                      stroke={isGood ? '#334155' : '#881337'}
                      strokeWidth="1"
                    />
                    <circle
                      cx={47}
                      cy={ry + rh / 2}
                      r={4.5}
                      fill={row.led}
                      opacity={0.28}
                    />
                    <circle
                      cx={47}
                      cy={ry + rh / 2}
                      r={2.8}
                      fill={row.led}
                      className={
                        !isGood
                          ? 'animate-pulse motion-reduce:animate-none'
                          : undefined
                      }
                    />
                    <text
                      x={57}
                      y={ry + rh / 2 + 3.2}
                      fontFamily="monospace"
                      fontSize="8.6"
                      fontWeight="700"
                      fill="#cbd5e1"
                    >
                      {row.key}
                    </text>
                    <text
                      x={218}
                      y={ry + rh / 2 + 3.2}
                      textAnchor="end"
                      fontFamily="monospace"
                      fontSize={isGood ? '9' : '9.2'}
                      fontWeight="800"
                      fill={row.txt}
                    >
                      {row.val}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Signal connector: Tablet -> ISO 14224 Validation Gate */}
            <g>
              <line
                x1={246}
                y1={148}
                x2={290}
                y2={148}
                stroke={isGood ? '#10b981' : '#e11d48'}
                strokeWidth="3"
                strokeDasharray="6 4"
                className={isGood ? `${uid}-data-flow` : undefined}
              />
              <polygon
                points="286,142 296,148 286,154"
                fill={isGood ? '#10b981' : '#e11d48'}
              />
            </g>

            {/* CENTER: CMMS Schema Validation Gate Terminal (ZERO pipes or valves!) */}
            <g filter={`url(#${ids.shadow})`}>
              {/* Translucent slate glass terminal frame */}
              <rect
                x={298}
                y={38}
                width={206}
                height={220}
                rx={12}
                fill={`url(#${ids.gateGlass})`}
                stroke={isGood ? '#10b981' : '#f43f5e'}
                strokeWidth="2"
              />
              {/* Crisp corner scanner brackets */}
              <path
                d="M 308,60 L 308,48 L 320,48 M 482,48 L 494,48 L 494,60 M 308,236 L 308,248 L 320,248 M 482,248 L 494,248 L 494,236"
                fill="none"
                stroke={isGood ? '#34d399' : '#fb7185'}
                strokeWidth="1.6"
                opacity="0.7"
              />

              {/* Header */}
              <rect
                x={314}
                y={54}
                width={174}
                height={32}
                rx={6}
                fill="#1e293b"
                stroke="#334155"
                strokeWidth="1"
              />
              <text
                x={401}
                y={68}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="11.2"
                fontWeight="900"
                fill="#f8fafc"
              >
                ISO 14224
              </text>
              <text
                x={401}
                y={80}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="7.4"
                fontWeight="700"
                fill="#94a3b8"
              >
                SCHEMA VALIDATION GATE
              </text>

              {/* 3 Live Validation Check Rows */}
              {validationChecks.map((chk, idx) => {
                const ry = 100 + idx * 36;
                return (
                  <g key={chk.label}>
                    <rect
                      x={314}
                      y={ry}
                      width={174}
                      height={29}
                      rx={5}
                      fill={chk.pass ? '#064e3b' : '#4c0519'}
                      fillOpacity="0.65"
                      stroke={chk.pass ? '#10b981' : '#f43f5e'}
                      strokeWidth="1.2"
                    />
                    {/* Pass/Fail circular icon */}
                    <circle
                      cx={329}
                      cy={ry + 14.5}
                      r={7.5}
                      fill={chk.pass ? '#10b981' : '#e11d48'}
                    />
                    {chk.pass ? (
                      <path
                        d={`M 325.5,${ry + 14.5} L 328,${ry + 17.2} L 332.8,${ry + 12}`}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ) : (
                      <path
                        d={`M 326,${ry + 11.5} L 332,${ry + 17.5} M 332,${ry + 11.5} L 326,${ry + 17.5}`}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    )}
                    <text
                      x={343}
                      y={ry + 12.5}
                      fontFamily="monospace"
                      fontSize="8.8"
                      fontWeight="800"
                      fill="#f1f5f9"
                    >
                      {chk.label}
                    </text>
                    <text
                      x={343}
                      y={ry + 23.5}
                      fontFamily="monospace"
                      fontSize="7.4"
                      fontWeight="700"
                      fill={chk.pass ? '#a7f3d0' : '#fda4af'}
                    >
                      {chk.detail}
                    </text>
                  </g>
                );
              })}

              {/* Status Banner Footer */}
              <rect
                x={314}
                y={212}
                width={174}
                height={30}
                rx={6}
                fill={isGood ? '#047857' : '#9f1239'}
                stroke={isGood ? '#6ee7b7' : '#fda4af'}
                strokeWidth="1.4"
                filter={`url(#${ids.glow})`}
              />
              <text
                x={401}
                y={231}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="10.2"
                fontWeight="900"
                fill="#ffffff"
              >
                {isGood ? 'PASS — UNLOCKED' : 'REJECTED — BLIND'}
              </text>
            </g>

            {/* Branching Data Connectors -> 3 Reliability Analytics Scorecards */}
            {scorecards.map((card) => {
              const targetY = card.y + 35;
              const d = `M 504,148 C 524,148 524,${targetY} 543,${targetY}`;
              return (
                <g key={`link-${card.id}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isGood ? card.accent : '#94a3b8'}
                    strokeWidth={isGood ? '2.4' : '1.6'}
                    strokeDasharray="5 4"
                    opacity={isGood ? 0.9 : 0.45}
                    className={isGood ? `${uid}-data-flow` : undefined}
                  />
                  <polygon
                    points={`540,${targetY - 4} 547,${targetY} 540,${targetY + 4}`}
                    fill={isGood ? card.accent : '#94a3b8'}
                    opacity={isGood ? 1 : 0.5}
                  />
                </g>
              );
            })}

            {/* RIGHT: 3 Compact High-Contrast #0f172a Reliability Scorecards */}
            {scorecards.map((card) => (
              <g key={card.id} filter={`url(#${ids.shadow})`}>
                <rect
                  x={548}
                  y={card.y}
                  width={234}
                  height={70}
                  rx={8}
                  fill="#0f172a"
                  stroke={card.accent}
                  strokeWidth="1.6"
                  strokeDasharray={isGood ? undefined : '5 3'}
                />
                {/* Inline trend/chart mini-glyph */}
                <g transform={`translate(562, ${card.y + 19})`}>
                  <MiniGlyph
                    kind={card.id}
                    active={isGood}
                    accent={card.accent}
                  />
                </g>
                {/* Vertical divider */}
                <line
                  x1={628}
                  y1={card.y + 12}
                  x2={628}
                  y2={card.y + 58}
                  stroke="#334155"
                  strokeWidth="1"
                />
                {/* Scorecard text */}
                <text
                  x={640}
                  y={card.y + 22}
                  fontFamily="monospace"
                  fontSize="9.8"
                  fontWeight="800"
                  fill="#e2e8f0"
                >
                  {card.title}
                </text>
                <text
                  x={640}
                  y={card.y + 44}
                  fontFamily="monospace"
                  fontSize={isGood ? '19' : '13'}
                  fontWeight="900"
                  fill={card.accent}
                >
                  {card.value}
                </text>
                <text
                  x={640}
                  y={card.y + 59}
                  fontFamily="monospace"
                  fontSize="7.8"
                  fontWeight="700"
                  fill={isGood ? '#cbd5e1' : '#fda4af'}
                >
                  {card.status}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <p className="!mb-0 mt-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          {isGood
            ? isAr
              ? 'إغلاق أمر الشغل برموز ISO 14224 الثلاثة (Problem → Cause → Remedy) مع الساعات الفعلية وقطع الغيار يغذي تحليلات ويبول وباريتو والأعطال المزمنة تلقائياً، ويحوّل الصيانة إلى علم قابل للتحسين.'
              : 'Closing work orders with ISO 14224 codes (Problem → Cause → Remedy), actual labor hours, and spares directly feeds Weibull modeling, bad-actor Pareto ranking, and continuous job-plan refinement.'
            : isAr
              ? 'كتابة عبارة عامة مثل «تم الإصلاح» ترفض الإغلاق في بوابة التحقق: لا يمكن بناء منحنى ويبول، ولا معرفة إن كانت المشكلة تآكلاً أم خطأ تركيب، وتصبح كل ساعة عمل أُنفقت بلا قيمة تحليلية.'
              : 'Closing a ticket with "Fixed it" fails the validation gate: no Weibull curve can be fitted, wear-out cannot be separated from installation error, and maintenance stays reactive.'}
        </p>
      </div>
    </figure>
  );
}
