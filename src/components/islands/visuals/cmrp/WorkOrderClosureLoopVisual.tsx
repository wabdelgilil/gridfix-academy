import { useId, useState } from 'react';

interface WorkOrderClosureLoopVisualProps {
  lang?: 'ar' | 'en';
}

const DIAL_START_DEG = -126;
const DIAL_END_DEG = 126;
const DIAL_SPAN_DEG = DIAL_END_DEG - DIAL_START_DEG;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const start = polarToCartesian(cx, cy, r, startDeg);
  const end = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

interface AnalogGaugeSpec {
  id: string;
  cy: number;
  title: string;
  value: string;
  status: string;
  needleDeg: number;
  accent: string;
  unitHint: string;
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
    steelV: `${uid}-steel-v`,
    steelH: `${uid}-steel-h`,
    clipChrome: `${uid}-clip-chrome`,
    brassStem: `${uid}-brass-stem`,
    pipeGrad: `${uid}-pipe`,
    bezelGrad: `${uid}-bezel`,
    dialFace: `${uid}-dial-face`,
    bodyGrad: `${uid}-body`,
    cavityGrad: `${uid}-cavity`,
    shadow: `${uid}-shadow`,
  };

  const feedbackRows = [
    {
      key: 'PROBLEM',
      val: isGood ? 'LEK (Seal leak)' : '—',
      led: isGood ? '#10b981' : '#f43f5e',
      bg: isGood ? '#064e3b' : '#2a0f18',
      txt: isGood ? '#a7f3d0' : '#fda4af',
    },
    {
      key: 'CAUSE',
      val: isGood ? 'WEC (Wear/Age)' : '—',
      led: isGood ? '#38bdf8' : '#f43f5e',
      bg: isGood ? '#0c4a6e' : '#2a0f18',
      txt: isGood ? '#bae6fd' : '#fda4af',
    },
    {
      key: 'REMEDY',
      val: isGood ? 'RPL (Replaced)' : '—',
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

  const gauges: AnalogGaugeSpec[] = [
    {
      id: 'weibull',
      cy: 58,
      title: 'WEIBULL β',
      value: isGood ? '2.4' : '—',
      status: isGood ? 'WEAR-OUT' : 'NO DATA / BLIND',
      needleDeg: isGood ? 72 : -106,
      accent: isGood ? '#34d399' : '#fb7185',
      unitHint: isGood ? '0 .. 4.0 β' : 'ERR: NULL',
    },
    {
      id: 'pareto',
      cy: 148,
      title: 'PARETO RANK',
      value: isGood ? '#2' : '—',
      status: isGood ? 'BAD ACTOR OK' : 'NO DATA / BLIND',
      needleDeg: isGood ? 84 : -108,
      accent: isGood ? '#38bdf8' : '#fb7185',
      unitHint: isGood ? 'TOP 10 OK' : 'ERR: NULL',
    },
    {
      id: 'variance',
      cy: 238,
      title: 'LABOR VAR',
      value: isGood ? '-8%' : '—',
      status: isGood ? '5.5 / 6.0 h' : 'NO DATA / BLIND',
      needleDeg: isGood ? 56 : -102,
      accent: isGood ? '#fbbf24' : '#fb7185',
      unitHint: isGood ? 'PLAN VS ACT' : 'ERR: NULL',
    },
  ];

  const valveCx = 382;
  const valveCy = 148;
  const dialCx = 574;

  const tabletBolts = [
    [30, 48],
    [230, 48],
    [30, 248],
    [230, 248],
  ];

  const flangeBoltYs = [116, 137, 159, 179];

  const ticks = Array.from({ length: 13 }, (_, i) => {
    const frac = i / 12;
    const deg = DIAL_START_DEG + frac * DIAL_SPAN_DEG;
    const isMajor = i % 3 === 0;
    return { deg, isMajor };
  });

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 4.5 — بوابة إغلاق أمر الشغل ورموز الأعطال (ISO 14224): تغذية راجعة قياسية مقابل الإغلاق السطحي'
            : 'FIG 4.5 — ISO 14224 Closure Gate: Structured Failure Codes vs Lazy "Fixed It" Closure'}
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
                ? 'مخطط تدفق يوضح كيف تتحول رموز الأعطال ISO 14224 عبر صمام بوابي ثلاثي الأبعاد إلى عدادات موثوقية مثل ويبول وباريتو'
                : '3D industrial flow schematic showing ISO 14224 closure codes passing through a flanged gate valve into three analog reliability dial gauges'
            }
          >
            <defs>
              <linearGradient
                id={ids.steelFrame}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id={ids.steelV} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="28%" stopColor="#cbd5e1" />
                <stop offset="68%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id={ids.steelH} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="30%" stopColor="#cbd5e1" />
                <stop offset="52%" stopColor="#f8fafc" />
                <stop offset="78%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={ids.clipChrome}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={ids.brassStem}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="32%" stopColor="#f59e0b" />
                <stop offset="58%" stopColor="#fef3c7" />
                <stop offset="85%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
              <linearGradient
                id={ids.pipeGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="32%" stopColor="#f1f5f9" />
                <stop offset="62%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={ids.bezelGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="48%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <radialGradient id={ids.dialFace} cx="42%" cy="34%" r="72%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <linearGradient
                id={ids.bodyGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="22%" stopColor="#94a3b8" />
                <stop offset="76%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient
                id={ids.cavityGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <filter
                id={ids.shadow}
                x="-12%"
                y="-12%"
                width="128%"
                height="132%"
              >
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="4"
                  floodColor="#0f172a"
                  floodOpacity="0.24"
                />
              </filter>
            </defs>

            {/* Background engineering dot grid */}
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

            {/* LEFT: 3D Steel Clipboard / Field Tablet */}
            <g filter={`url(#${ids.shadow})`}>
              {/* Outer beveled brushed steel chassis */}
              <rect
                x={16}
                y={34}
                width={228}
                height={228}
                rx={14}
                fill={`url(#${ids.steelFrame})`}
                stroke="#1e293b"
                strokeWidth="2"
              />
              {/* Bevel inner rim */}
              <rect
                x={21}
                y={39}
                width={218}
                height={218}
                rx={11}
                fill="#1e293b"
                stroke={isGood ? '#10b981' : '#f43f5e'}
                strokeWidth="1.6"
              />
              {/* Inner recessed screen face */}
              <rect
                x={26}
                y={44}
                width={208}
                height={208}
                rx={8}
                fill="#0f172a"
              />

              {/* Metallic top clip assembly */}
              <rect
                x={92}
                y={12}
                width={76}
                height={20}
                rx={7}
                fill={`url(#${ids.clipChrome})`}
                stroke="#1e293b"
                strokeWidth="1.5"
              />
              <circle
                cx={130}
                cy={20}
                r={4.2}
                fill="#0f172a"
                stroke="#cbd5e1"
                strokeWidth="1.2"
              />
              <rect
                x={76}
                y={26}
                width={108}
                height={24}
                rx={5}
                fill={`url(#${ids.clipChrome})`}
                stroke="#1e293b"
                strokeWidth="1.8"
              />
              <line
                x1={88}
                y1={33}
                x2={172}
                y2={33}
                stroke="#f8fafc"
                strokeWidth="1.4"
                opacity="0.85"
              />
              <circle cx={88} cy={41} r={2.6} fill="#334155" />
              <circle cx={172} cy={41} r={2.6} fill="#334155" />

              {/* 4 Corner hex bolts */}
              {tabletBolts.map(([bx, by]) => (
                <g key={`tb-${bx}-${by}`}>
                  <circle
                    cx={bx}
                    cy={by}
                    r={4.6}
                    fill={`url(#${ids.steelV})`}
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  <line
                    x1={bx - 2.6}
                    y1={by}
                    x2={bx + 2.6}
                    y2={by}
                    stroke="#334155"
                    strokeWidth="1.1"
                  />
                </g>
              ))}

              {/* Embossed Header Plate */}
              <rect
                x={36}
                y={58}
                width={188}
                height={26}
                rx={5}
                fill={isGood ? '#047857' : '#9f1239'}
                stroke={isGood ? '#6ee7b7' : '#fda4af'}
                strokeWidth="1"
              />
              <text
                x={130}
                y={75}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="10.2"
                fontWeight="800"
                fill="#ffffff"
                letterSpacing="0.4"
              >
                CRAFT FEEDBACK • P-104
              </text>

              {/* Status Banner when Lazy */}
              {!isGood && (
                <g className="animate-pulse motion-reduce:animate-none">
                  <rect
                    x={36}
                    y={90}
                    width={188}
                    height={20}
                    rx={4}
                    fill="#be123c"
                    stroke="#fda4af"
                    strokeWidth="1"
                  />
                  <text
                    x={130}
                    y={103.5}
                    textAnchor="middle"
                    fontFamily="monospace"
                    fontSize="9.6"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    ERROR: NO CODES
                  </text>
                </g>
              )}

              {/* 5 Feedback Rows with Status LEDs */}
              {feedbackRows.map((row, idx) => {
                const ry = isGood ? 93 + idx * 30 : 116 + idx * 25.5;
                const rh = isGood ? 24 : 21;
                return (
                  <g key={row.key}>
                    <rect
                      x={36}
                      y={ry}
                      width={188}
                      height={rh}
                      rx={4}
                      fill={row.bg}
                      stroke={isGood ? '#334155' : '#881337'}
                      strokeWidth="1"
                    />
                    {/* Status LED with halo */}
                    <circle
                      cx={47}
                      cy={ry + rh / 2}
                      r={5}
                      fill={row.led}
                      opacity={isGood ? 0.25 : 0.35}
                      className={
                        !isGood
                          ? 'animate-pulse motion-reduce:animate-none'
                          : undefined
                      }
                    />
                    <circle
                      cx={47}
                      cy={ry + rh / 2}
                      r={2.9}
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
                      fontSize="8.8"
                      fontWeight="700"
                      fill="#cbd5e1"
                    >
                      {row.key}
                    </text>
                    <text
                      x={216}
                      y={ry + rh / 2 + 3.2}
                      textAnchor="end"
                      fontFamily="monospace"
                      fontSize={isGood ? '9.2' : '10'}
                      fontWeight="800"
                      fill={row.txt}
                    >
                      {row.val}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Connecting Flanged Inlet Pipe */}
            <rect
              x={244}
              y={valveCy - 10}
              width={56}
              height={20}
              fill={`url(#${ids.pipeGrad})`}
              stroke="#1e293b"
              strokeWidth="1.2"
            />
            {isGood && (
              <line
                x1={250}
                y1={valveCy}
                x2={294}
                y2={valveCy}
                stroke="#10b981"
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />
            )}

            {/* CENTER: 3D Flanged Stainless Gate Valve Cutaway */}
            <g filter={`url(#${ids.shadow})`}>
              {/* Threaded Brass Rising Stem */}
              <rect
                x={valveCx - 7}
                y={42}
                width={14}
                height={42}
                rx={2}
                fill={`url(#${ids.brassStem})`}
                stroke="#451a03"
                strokeWidth="1.2"
              />
              {[50, 56, 62, 68, 74].map((ty) => (
                <line
                  key={`th-${ty}`}
                  x1={valveCx - 7}
                  y1={ty}
                  x2={valveCx + 7}
                  y2={ty}
                  stroke="#78350f"
                  strokeWidth="1.1"
                  opacity="0.7"
                />
              ))}
              {/* Top brass acorn cap nut */}
              <rect
                x={valveCx - 11}
                y={34}
                width={22}
                height={9}
                rx={3}
                fill={`url(#${ids.brassStem})`}
                stroke="#451a03"
                strokeWidth="1.2"
              />

              {/* Bonnet Neck & Gland Flange */}
              <rect
                x={valveCx - 15}
                y={78}
                width={30}
                height={10}
                rx={2}
                fill={`url(#${ids.brassStem})`}
                stroke="#451a03"
                strokeWidth="1.2"
              />
              <rect
                x={valveCx - 24}
                y={88}
                width={48}
                height={20}
                rx={4}
                fill={`url(#${ids.steelH})`}
                stroke="#1e293b"
                strokeWidth="1.4"
              />
              {/* Bolted Bonnet Flange */}
              <rect
                x={valveCx - 38}
                y={104}
                width={76}
                height={11}
                rx={2.5}
                fill={`url(#${ids.steelV})`}
                stroke="#1e293b"
                strokeWidth="1.4"
              />
              {[valveCx - 28, valveCx - 10, valveCx + 10, valveCx + 28].map(
                (bx) => (
                  <rect
                    key={`bb-${bx}`}
                    x={bx - 3.5}
                    y={100}
                    width={7}
                    height={5}
                    rx={1}
                    fill="#334155"
                    stroke="#0f172a"
                    strokeWidth="0.8"
                  />
                )
              )}

              {/* Left Bolted Inlet Flange */}
              <rect
                x={298}
                y={106}
                width={16}
                height={84}
                rx={3}
                fill={`url(#${ids.steelV})`}
                stroke="#1e293b"
                strokeWidth="1.5"
              />
              {flangeBoltYs.map((by) => (
                <g key={`lf-${by}`}>
                  <rect
                    x={293}
                    y={by - 3}
                    width={6}
                    height={6}
                    rx={1}
                    fill="#475569"
                    stroke="#0f172a"
                    strokeWidth="0.8"
                  />
                  <rect
                    x={314}
                    y={by - 3}
                    width={4}
                    height={6}
                    rx={1}
                    fill="#334155"
                  />
                </g>
              ))}

              {/* Right Bolted Outlet Flange */}
              <rect
                x={450}
                y={106}
                width={16}
                height={84}
                rx={3}
                fill={`url(#${ids.steelV})`}
                stroke="#1e293b"
                strokeWidth="1.5"
              />
              {flangeBoltYs.map((by) => (
                <g key={`rf-${by}`}>
                  <rect
                    x={446}
                    y={by - 3}
                    width={4}
                    height={6}
                    rx={1}
                    fill="#334155"
                  />
                  <rect
                    x={466}
                    y={by - 3}
                    width={6}
                    height={6}
                    rx={1}
                    fill="#475569"
                    stroke="#0f172a"
                    strokeWidth="0.8"
                  />
                </g>
              ))}

              {/* Stainless Valve Body Housing */}
              <path
                d="M 314 126 Q 314 114 334 114 L 430 114 Q 450 114 450 126 L 450 170 Q 450 182 430 182 L 334 182 Q 314 182 314 170 Z"
                fill={`url(#${ids.bodyGrad})`}
                stroke="#1e293b"
                strokeWidth="1.8"
              />
              {/* Cutaway Fluid Cavity */}
              <rect
                x={322}
                y={122}
                width={120}
                height={52}
                rx={8}
                fill={`url(#${ids.cavityGrad})`}
                stroke="#475569"
                strokeWidth="1.4"
              />
              {/* Cutaway Stream or Closed Gate Plate */}
              {isGood ? (
                <line
                  x1={328}
                  y1={valveCy}
                  x2={436}
                  y2={valveCy}
                  stroke="#10b981"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="10 8"
                  opacity="0.45"
                />
              ) : (
                <g>
                  <rect
                    x={374}
                    y={124}
                    width={16}
                    height={48}
                    rx={2}
                    fill="#9f1239"
                    stroke="#fda4af"
                    strokeWidth="1.2"
                  />
                  <line
                    x1={328}
                    y1={valveCy}
                    x2={370}
                    y2={valveCy}
                    stroke="#fb7185"
                    strokeWidth="4"
                    strokeDasharray="4 4"
                    opacity="0.6"
                  />
                </g>
              )}

              {/* Rotating 3D Spoked Handwheel */}
              <g
                className={
                  isGood ? 'gf-spin motion-reduce:animate-none' : undefined
                }
                style={{
                  transformOrigin: `${valveCx}px ${valveCy}px`,
                  transformBox: 'view-box',
                }}
              >
                {/* Outer wheel shadow rim */}
                <circle
                  cx={valveCx}
                  cy={valveCy}
                  r={30}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="8"
                  opacity="0.45"
                />
                {/* Main colored handwheel rim */}
                <circle
                  cx={valveCx}
                  cy={valveCy}
                  r={29}
                  fill="none"
                  stroke={isGood ? '#10b981' : '#e11d48'}
                  strokeWidth="6.2"
                />
                {/* Specular highlight ring */}
                <circle
                  cx={valveCx}
                  cy={valveCy}
                  r={30.5}
                  fill="none"
                  stroke={isGood ? '#a7f3d0' : '#fda4af'}
                  strokeWidth="1.2"
                  strokeDasharray="36 155"
                />
                {/* 4 Sculpted Spokes */}
                <line
                  x1={valveCx - 26}
                  y1={valveCy}
                  x2={valveCx + 26}
                  y2={valveCy}
                  stroke={isGood ? '#34d399' : '#fb7185'}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <line
                  x1={valveCx}
                  y1={valveCy - 26}
                  x2={valveCx}
                  y2={valveCy + 26}
                  stroke={isGood ? '#34d399' : '#fb7185'}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                {/* Center Brass Hub Nut */}
                <circle
                  cx={valveCx}
                  cy={valveCy}
                  r={8.5}
                  fill={`url(#${ids.brassStem})`}
                  stroke="#451a03"
                  strokeWidth="1.4"
                />
                <circle cx={valveCx} cy={valveCy} r={3.2} fill="#0f172a" />
              </g>

              {/* ISO 14224 Embossed Nameplate */}
              <rect
                x={320}
                y={204}
                width={124}
                height={38}
                rx={6}
                fill="#0f172a"
                stroke={isGood ? '#10b981' : '#f43f5e'}
                strokeWidth="1.8"
              />
              <circle cx={327} cy={211} r={1.8} fill="#94a3b8" />
              <circle cx={437} cy={211} r={1.8} fill="#94a3b8" />
              <circle cx={327} cy={235} r={1.8} fill="#94a3b8" />
              <circle cx={437} cy={235} r={1.8} fill="#94a3b8" />
              <text
                x={valveCx}
                y={220}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="11"
                fontWeight="800"
                fill="#e2e8f0"
              >
                ISO 14224
              </text>
              <text
                x={valveCx}
                y={234}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="8.8"
                fontWeight="800"
                fill={isGood ? '#34d399' : '#fb7185'}
              >
                {isGood ? 'GATE OPEN • VALID' : 'GATE SHUT • BLOCKED'}
              </text>
            </g>

            {/* Connecting Outlet Manifold Pipework */}
            <g opacity={isGood ? 1 : 0.45}>
              {/* Horizontal exit from valve */}
              <rect
                x={466}
                y={valveCy - 10}
                width={32}
                height={20}
                fill={`url(#${ids.pipeGrad})`}
                stroke="#1e293b"
                strokeWidth="1.2"
              />
              {/* Vertical manifold header */}
              <rect
                x={496}
                y={50}
                width={14}
                height={196}
                rx={4}
                fill={`url(#${ids.steelH})`}
                stroke="#1e293b"
                strokeWidth="1.2"
              />
              {/* 3 Horizontal branch stubs to gauges */}
              {gauges.map((g) => (
                <rect
                  key={`br-${g.id}`}
                  x={510}
                  y={g.cy - 6}
                  width={26}
                  height={12}
                  fill={`url(#${ids.pipeGrad})`}
                  stroke="#1e293b"
                  strokeWidth="1"
                />
              ))}
              {isGood &&
                gauges.map((g) => (
                  <line
                    key={`fl-${g.id}`}
                    x1={503}
                    y1={g.cy}
                    x2={534}
                    y2={g.cy}
                    stroke="#10b981"
                    strokeWidth="2.2"
                    strokeDasharray="4 4"
                  />
                ))}
            </g>

            {/* RIGHT: 3 Sculpted Analog Radial Dial Gauges */}
            {gauges.map((g) => (
              <g key={g.id} filter={`url(#${ids.shadow})`}>
                {/* Integrated Dark Telemetry Housing */}
                <rect
                  x={588}
                  y={g.cy - 31}
                  width={196}
                  height={62}
                  rx={8}
                  fill="#0f172a"
                  stroke={g.accent}
                  strokeWidth="1.6"
                />
                {/* Corner panel screws */}
                <circle cx={776} cy={g.cy - 23} r={1.8} fill="#64748b" />
                <circle cx={776} cy={g.cy + 23} r={1.8} fill="#64748b" />

                {/* Telemetry Readout Text */}
                <text
                  x={625}
                  y={g.cy - 11}
                  fontFamily="monospace"
                  fontSize="10.2"
                  fontWeight="800"
                  fill="#e2e8f0"
                >
                  {g.title}
                </text>
                <text
                  x={625}
                  y={g.cy + 6}
                  fontFamily="monospace"
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#cbd5e1"
                >
                  {g.unitHint}
                </text>
                <text
                  x={625}
                  y={g.cy + 22}
                  fontFamily="monospace"
                  fontSize="8.6"
                  fontWeight="800"
                  fill={g.accent}
                >
                  {g.status}
                </text>
                <text
                  x={772}
                  y={g.cy + 7}
                  textAnchor="end"
                  fontFamily="monospace"
                  fontSize="21"
                  fontWeight="800"
                  fill={g.accent}
                >
                  {g.value}
                </text>

                {/* Outer Sculpted Steel Bezel */}
                <circle
                  cx={dialCx}
                  cy={g.cy}
                  r={40}
                  fill={`url(#${ids.bezelGrad})`}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                {/* Inner Bezel Ring */}
                <circle
                  cx={dialCx}
                  cy={g.cy}
                  r={34.5}
                  fill="#1e293b"
                  stroke="#475569"
                  strokeWidth="1"
                />
                {/* Dark Dial Face */}
                <circle
                  cx={dialCx}
                  cy={g.cy}
                  r={32.5}
                  fill={`url(#${ids.dialFace})`}
                />

                {/* Colored Arc Zones (Crimson / Amber / Emerald) */}
                <path
                  d={describeArc(dialCx, g.cy, 25.5, -126, -48)}
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth="4.4"
                  strokeLinecap="butt"
                  opacity={isGood ? 0.45 : 0.95}
                />
                <path
                  d={describeArc(dialCx, g.cy, 25.5, -48, 24)}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="4.4"
                  strokeLinecap="butt"
                  opacity={isGood ? 0.65 : 0.25}
                />
                <path
                  d={describeArc(dialCx, g.cy, 25.5, 24, 126)}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="4.4"
                  strokeLinecap="butt"
                  opacity={isGood ? 0.95 : 0.22}
                />

                {/* Graduated Tick Marks */}
                {ticks.map((t) => {
                  const innerR = t.isMajor ? 20.5 : 23.2;
                  const outerR = 28.5;
                  const p1 = polarToCartesian(dialCx, g.cy, innerR, t.deg);
                  const p2 = polarToCartesian(dialCx, g.cy, outerR, t.deg);
                  return (
                    <line
                      key={`tk-${g.id}-${t.deg}`}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={t.isMajor ? '#f1f5f9' : '#94a3b8'}
                      strokeWidth={t.isMajor ? '1.6' : '1'}
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Dial Min/Max labels */}
                <text
                  x={dialCx - 16}
                  y={g.cy + 25}
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontSize="6.5"
                  fontWeight="700"
                  fill="#fda4af"
                >
                  ERR
                </text>
                <text
                  x={dialCx + 16}
                  y={g.cy + 25}
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontSize="6.5"
                  fontWeight="700"
                  fill="#6ee7b7"
                >
                  OK
                </text>

                {/* Live Rotating Needle */}
                <g
                  className="motion-reduce:transition-none"
                  style={{
                    transform: `rotate(${g.needleDeg}deg)`,
                    transformOrigin: `${dialCx}px ${g.cy}px`,
                    transformBox: 'view-box',
                    transition:
                      'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <polygon
                    points={`${dialCx - 2.3},${g.cy + 6} ${dialCx + 2.3},${g.cy + 6} ${dialCx},${g.cy - 27}`}
                    fill={g.accent}
                  />
                </g>

                {/* Brass Center Pivot Cap */}
                <circle
                  cx={dialCx}
                  cy={g.cy}
                  r={5.2}
                  fill={`url(#${ids.brassStem})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <circle cx={dialCx} cy={g.cy} r={1.8} fill="#0f172a" />

                {/* Subtle Glass Glare Arc */}
                <path
                  d={describeArc(dialCx, g.cy, 29, -58, -8)}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.18"
                />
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
              ? 'كتابة عبارة عامة مثل «تم الإصلاح» توقف بوابة التحليل تماماً: لا يمكن بناء منحنى ويبول، ولا معرفة إن كانت المشكلة تآكلاً أم خطأ تركيب، وتصبح كل ساعة عمل أُنفقت بلا قيمة تحليلية.'
              : 'Closing a ticket with "Fixed it" jams the reliability valve: no Weibull curve can be fitted, wear-out cannot be separated from installation error, and maintenance stays reactive.'}
        </p>
      </div>
    </figure>
  );
}
