import { useId, useState } from 'react';

interface OeeMultiplicationTrapVisualProps {
  lang?: 'ar' | 'en';
}

function polarToCartesian(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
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
  const sweep = endDeg - startDeg;
  const largeArc = sweep > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

interface PlantGaugeProps {
  uid: string;
  title: string;
  accent: 'sky' | 'amber';
  a: number;
  p: number;
  q: number;
  oee: number;
  bottleneckKey: 'a' | 'p';
  bottleneckLabel: string;
  remedy: string;
  isAr: boolean;
}

function PlantRadialGauge({
  uid,
  title,
  accent,
  a,
  p,
  q,
  oee,
  bottleneckKey,
  bottleneckLabel,
  remedy,
  isAr,
}: PlantGaugeProps) {
  const cx = 140;
  const cy = 96;
  const startDeg = 155;
  const totalSweep = 230;
  const endFull = startDeg + totalSweep;

  const rings = [
    {
      key: 'a' as const,
      label: isAr ? 'الإتاحة (A)' : 'Availability (A)',
      short: 'A',
      val: a,
      r: 68,
      color: bottleneckKey === 'a' ? '#e11d48' : '#10b981',
      glow: bottleneckKey === 'a' ? '#fda4af' : '#6ee7b7',
    },
    {
      key: 'p' as const,
      label: isAr ? 'الأداء (P)' : 'Performance (P)',
      short: 'P',
      val: p,
      r: 53,
      color: bottleneckKey === 'p' ? '#d97706' : '#10b981',
      glow: bottleneckKey === 'p' ? '#fcd34d' : '#6ee7b7',
    },
    {
      key: 'q' as const,
      label: isAr ? 'الجودة (Q)' : 'Quality (Q)',
      short: 'Q',
      val: q,
      r: 38,
      color: '#10b981',
      glow: '#6ee7b7',
    },
  ];

  const borderCls =
    accent === 'sky'
      ? 'border-sky-300 dark:border-sky-800'
      : 'border-amber-300 dark:border-amber-800';
  const headingCls =
    accent === 'sky'
      ? 'text-sky-900 dark:text-sky-200'
      : 'text-amber-900 dark:text-amber-200';
  const noteCls =
    accent === 'sky'
      ? 'bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-950/40 dark:text-rose-200 dark:border-rose-900/60'
      : 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-900/60';

  return (
    <div
      className={`rounded-lg border ${borderCls} bg-white p-3.5 dark:bg-slate-900`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-700">
        <span className={`text-sm font-extrabold ${headingCls}`}>{title}</span>
        <span
          dir="ltr"
          className="rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-xs font-extrabold text-orange-300"
        >
          OEE = {oee.toFixed(1)}%
        </span>
      </div>

      <div className="mt-2.5 rounded-lg border border-slate-200 bg-[#F7F5F0] p-2 dark:border-slate-800 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 280 164"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={`${title}: OEE ${oee.toFixed(1)}%, A=${a}%, P=${p}%, Q=${q}%`}
        >
          <defs>
            <linearGradient
              id={`${uid}-bezel-${accent}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="45%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <radialGradient
              id={`${uid}-dial-${accent}`}
              cx="50%"
              cy="40%"
              r="65%"
            >
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>
          </defs>

          {/* 3D metallic gauge housing */}
          <ellipse
            cx={cx}
            cy={cy + 3}
            rx="86"
            ry="70"
            fill="#94a3b8"
            opacity="0.35"
          />
          <circle
            cx={cx}
            cy={cy}
            r="81"
            fill={`url(#${uid}-bezel-${accent})`}
            stroke="#475569"
            strokeWidth="1.5"
          />
          <circle
            cx={cx}
            cy={cy}
            r="75"
            fill={`url(#${uid}-dial-${accent})`}
            stroke="#334155"
            strokeWidth="1"
          />

          {/* Concentric radial arcs */}
          {rings.map((ring) => {
            const valEnd = startDeg + (totalSweep * ring.val) / 100;
            const isBottleneck = ring.key === bottleneckKey;
            const endPt = polarToCartesian(cx, cy, ring.r, valEnd);
            return (
              <g key={ring.key}>
                <path
                  d={describeArc(cx, cy, ring.r, startDeg, endFull)}
                  fill="none"
                  stroke="#334155"
                  strokeWidth={isBottleneck ? 10 : 8}
                  strokeLinecap="round"
                />
                <path
                  d={describeArc(cx, cy, ring.r, startDeg, valEnd)}
                  fill="none"
                  stroke={ring.color}
                  strokeWidth={isBottleneck ? 10 : 8}
                  strokeLinecap="round"
                />
                {isBottleneck && (
                  <circle
                    cx={endPt.x}
                    cy={endPt.y}
                    r="5.5"
                    fill="#0f172a"
                    stroke={ring.glow}
                    strokeWidth="2"
                  />
                )}
              </g>
            );
          })}

          {/* Center digital readout */}
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="9"
            fontWeight="700"
            letterSpacing="0.8"
          >
            OEE
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            fill="#fdba74"
            fontSize="16"
            fontWeight="800"
            fontFamily="ui-monospace, monospace"
          >
            {oee.toFixed(1)}%
          </text>

          {/* Compact numeric arc legend on bottom bezel flanks */}
          <rect
            x="16"
            y="132"
            width="62"
            height="22"
            rx="5"
            fill={bottleneckKey === 'a' ? '#be123c' : '#065f46'}
          />
          <text
            x="47"
            y="147"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11"
            fontWeight="800"
            fontFamily="ui-monospace, monospace"
          >
            A={a}%
          </text>

          <rect
            x="109"
            y="132"
            width="62"
            height="22"
            rx="5"
            fill={bottleneckKey === 'p' ? '#b45309' : '#065f46'}
          />
          <text
            x="140"
            y="147"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11"
            fontWeight="800"
            fontFamily="ui-monospace, monospace"
          >
            P={p}%
          </text>

          <rect x="202" y="132" width="62" height="22" rx="5" fill="#065f46" />
          <text
            x="233"
            y="147"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11"
            fontWeight="800"
            fontFamily="ui-monospace, monospace"
          >
            Q={q}%
          </text>
        </svg>
      </div>

      {/* Bottleneck badge */}
      <div className="mt-2.5 flex items-center justify-between gap-2 rounded bg-[#0f172a] px-3 py-1.5 text-[11px]">
        <span className="font-semibold text-slate-200">{bottleneckLabel}</span>
        <span
          dir="ltr"
          className={`font-mono font-extrabold ${
            bottleneckKey === 'a' ? 'text-rose-300' : 'text-amber-300'
          }`}
        >
          {bottleneckKey === 'a' ? `A = ${a}%` : `P = ${p}%`}
        </span>
      </div>

      <p
        className={`mt-2.5 rounded border p-2.5 text-xs leading-relaxed ${noteCls}`}
      >
        {remedy}
      </p>
    </div>
  );
}

export default function OeeMultiplicationTrapVisual({
  lang = 'ar',
}: OeeMultiplicationTrapVisualProps) {
  const [tab, setTab] = useState<'trap' | 'twins'>('trap');
  const [a, setA] = useState(90);
  const [p, setP] = useState(90);
  const [q, setQ] = useState(90);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const trueOee = (a / 100) * (p / 100) * (q / 100) * 100;
  const naiveAvg = (a + p + q) / 3;
  const phantomGap = Math.max(0, naiveAvg - trueOee);

  const lossA = 100 - a;
  const afterA = a;
  const afterPRaw = (a * p) / 100;
  const afterP = Math.round(afterPRaw);
  const lossP = Math.round(a - afterPRaw);
  const lossQ = Math.round(afterPRaw - trueOee);

  // Top-aligned pipe geometry (yTop = 52, full height = 56 -> bottom = 108)
  const yTop = 52;
  const hMax = 56;
  const h1 = Math.max(7, (afterA / 100) * hMax);
  const h2 = Math.max(6, (afterPRaw / 100) * hMax);
  const h3 = Math.max(4, (trueOee / 100) * hMax);

  // Two identical ~65% OEE plants with opposite bottlenecks
  const alpha = { a: 72, p: 92, q: 98, oee: 0.72 * 0.92 * 0.98 * 100 };
  const beta = { a: 96, p: 70, q: 97, oee: 0.96 * 0.7 * 0.97 * 100 };

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80">
        <span className="text-xs font-bold text-slate-800 dark:text-sky-200">
          {isAr
            ? 'لماذا نضرب عوامل OEE ولا نجمع متوسطها؟ وفخ المصنعين المتساويين'
            : 'Why OEE Multiplies (Not Averages) & The Two 65% Plants Trap'}
        </span>

        <div className="flex rounded-lg border border-slate-400/60 bg-white/80 p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setTab('trap')}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              tab === 'trap'
                ? 'bg-sky-700 text-white'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'فخ الضرب مقابل المتوسط' : 'Multiply vs Average'}
          </button>
          <button
            type="button"
            onClick={() => setTab('twins')}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              tab === 'twins'
                ? 'bg-sky-700 text-white'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'مصنعان كلاهما 65%' : 'Two 65% OEE Plants'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-4 dark:bg-slate-950/60 sm:p-5">
        {tab === 'trap' ? (
          <div className="space-y-4">
            {/* 3-Gate Industrial Shrinkage Pipeline SVG */}
            <div className="rounded-lg border border-slate-300 bg-[#F7F5F0] p-2.5 dark:border-slate-700 dark:bg-slate-900">
              <svg
                viewBox="0 0 760 220"
                className="h-auto w-full"
                style={{ direction: 'ltr' }}
                role="img"
                aria-label={
                  isAr
                    ? `خط ترشيح ثلاثي البوابات: 100 وحدة تدخل، يتبقى ${afterA} بعد الإتاحة، و${afterP} بعد الأداء، وتخرج ${trueOee.toFixed(1)} وحدة سليمة بعد الجودة`
                    : `Three-gate shrinkage pipeline: 100 units enter, ${afterA} pass Availability, ${afterP} pass Performance, and ${trueOee.toFixed(1)} good units exit after Quality`
                }
              >
                <defs>
                  <pattern
                    id={`${uid}-grid`}
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="#dfd9cb"
                      strokeWidth="0.7"
                    />
                  </pattern>
                  <linearGradient
                    id={`${uid}-metal`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#64748b" />
                    <stop offset="35%" stopColor="#cbd5e1" />
                    <stop offset="65%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                  <linearGradient
                    id={`${uid}-stream-in`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="50%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#047857" />
                  </linearGradient>
                  <linearGradient
                    id={`${uid}-stream-a`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                  <linearGradient
                    id={`${uid}-stream-p`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                  <linearGradient
                    id={`${uid}-stream-out`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor={trueOee >= 85 ? '#34d399' : '#fb923c'}
                    />
                    <stop
                      offset="100%"
                      stopColor={trueOee >= 85 ? '#047857' : '#c2410c'}
                    />
                  </linearGradient>
                  <linearGradient
                    id={`${uid}-tray-red`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#fee2e2" />
                    <stop offset="100%" stopColor="#fecaca" />
                  </linearGradient>
                  <linearGradient
                    id={`${uid}-tray-amber`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#fef3c7" />
                    <stop offset="100%" stopColor="#fde68a" />
                  </linearGradient>
                  <linearGradient
                    id={`${uid}-tray-pink`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#fce7f3" />
                    <stop offset="100%" stopColor="#fbcfe8" />
                  </linearGradient>
                </defs>

                {/* Drafting paper background */}
                <rect
                  x="0"
                  y="0"
                  width="760"
                  height="220"
                  rx="6"
                  fill="#F7F5F0"
                />
                <rect
                  x="0"
                  y="0"
                  width="760"
                  height="220"
                  rx="6"
                  fill={`url(#${uid}-grid)`}
                />

                {/* Full-capacity ghost envelope showing original 100-unit baseline */}
                <rect
                  x="96"
                  y={yTop}
                  width="546"
                  height={hMax}
                  fill="#e2e8f0"
                  fillOpacity="0.45"
                  stroke="#94a3b8"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                />

                {/* Pipe 0: Input (100 units) -> Gate 1 */}
                <rect
                  x="96"
                  y={yTop}
                  width="68"
                  height={hMax}
                  fill={`url(#${uid}-stream-in)`}
                />
                <polygon
                  points="126,74 136,80 126,86"
                  fill="#ffffff"
                  fillOpacity="0.85"
                />

                {/* Pipe 1: After Availability -> Gate 2 */}
                <rect
                  x="202"
                  y={yTop}
                  width="138"
                  height={h1}
                  fill={`url(#${uid}-stream-a)`}
                />
                {/* Top-pipe pill count */}
                <rect
                  x="243"
                  y="24"
                  width="56"
                  height="20"
                  rx="4"
                  fill="#0f172a"
                />
                <text
                  x="271"
                  y="38"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  {afterA}
                </text>

                {/* Pipe 2: After Performance -> Gate 3 */}
                <rect
                  x="380"
                  y={yTop}
                  width="138"
                  height={h2}
                  fill={`url(#${uid}-stream-p)`}
                />
                <rect
                  x="421"
                  y="24"
                  width="56"
                  height="20"
                  rx="4"
                  fill="#0f172a"
                />
                <text
                  x="449"
                  y="38"
                  textAnchor="middle"
                  fill="#fcd34d"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  {afterP}
                </text>

                {/* Pipe 3: After Quality -> Good Units Output */}
                <rect
                  x="558"
                  y={yTop}
                  width="84"
                  height={h3}
                  fill={`url(#${uid}-stream-out)`}
                />

                {/* INPUT PACK (Left) */}
                <rect
                  x="18"
                  y="40"
                  width="80"
                  height="80"
                  rx="8"
                  fill="#0f172a"
                  stroke="#10b981"
                  strokeWidth="2.2"
                />
                {/* 4x2 mini glowing unit pack */}
                {[0, 1, 2, 3].map((col) =>
                  [0, 1].map((row) => (
                    <rect
                      key={`${col}-${row}`}
                      x={28 + col * 15}
                      y={49 + row * 12}
                      width="11"
                      height="8"
                      rx="1.5"
                      fill="#34d399"
                      fillOpacity={0.85 - row * 0.1}
                    />
                  ))
                )}
                <text
                  x="58"
                  y="93"
                  textAnchor="middle"
                  fill="#6ee7b7"
                  fontSize="17"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  100
                </text>
                <text
                  x="58"
                  y="110"
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize="10"
                  fontWeight="700"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? 'وحدة داخلة' : 'INPUT'}
                </text>

                {/* Downward diversion chutes (behind gates) */}
                {/* Gate 1 Chute */}
                <path
                  d="M 171 108 L 193 108 L 193 152 L 171 152 Z"
                  fill={lossA > 0 ? '#fca5a5' : '#e2e8f0'}
                  stroke="#b91c1c"
                  strokeWidth="1.2"
                />
                {lossA > 0 && (
                  <polygon points="176,133 188,133 182,143" fill="#b91c1c" />
                )}

                {/* Gate 2 Chute */}
                <path
                  d="M 349 108 L 371 108 L 371 152 L 349 152 Z"
                  fill={lossP > 0 ? '#fcd34d' : '#e2e8f0'}
                  stroke="#b45309"
                  strokeWidth="1.2"
                />
                {lossP > 0 && (
                  <polygon points="354,133 366,133 360,143" fill="#b45309" />
                )}

                {/* Gate 3 Chute */}
                <path
                  d="M 527 108 L 549 108 L 549 152 L 527 152 Z"
                  fill={lossQ > 0 ? '#f9a8d4' : '#e2e8f0'}
                  stroke="#be185d"
                  strokeWidth="1.2"
                />
                {lossQ > 0 && (
                  <polygon points="532,133 544,133 538,143" fill="#be185d" />
                )}

                {/* GATE 1: Availability (Stoppage Gate) */}
                <rect
                  x="164"
                  y="38"
                  width="36"
                  height="80"
                  rx="4"
                  fill={`url(#${uid}-metal)`}
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                <rect
                  x="170"
                  y="54"
                  width="24"
                  height="46"
                  rx="2"
                  fill="#0f172a"
                />
                {/* Stop bar symbol */}
                <rect
                  x="175"
                  y="66"
                  width="5"
                  height="22"
                  rx="1"
                  fill="#f87171"
                />
                <rect
                  x="184"
                  y="66"
                  width="5"
                  height="22"
                  rx="1"
                  fill="#f87171"
                />
                {/* Flange bolts */}
                {[
                  [168, 43],
                  [196, 43],
                  [168, 113],
                  [196, 113],
                ].map(([bx, by]) => (
                  <circle
                    key={`g1-${bx}-${by}`}
                    cx={bx}
                    cy={by}
                    r="2"
                    fill="#1e293b"
                  />
                ))}
                <rect
                  x="146"
                  y="14"
                  width="72"
                  height="20"
                  rx="4"
                  fill="#0369a1"
                />
                <text
                  x="182"
                  y="28"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  A: {a}%
                </text>

                {/* GATE 2: Performance (Speed Gate) */}
                <rect
                  x="342"
                  y="38"
                  width="36"
                  height="80"
                  rx="4"
                  fill={`url(#${uid}-metal)`}
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                <rect
                  x="348"
                  y="54"
                  width="24"
                  height="46"
                  rx="2"
                  fill="#0f172a"
                />
                {/* Speed gauge chevron symbol */}
                <polyline
                  points="353,70 361,77 353,84"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points="360,70 368,77 360,84"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.55"
                />
                {[
                  [346, 43],
                  [374, 43],
                  [346, 113],
                  [374, 113],
                ].map(([bx, by]) => (
                  <circle
                    key={`g2-${bx}-${by}`}
                    cx={bx}
                    cy={by}
                    r="2"
                    fill="#1e293b"
                  />
                ))}
                <rect
                  x="324"
                  y="14"
                  width="72"
                  height="20"
                  rx="4"
                  fill="#b45309"
                />
                <text
                  x="360"
                  y="28"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  P: {p}%
                </text>

                {/* GATE 3: Quality (Inspection Gate) */}
                <rect
                  x="520"
                  y="38"
                  width="36"
                  height="80"
                  rx="4"
                  fill={`url(#${uid}-metal)`}
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                <rect
                  x="526"
                  y="54"
                  width="24"
                  height="46"
                  rx="2"
                  fill="#0f172a"
                />
                {/* Inspection reject X symbol */}
                <line
                  x1="532"
                  y1="71"
                  x2="544"
                  y2="83"
                  stroke="#f472b6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <line
                  x1="544"
                  y1="71"
                  x2="532"
                  y2="83"
                  stroke="#f472b6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {[
                  [524, 43],
                  [552, 43],
                  [524, 113],
                  [552, 113],
                ].map(([bx, by]) => (
                  <circle
                    key={`g3-${bx}-${by}`}
                    cx={bx}
                    cy={by}
                    r="2"
                    fill="#1e293b"
                  />
                ))}
                <rect
                  x="502"
                  y="14"
                  width="72"
                  height="20"
                  rx="4"
                  fill="#be185d"
                />
                <text
                  x="538"
                  y="28"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  Q: {q}%
                </text>

                {/* LOSS TRAY 1: STOPPED */}
                <rect
                  x="130"
                  y="152"
                  width="104"
                  height="52"
                  rx="6"
                  fill={`url(#${uid}-tray-red)`}
                  stroke="#dc2626"
                  strokeWidth="1.6"
                />
                <rect
                  x="130"
                  y="152"
                  width="104"
                  height="7"
                  rx="3"
                  fill="#dc2626"
                />
                <text
                  x="182"
                  y="180"
                  textAnchor="middle"
                  fill="#991b1b"
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  −{lossA}
                </text>
                <text
                  x="182"
                  y="196"
                  textAnchor="middle"
                  fill="#7f1d1d"
                  fontSize="10"
                  fontWeight="700"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? 'توقف (STOPPED)' : 'STOPPED'}
                </text>

                {/* LOSS TRAY 2: SLOW */}
                <rect
                  x="308"
                  y="152"
                  width="104"
                  height="52"
                  rx="6"
                  fill={`url(#${uid}-tray-amber)`}
                  stroke="#d97706"
                  strokeWidth="1.6"
                />
                <rect
                  x="308"
                  y="152"
                  width="104"
                  height="7"
                  rx="3"
                  fill="#d97706"
                />
                <text
                  x="360"
                  y="180"
                  textAnchor="middle"
                  fill="#92400e"
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  −{lossP}
                </text>
                <text
                  x="360"
                  y="196"
                  textAnchor="middle"
                  fill="#78350f"
                  fontSize="10"
                  fontWeight="700"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? 'بطء (SLOW)' : 'SLOW'}
                </text>

                {/* LOSS TRAY 3: SCRAP */}
                <rect
                  x="486"
                  y="152"
                  width="104"
                  height="52"
                  rx="6"
                  fill={`url(#${uid}-tray-pink)`}
                  stroke="#db2777"
                  strokeWidth="1.6"
                />
                <rect
                  x="486"
                  y="152"
                  width="104"
                  height="7"
                  rx="3"
                  fill="#db2777"
                />
                <text
                  x="538"
                  y="180"
                  textAnchor="middle"
                  fill="#9d174d"
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  −{lossQ}
                </text>
                <text
                  x="538"
                  y="196"
                  textAnchor="middle"
                  fill="#831843"
                  fontSize="10"
                  fontWeight="700"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? 'مرفوض (SCRAP)' : 'SCRAP'}
                </text>

                {/* GOOD UNITS OUTPUT (Right) */}
                <rect
                  x="642"
                  y="40"
                  width="100"
                  height="80"
                  rx="8"
                  fill="#0f172a"
                  stroke={trueOee >= 85 ? '#10b981' : '#f97316'}
                  strokeWidth="2.4"
                />
                {/* Proportional fill meter inside output */}
                <rect
                  x="652"
                  y="50"
                  width="80"
                  height="10"
                  rx="3"
                  fill="#334155"
                />
                <rect
                  x="652"
                  y="50"
                  width={Math.max(4, (80 * trueOee) / 100)}
                  height="10"
                  rx="3"
                  fill={trueOee >= 85 ? '#34d399' : '#fb923c'}
                />
                <text
                  x="692"
                  y="88"
                  textAnchor="middle"
                  fill={trueOee >= 85 ? '#6ee7b7' : '#fdba74'}
                  fontSize="20"
                  fontWeight="800"
                  fontFamily="ui-monospace, monospace"
                >
                  {trueOee.toFixed(1)}
                </text>
                <text
                  x="692"
                  y="108"
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize="10"
                  fontWeight="700"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? 'وحدة سليمة' : 'GOOD UNITS'}
                </text>
              </svg>
            </div>

            {/* High-contrast KPI Comparison Strip */}
            <div className="grid gap-2.5 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-2.5 text-center">
                <div className="text-[11px] font-semibold text-slate-200">
                  {isAr ? 'المتوسط الخادع' : 'Misleading Average'}
                </div>
                <div
                  dir="ltr"
                  className="font-mono text-xl font-extrabold text-slate-200"
                >
                  {naiveAvg.toFixed(1)}%
                </div>
              </div>
              <div className="rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-2.5 text-center">
                <div className="text-[11px] font-semibold text-slate-200">
                  {isAr ? 'OEE الحقيقي (ضرب)' : 'True OEE (Multiply)'}
                </div>
                <div
                  dir="ltr"
                  className={`font-mono text-xl font-extrabold ${
                    trueOee >= 85 ? 'text-emerald-300' : 'text-orange-300'
                  }`}
                >
                  {trueOee.toFixed(1)}%
                </div>
              </div>
              <div className="rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-2.5 text-center">
                <div className="text-[11px] font-semibold text-slate-200">
                  {isAr ? 'الفجوة الوهمية' : 'Phantom Gap'}
                </div>
                <div
                  dir="ltr"
                  className="font-mono text-xl font-extrabold text-rose-400"
                >
                  -{phantomGap.toFixed(1)}%
                </div>
              </div>
            </div>

            {/* Sliders */}
            <div className="grid gap-2.5 sm:grid-cols-3">
              <label className="rounded-lg border border-slate-300 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex justify-between text-xs font-bold text-sky-800 dark:text-sky-300">
                  <span>{isAr ? 'الإتاحة (A)' : 'Availability (A)'}</span>
                  <span dir="ltr" className="font-mono">
                    {a}%
                  </span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={a}
                  onChange={(e) => setA(Number(e.target.value))}
                  className="mt-1.5 w-full cursor-pointer accent-sky-600"
                />
              </label>
              <label className="rounded-lg border border-slate-300 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex justify-between text-xs font-bold text-amber-800 dark:text-amber-300">
                  <span>{isAr ? 'الأداء (P)' : 'Performance (P)'}</span>
                  <span dir="ltr" className="font-mono">
                    {p}%
                  </span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={p}
                  onChange={(e) => setP(Number(e.target.value))}
                  className="mt-1.5 w-full cursor-pointer accent-amber-600"
                />
              </label>
              <label className="rounded-lg border border-slate-300 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex justify-between text-xs font-bold text-rose-800 dark:text-rose-300">
                  <span>{isAr ? 'الجودة (Q)' : 'Quality (Q)'}</span>
                  <span dir="ltr" className="font-mono">
                    {q}%
                  </span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={q}
                  onChange={(e) => setQ(Number(e.target.value))}
                  className="mt-1.5 w-full cursor-pointer accent-rose-600"
                />
              </label>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <PlantRadialGauge
              uid={uid}
              title={
                isAr
                  ? 'المصنع (أ) — مشكلة صيانة'
                  : 'Plant Alpha — Maintenance Issue'
              }
              accent="sky"
              a={alpha.a}
              p={alpha.p}
              q={alpha.q}
              oee={alpha.oee}
              bottleneckKey="a"
              bottleneckLabel={
                isAr
                  ? 'عنق الزجاجة: الإتاحة (الصيانة)'
                  : 'Bottleneck: Availability (Maintenance)'
              }
              remedy={
                isAr
                  ? 'التشخيص الصحيح: الأعطال المفاجئة وتغيير القوالب هما عنق الزجاجة. العلاج: RCM ومراقبة اهتزاز CBM وتقنية SMED.'
                  : 'Diagnosis: Breakdowns and slow changeovers dominate. Remedy: RCM, CBM vibration diagnostics, and SMED.'
              }
              isAr={isAr}
            />

            <PlantRadialGauge
              uid={uid}
              title={
                isAr
                  ? 'المصنع (ب) — مشكلة تشغيل وسرعة'
                  : 'Plant Beta — Operations Issue'
              }
              accent="amber"
              a={beta.a}
              p={beta.p}
              q={beta.q}
              oee={beta.oee}
              bottleneckKey="p"
              bottleneckLabel={
                isAr
                  ? 'عنق الزجاجة: الأداء (التشغيل)'
                  : 'Bottleneck: Performance (Operations)'
              }
              remedy={
                isAr
                  ? 'التشخيص الصحيح: الماكينة متاحة 96% لكن التوقفات الدقيقة وبطء الدورة يسرقان 30%. العلاج: رصد آلي وضبط سرعة التشغيل القياسية.'
                  : 'Diagnosis: Availability is already 96%, yet micro-stops and slow speed erase 30%. Remedy: auto-logging and centerlining.'
              }
              isAr={isAr}
            />
          </div>
        )}
      </div>
    </figure>
  );
}
