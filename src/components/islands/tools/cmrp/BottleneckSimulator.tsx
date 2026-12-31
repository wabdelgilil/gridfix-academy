import { useId, useState } from 'react';

interface BottleneckSimulatorProps {
  lang?: 'ar' | 'en';
}

interface Stage {
  id: 'wash' | 'fill' | 'cap' | 'pack';
  nameAr: string;
  nameEn: string;
  shortAr: string;
  shortEn: string;
  rate: number;
}

const initialStages: Stage[] = [
  {
    id: 'wash',
    nameAr: 'الغسيل والتعقيم',
    nameEn: 'Washing & Sterilizing',
    shortAr: 'الغسيل',
    shortEn: 'Wash',
    rate: 120,
  },
  {
    id: 'fill',
    nameAr: 'التعبئة الدقيقة',
    nameEn: 'Precision Filling',
    shortAr: 'التعبئة',
    shortEn: 'Fill',
    rate: 80,
  },
  {
    id: 'cap',
    nameAr: 'كبس الأغطية',
    nameEn: 'Capping',
    shortAr: 'التغطية',
    shortEn: 'Cap',
    rate: 110,
  },
  {
    id: 'pack',
    nameAr: 'التغليف الكرتوني',
    nameEn: 'Carton Packing',
    shortAr: 'التغليف',
    shortEn: 'Pack',
    rate: 130,
  },
];

interface Preset {
  id: string;
  labelAr: string;
  labelEn: string;
  rates: Record<Stage['id'], number>;
}

const PRESETS: Preset[] = [
  {
    id: 'default',
    labelAr: 'الافتراضي (اختناق التعبئة)',
    labelEn: 'Default (Fill 80)',
    rates: { wash: 120, fill: 80, cap: 110, pack: 130 },
  },
  {
    id: 'balanced',
    labelAr: 'خط متوازن (120)',
    labelEn: 'Balanced (120)',
    rates: { wash: 120, fill: 120, cap: 120, pack: 120 },
  },
  {
    id: 'packer',
    labelAr: 'نقل الاختناق للتغليف (60)',
    labelEn: 'Packer Bottleneck (60)',
    rates: { wash: 120, fill: 115, cap: 110, pack: 60 },
  },
];

const STATION_CENTERS: Record<Stage['id'], number> = {
  wash: 115,
  fill: 305,
  cap: 495,
  pack: 685,
};

const ROLLER_X = [
  50, 108, 166, 224, 282, 340, 398, 456, 514, 572, 630, 688, 746,
];

const PROFIT_PER_UNIT = 5;
const MAX_RATE = 200;
const BAR_TOP_Y = 150;
const BAR_BOTTOM_Y = 206;
const BAR_MAX_H = BAR_BOTTOM_Y - BAR_TOP_Y; // 56px
const FLOOR_Y = 214;
const BELT_TOP_Y = 124;

// Precomputed pyramid coordinates (relative dx, row) for up to 10 stacked bottles
const WIP_STACK_OFFSETS: ReadonlyArray<{ dx: number; dy: number }> = [
  { dx: -18, dy: 0 },
  { dx: -6, dy: 0 },
  { dx: 6, dy: 0 },
  { dx: 18, dy: 0 },
  { dx: -12, dy: -16 },
  { dx: 0, dy: -16 },
  { dx: 12, dy: -16 },
  { dx: -6, dy: -32 },
  { dx: 6, dy: -32 },
  { dx: 0, dy: -48 },
];

export default function BottleneckSimulator({
  lang = 'ar',
}: BottleneckSimulatorProps) {
  const [stages, setStages] = useState<Stage[]>(initialStages);
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const isAr = lang === 'ar';

  const updateRate = (id: Stage['id'], rate: number) => {
    setStages((prev) => prev.map((s) => (s.id === id ? { ...s, rate } : s)));
  };

  const applyPreset = (preset: Preset) => {
    setStages((prev) =>
      prev.map((s) => ({ ...s, rate: preset.rates[s.id] ?? s.rate }))
    );
  };

  const activePresetId = PRESETS.find((preset) =>
    stages.every((s) => preset.rates[s.id] === s.rate)
  )?.id;

  const bottleneckRate = Math.min(...stages.map((s) => s.rate));
  const maxRate = Math.max(...stages.map((s) => s.rate));
  const bottleneck = stages.find((s) => s.rate === bottleneckRate) ?? stages[0];
  const bottleneckIndex = stages.findIndex((s) => s.id === bottleneck.id);
  const bottleneckCx = STATION_CENTERS[bottleneck.id];
  const bottleneckName = isAr ? bottleneck.nameAr : bottleneck.nameEn;

  const upstream = bottleneckIndex > 0 ? stages[bottleneckIndex - 1] : null;
  const wip =
    upstream && upstream.rate > bottleneckRate
      ? upstream.rate - bottleneckRate
      : 0;
  const wipUnitCount =
    wip > 0 ? Math.min(10, Math.max(1, Math.ceil(wip / 12))) : 0;
  const wipCenterX =
    bottleneckIndex > 0
      ? (STATION_CENTERS[stages[bottleneckIndex - 1].id] + bottleneckCx) / 2
      : 0;
  const highestWipOffset =
    wipUnitCount > 0 ? WIP_STACK_OFFSETS[wipUnitCount - 1].dy : 0;
  const wipBadgeY = Math.max(40, BELT_TOP_Y + highestWipOffset - 30);

  const hourlyLoss = bottleneckRate * 60 * PROFIT_PER_UNIT;
  const lineBalancePct =
    maxRate > 0 ? Math.round((bottleneckRate / maxRate) * 100) : 100;
  const capLineY = BAR_BOTTOM_Y - (bottleneckRate / MAX_RATE) * BAR_MAX_H;

  // Gradient / filter IDs scoped per component instance
  const metalBodyId = `${uid}-metal`;
  const metalDarkId = `${uid}-metal-dark`;
  const hopperGradId = `${uid}-hopper`;
  const floorDeckId = `${uid}-floor`;
  const beltGradId = `${uid}-belt`;
  const railGradId = `${uid}-rail`;
  const bottleGradId = `${uid}-bottle`;
  const bottleWipGradId = `${uid}-bottle-wip`;
  const cartonTopId = `${uid}-carton-top`;
  const cartonSideId = `${uid}-carton-side`;
  const bnHaloId = `${uid}-bn-halo`;
  const barBnGradId = `${uid}-bar-bn`;
  const barOkGradId = `${uid}-bar-ok`;
  const gridPatternId = `${uid}-grid`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Top objective header strip */}
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'محاكي الاختناق التفاعلي — سرعة الخط يحكمها أضعف محطة'
            : 'Interactive Bottleneck Simulator — Line Throughput Equals the Slowest Stage'}
        </span>
        <span
          dir="ltr"
          className="rounded-md border border-slate-300 bg-[#F7F5F0] px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300"
        >
          TOC · {bottleneckRate} bpm
        </span>
      </figcaption>

      <div className="space-y-4 bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* Preset strip */}
        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                  isActive
                    ? 'border-amber-700 bg-amber-700 text-white shadow-xs dark:border-amber-500 dark:bg-amber-600'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-[#EFECE4] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {isAr ? preset.labelAr : preset.labelEn}
              </button>
            );
          })}
        </div>

        {/* 3D Animated Production-Line SVG */}
        <div className="overflow-hidden rounded-xl border border-slate-300 bg-[#F7F5F0] dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 800 265"
            className="block h-auto w-full select-none"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? `خط إنتاج بأربع محطات. نقطة الاختناق الحالية هي ${bottleneckName} بسرعة ${bottleneckRate} زجاجة في الدقيقة`
                : `Four-stage production line. Active bottleneck is ${bottleneckName} at ${bottleneckRate} bottles per minute`
            }
          >
            <defs>
              {/* Subtle drafting grid */}
              <pattern
                id={gridPatternId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#64748b"
                  strokeOpacity="0.09"
                  strokeWidth="0.6"
                />
              </pattern>

              {/* Brushed stainless gradients */}
              <linearGradient id={metalBodyId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="28%" stopColor="#e2e8f0" />
                <stop offset="52%" stopColor="#f8fafc" />
                <stop offset="78%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>

              <linearGradient id={metalDarkId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="50%" stopColor="#475569" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              <linearGradient id={hopperGradId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="30%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#f1f5f9" />
                <stop offset="80%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>

              <linearGradient id={floorDeckId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="18%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>

              <linearGradient id={beltGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>

              <linearGradient id={railGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>

              <linearGradient id={bottleGradId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="45%" stopColor="#7dd3fc" />
                <stop offset="100%" stopColor="#0369a1" />
              </linearGradient>

              <linearGradient id={bottleWipGradId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#be123c" />
                <stop offset="45%" stopColor="#fda4af" />
                <stop offset="100%" stopColor="#9f1239" />
              </linearGradient>

              <linearGradient id={cartonTopId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e6c38d" />
                <stop offset="100%" stopColor="#c69653" />
              </linearGradient>

              <linearGradient id={cartonSideId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b98643" />
                <stop offset="100%" stopColor="#8c5f27" />
              </linearGradient>

              <radialGradient id={bnHaloId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.40" />
                <stop offset="55%" stopColor="#dc2626" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
              </radialGradient>

              <linearGradient id={barBnGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="60%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#b91c1c" />
              </linearGradient>

              <linearGradient id={barOkGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2dd4bf" />
                <stop offset="55%" stopColor="#0d9488" />
                <stop offset="100%" stopColor="#0f766e" />
              </linearGradient>
            </defs>

            {/* Drafting grid */}
            <rect
              x="0"
              y="0"
              width="800"
              height="265"
              fill={`url(#${gridPatternId})`}
            />

            {/* Subtle scale reference lines inside the capacity bay band */}
            <g stroke="#64748b" strokeOpacity="0.22" strokeWidth="0.6">
              <line
                x1="36"
                y1={BAR_TOP_Y}
                x2="764"
                y2={BAR_TOP_Y}
                strokeDasharray="2 4"
              />
              <line
                x1="36"
                y1={BAR_TOP_Y + BAR_MAX_H / 2}
                x2="764"
                y2={BAR_TOP_Y + BAR_MAX_H / 2}
                strokeDasharray="2 4"
              />
            </g>
            <text
              x="29"
              y={BAR_TOP_Y + 3}
              textAnchor="end"
              fontSize="7.5"
              fontFamily="monospace"
              fill="#64748b"
            >
              200
            </text>
            <text
              x="29"
              y={BAR_TOP_Y + BAR_MAX_H / 2 + 3}
              textAnchor="end"
              fontSize="7.5"
              fontFamily="monospace"
              fill="#64748b"
            >
              100
            </text>
            <text
              x="29"
              y={BAR_BOTTOM_Y + 2}
              textAnchor="end"
              fontSize="7.5"
              fontFamily="monospace"
              fill="#64748b"
            >
              0
            </text>

            {/* Active bottleneck glow halo */}
            <ellipse
              cx={bottleneckCx}
              cy={88}
              rx={74}
              ry={60}
              fill={`url(#${bnHaloId})`}
              className="gf-pulse-heat"
              style={{
                transformOrigin: `${bottleneckCx}px 88px`,
                transformBox: 'view-box',
              }}
            />

            {/* Overhead flow direction arrows between stations */}
            {[210, 400, 590].map((ax) => (
              <g key={`flow-${ax}`} opacity="0.55">
                <line
                  x1={ax - 12}
                  y1={113}
                  x2={ax + 8}
                  y2={113}
                  stroke="#475569"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <polygon
                  points={`${ax + 7},109.5 ${ax + 14},113 ${ax + 7},116.5`}
                  fill="#475569"
                />
              </g>
            ))}

            {/* ═══ STATION 1: WASHING & STERILIZING (cx=115) ═══ */}
            <g>
              {/* Water inlet riser */}
              <rect
                x="83"
                y="42"
                width="7"
                height="16"
                fill={`url(#${metalBodyId})`}
                stroke="#475569"
                strokeWidth="0.7"
              />
              <rect x="80" y="40" width="13" height="4" rx="1" fill="#475569" />
              {/* Pressure gauge dial */}
              <circle
                cx="86.5"
                cy="50"
                r="5"
                fill="#f8fafc"
                stroke="#334155"
                strokeWidth="1"
              />
              <line
                x1="86.5"
                y1="50"
                x2="89.5"
                y2="47.5"
                stroke="#dc2626"
                strokeWidth="1"
              />
              {/* Main stainless spray tunnel arch */}
              <path
                d="M 69 124 L 69 68 Q 69 54 83 54 L 147 54 Q 161 54 161 68 L 161 124 Z"
                fill={`url(#${metalBodyId})`}
                stroke="#334155"
                strokeWidth="1.2"
              />
              {/* Top brushed bevel strip */}
              <path
                d="M 76 62 Q 76 57 83 57 L 147 57 Q 154 57 154 62 L 154 68 L 76 68 Z"
                fill={`url(#${metalDarkId})`}
              />
              {/* Interior chamber opening */}
              <rect
                x="78"
                y="72"
                width="74"
                height="52"
                rx="4"
                fill="#0f172a"
                stroke="#475569"
                strokeWidth="1"
              />
              {/* Curved stainless nozzle arch */}
              <path
                d="M 85 112 A 30 30 0 0 1 145 112"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="2.4"
              />
              {/* Brass spray nozzles */}
              {[94, 104, 115, 126, 136].map((nx, idx) => {
                const ny = idx === 2 ? 82 : idx === 1 || idx === 3 ? 84.5 : 91;
                return (
                  <g key={`nozzle-${nx}`}>
                    <circle
                      cx={nx}
                      cy={ny}
                      r="2.2"
                      fill="#f59e0b"
                      stroke="#78350f"
                      strokeWidth="0.6"
                    />
                    <path
                      d={`M ${nx} ${ny + 2} Q ${nx + (115 - nx) * 0.2} ${ny + 13} ${nx + (115 - nx) * 0.35} 120`}
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="1"
                      strokeDasharray="2 2.5"
                      strokeOpacity="0.8"
                    />
                  </g>
                );
              })}
              {/* Water mist arcs */}
              <path
                d="M 96 104 Q 115 92 134 104"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="1"
                strokeDasharray="3 3"
                strokeOpacity="0.7"
              />
              {/* Glass bottle inside washer */}
              <rect
                x="110"
                y="108"
                width="10"
                height="16"
                rx="2"
                fill={`url(#${bottleGradId})`}
              />
              <rect
                x="112.5"
                y="104"
                width="5"
                height="4.5"
                rx="0.8"
                fill="#bae6fd"
              />
            </g>

            {/* ═══ STATION 2: PRECISION FILLING (cx=305) ═══ */}
            <g>
              {/* Side gantry columns */}
              <rect
                x="260"
                y="78"
                width="10"
                height="46"
                fill={`url(#${metalBodyId})`}
                stroke="#334155"
                strokeWidth="1"
              />
              <rect
                x="340"
                y="78"
                width="10"
                height="46"
                fill={`url(#${metalBodyId})`}
                stroke="#334155"
                strokeWidth="1"
              />
              {/* Vertical stainless hopper tank */}
              <ellipse
                cx="305"
                cy="46"
                rx="27"
                ry="6"
                fill={`url(#${metalDarkId})`}
                stroke="#334155"
                strokeWidth="1"
              />
              <rect
                x="278"
                y="46"
                width="54"
                height="32"
                fill={`url(#${hopperGradId})`}
                stroke="#334155"
                strokeWidth="1.1"
              />
              {/* Tank clamp ring & bolts */}
              <rect
                x="276"
                y="45"
                width="58"
                height="4"
                rx="1"
                fill="#475569"
              />
              {[-22, -11, 0, 11, 22].map((dx) => (
                <circle
                  key={`bolt-${dx}`}
                  cx={305 + dx}
                  cy={47}
                  r="1"
                  fill="#e2e8f0"
                />
              ))}
              {/* Translucent sight glass with liquid level */}
              <rect
                x="297"
                y="53"
                width="16"
                height="19"
                rx="2"
                fill="#0f172a"
                stroke="#475569"
                strokeWidth="0.9"
              />
              <rect
                x="298.5"
                y="59"
                width="13"
                height="11.5"
                rx="1"
                fill="#38bdf8"
                fillOpacity="0.85"
              />
              <line
                x1="298.5"
                y1="62"
                x2="303"
                y2="62"
                stroke="#f8fafc"
                strokeWidth="0.6"
                strokeOpacity="0.6"
              />
              <line
                x1="298.5"
                y1="66"
                x2="303"
                y2="66"
                stroke="#f8fafc"
                strokeWidth="0.6"
                strokeOpacity="0.6"
              />
              {/* Conical bottom funnel */}
              <polygon
                points="278,78 332,78 318,91 292,91"
                fill={`url(#${metalBodyId})`}
                stroke="#334155"
                strokeWidth="1.1"
              />
              {/* Multi-head filler manifold */}
              <rect
                x="266"
                y="90"
                width="78"
                height="10"
                rx="2"
                fill={`url(#${metalDarkId})`}
                stroke="#1e293b"
                strokeWidth="1"
              />
              {/* 4 filler nozzles + active filling streams */}
              {[281, 297, 313, 329].map((nx) => (
                <g key={`filler-${nx}`}>
                  <rect
                    x={nx - 2.2}
                    y="100"
                    width="4.4"
                    height="7"
                    fill="#cbd5e1"
                    stroke="#334155"
                    strokeWidth="0.7"
                  />
                  <line
                    x1={nx}
                    y1="107"
                    x2={nx}
                    y2="121"
                    stroke="#0ea5e9"
                    strokeWidth="1.4"
                    strokeDasharray="3 2"
                  />
                </g>
              ))}
              {/* Bottles on belt under nozzles */}
              {[297, 313].map((bx) => (
                <g key={`fbot-${bx}`}>
                  <rect
                    x={bx - 5}
                    y="110"
                    width="10"
                    height="14"
                    rx="2"
                    fill={`url(#${bottleGradId})`}
                  />
                  <rect
                    x={bx - 2.3}
                    y="106.5"
                    width="4.6"
                    height="4"
                    rx="0.6"
                    fill="#bae6fd"
                  />
                </g>
              ))}
            </g>

            {/* ═══ STATION 3: CAPPING (cx=495) ═══ */}
            <g>
              {/* Frame backplate */}
              <path
                d="M 454 124 L 454 66 Q 454 58 462 58 L 534 58 Q 542 58 542 66 L 542 124 L 528 124 L 528 70 L 468 70 L 468 124 Z"
                fill={`url(#${metalBodyId})`}
                stroke="#334155"
                strokeWidth="1.1"
              />
              {/* Cap feeder bowl */}
              <path
                d="M 454 46 L 484 46 L 478 58 L 460 58 Z"
                fill={`url(#${metalDarkId})`}
                stroke="#1e293b"
                strokeWidth="1"
              />
              {/* Gravity cap chute */}
              <path
                d="M 472 58 L 488 76 L 483 80 L 466 58 Z"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="0.8"
              />
              {/* Stacked caps inside chute */}
              {[0, 1, 2].map((i) => (
                <rect
                  key={`cap-chute-${i}`}
                  x={471 + i * 4.5}
                  y={61 + i * 5}
                  width="6"
                  height="2.6"
                  rx="0.8"
                  fill="#d97706"
                  transform={`rotate(48 ${474 + i * 4.5} ${62.3 + i * 5})`}
                />
              ))}
              {/* Vertical capping chuck shaft */}
              <rect
                x="492"
                y="60"
                width="6"
                height="44"
                fill={`url(#${metalDarkId})`}
              />
              {/* Rotary turret star-wheel head */}
              <g
                className="gf-spin"
                style={{
                  transformOrigin: '495px 90px',
                  transformBox: 'view-box',
                }}
              >
                <circle
                  cx="495"
                  cy="90"
                  r="18"
                  fill={`url(#${metalBodyId})`}
                  stroke="#334155"
                  strokeWidth="1.2"
                />
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <line
                    key={`spoke-${deg}`}
                    x1="495"
                    y1="90"
                    x2={495 + 14 * Math.cos((deg * Math.PI) / 180)}
                    y2={90 + 14 * Math.sin((deg * Math.PI) / 180)}
                    stroke="#475569"
                    strokeWidth="2.2"
                  />
                ))}
                <circle
                  cx="495"
                  cy="90"
                  r="5"
                  fill="#1e293b"
                  stroke="#cbd5e1"
                  strokeWidth="1.2"
                />
              </g>
              {/* Capping piston press head */}
              <rect
                x="488"
                y="106"
                width="14"
                height="5"
                rx="1"
                fill="#334155"
              />
              {/* Bottle receiving cap */}
              <rect
                x="490"
                y="112"
                width="10"
                height="12"
                rx="2"
                fill={`url(#${bottleGradId})`}
              />
              <rect
                x="491"
                y="109.5"
                width="8"
                height="3"
                rx="0.8"
                fill="#d97706"
              />
            </g>

            {/* ═══ STATION 4: CARTON PACKING (cx=685) ═══ */}
            <g>
              {/* Overhead pneumatic actuator */}
              <rect
                x="676"
                y="46"
                width="18"
                height="14"
                rx="2"
                fill={`url(#${metalDarkId})`}
                stroke="#1e293b"
                strokeWidth="1"
              />
              <rect
                x="682"
                y="60"
                width="6"
                height="14"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="0.7"
              />
              {/* Sculpted boxer gantry frame */}
              <rect
                x="638"
                y="60"
                width="94"
                height="64"
                rx="4"
                fill={`url(#${metalBodyId})`}
                stroke="#334155"
                strokeWidth="1.2"
              />
              {/* Safety amber trim bar */}
              <rect
                x="638"
                y="60"
                width="94"
                height="7"
                rx="3"
                fill="#d97706"
              />
              {/* Recessed interior sight window */}
              <rect
                x="647"
                y="74"
                width="60"
                height="50"
                rx="2"
                fill="#0f172a"
                stroke="#475569"
                strokeWidth="1"
              />
              {/* Twin guide rods */}
              <rect x="656" y="76" width="3" height="34" fill="#94a3b8" />
              <rect x="695" y="76" width="3" height="34" fill="#94a3b8" />
              {/* Grouped bottles entering carton */}
              {[664, 675, 686].map((bx) => (
                <g key={`pbot-${bx}`}>
                  <rect
                    x={bx - 4}
                    y="109"
                    width="8"
                    height="14"
                    rx="1.5"
                    fill={`url(#${bottleGradId})`}
                  />
                  <rect
                    x={bx - 3.2}
                    y="106.5"
                    width="6.4"
                    height="2.6"
                    rx="0.6"
                    fill="#d97706"
                  />
                </g>
              ))}
              {/* Folded 3D corrugated carton output */}
              <g>
                <polygon
                  points="712,102 746,102 752,96 718,96"
                  fill={`url(#${cartonTopId})`}
                  stroke="#78350f"
                  strokeWidth="0.9"
                />
                <rect
                  x="712"
                  y="102"
                  width="34"
                  height="22"
                  fill={`url(#${cartonSideId})`}
                  stroke="#78350f"
                  strokeWidth="0.9"
                />
                {/* Tape seam */}
                <line
                  x1="715"
                  y1="99"
                  x2="749"
                  y2="99"
                  stroke="#f8fafc"
                  strokeWidth="1.6"
                  strokeOpacity="0.6"
                />
                <line
                  x1="729"
                  y1="102"
                  x2="729"
                  y2="110"
                  stroke="#f8fafc"
                  strokeWidth="2.2"
                  strokeOpacity="0.45"
                />
                {/* 3D right flank */}
                <polygon
                  points="746,102 752,96 752,118 746,124"
                  fill="#78350f"
                  fillOpacity="0.7"
                  stroke="#451a03"
                  strokeWidth="0.8"
                />
              </g>
            </g>

            {/* ═══ LIVE WIP PILE-UP STACK (before bottleneck station) ═══ */}
            {wip > 0 && wipUnitCount > 0 && (
              <g>
                {/* Soft crimson highlight plate behind WIP stack */}
                <rect
                  x={wipCenterX - 28}
                  y={BELT_TOP_Y + highestWipOffset - 10}
                  width="56"
                  height={Math.abs(highestWipOffset) + 12}
                  rx="4"
                  fill="#be123c"
                  fillOpacity="0.14"
                  stroke="#e11d48"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                {WIP_STACK_OFFSETS.slice(0, wipUnitCount).map((off, idx) => {
                  const ux = wipCenterX + off.dx;
                  const uy = BELT_TOP_Y + off.dy - 14;
                  return (
                    <g key={`wip-${idx}`}>
                      <rect
                        x={ux - 4.5}
                        y={uy + 2}
                        width="9"
                        height="12"
                        rx="1.6"
                        fill={`url(#${bottleWipGradId})`}
                        stroke="#881337"
                        strokeWidth="0.6"
                      />
                      <rect
                        x={ux - 2.6}
                        y={uy - 0.5}
                        width="5.2"
                        height="2.8"
                        rx="0.6"
                        fill="#fecdd3"
                      />
                    </g>
                  );
                })}
                {/* Crisp WIP readout badge */}
                <rect
                  x={wipCenterX - 36}
                  y={wipBadgeY}
                  width="72"
                  height="16"
                  rx="8"
                  fill="#be123c"
                  stroke="#fecdd3"
                  strokeWidth="0.8"
                />
                <text
                  x={wipCenterX}
                  y={wipBadgeY + 11}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="monospace"
                  fill="#ffffff"
                >
                  WIP +{wip}/m
                </text>
              </g>
            )}

            {/* ═══ CONTINUOUS CONVEYOR BELT & SPINNING ROLLERS ═══ */}
            <g>
              {/* Dark belt track */}
              <rect
                x="28"
                y={BELT_TOP_Y}
                width="744"
                height="6"
                rx="3"
                fill={`url(#${beltGradId})`}
              />
              {/* Animated belt tread ticks */}
              <line
                x1="34"
                y1={BELT_TOP_Y + 3}
                x2="766"
                y2={BELT_TOP_Y + 3}
                stroke="#94a3b8"
                strokeWidth="1.2"
                strokeDasharray="6 10"
                strokeOpacity="0.6"
                className="gf-shaft-scroll"
              />
              {/* Metallic side rail */}
              <rect
                x="26"
                y={BELT_TOP_Y + 6}
                width="748"
                height="12"
                rx="2"
                fill={`url(#${railGradId})`}
                stroke="#334155"
                strokeWidth="1"
              />
              {/* End-cap roller guards */}
              <circle
                cx="32"
                cy="136"
                r="6"
                fill="#475569"
                stroke="#1e293b"
                strokeWidth="1"
              />
              <circle
                cx="768"
                cy="136"
                r="6"
                fill="#475569"
                stroke="#1e293b"
                strokeWidth="1"
              />
              {/* Spinning steel conveyor rollers */}
              {ROLLER_X.map((rx) => (
                <g
                  key={`roller-${rx}`}
                  className="gf-spin"
                  style={{
                    transformOrigin: `${rx}px 136px`,
                    transformBox: 'view-box',
                  }}
                >
                  <circle
                    cx={rx}
                    cy="136"
                    r="4.2"
                    fill="#e2e8f0"
                    stroke="#334155"
                    strokeWidth="0.9"
                  />
                  <line
                    x1={rx - 3.2}
                    y1="136"
                    x2={rx + 3.2}
                    y2="136"
                    stroke="#475569"
                    strokeWidth="0.8"
                  />
                  <line
                    x1={rx}
                    y1="132.8"
                    x2={rx}
                    y2="139.2"
                    stroke="#475569"
                    strokeWidth="0.8"
                  />
                  <circle cx={rx} cy="136" r="1.3" fill="#0f172a" />
                </g>
              ))}
            </g>

            {/* ═══ MACHINE SUPPORT LEGS + CAPACITY BAR BAYS (y=142..214) ═══ */}
            {stages.map((stage) => {
              const cx = STATION_CENTERS[stage.id];
              const isBn = stage.id === bottleneck.id;
              const barH = Math.max(4, (stage.rate / MAX_RATE) * BAR_MAX_H);
              const barY = BAR_BOTTOM_Y - barH;
              const excess = stage.rate - bottleneckRate;

              return (
                <g key={`bay-${stage.id}`}>
                  {/* Left & right bolted steel legs reaching floor deck y=214 */}
                  <rect
                    x={cx - 50}
                    y="142"
                    width="8"
                    height={FLOOR_Y - 142}
                    fill={`url(#${metalBodyId})`}
                    stroke="#334155"
                    strokeWidth="0.9"
                  />
                  <rect
                    x={cx + 42}
                    y="142"
                    width="8"
                    height={FLOOR_Y - 142}
                    fill={`url(#${metalBodyId})`}
                    stroke="#334155"
                    strokeWidth="0.9"
                  />
                  {/* Bolted baseplate flanges flush on FLOOR_Y=214 */}
                  <rect
                    x={cx - 54}
                    y={FLOOR_Y - 4}
                    width="16"
                    height="4"
                    fill="#334155"
                  />
                  <rect
                    x={cx + 38}
                    y={FLOOR_Y - 4}
                    width="16"
                    height="4"
                    fill="#334155"
                  />

                  {/* Recessed capacity bar housing between legs */}
                  <rect
                    x={cx - 38}
                    y={BAR_TOP_Y - 2}
                    width="76"
                    height={BAR_MAX_H + 4}
                    rx="3"
                    fill="#0f172a"
                    stroke={isBn ? '#f59e0b' : '#475569'}
                    strokeWidth={isBn ? 1.8 : 1}
                    strokeDasharray={isBn ? '4 2' : undefined}
                  />

                  {/* Dynamic capacity bar fill */}
                  <rect
                    x={cx - 33}
                    y={barY}
                    width="66"
                    height={barH}
                    rx="2"
                    fill={
                      isBn ? `url(#${barBnGradId})` : `url(#${barOkGradId})`
                    }
                    className="transition-all duration-300 motion-reduce:transition-none"
                  />

                  {/* Capacity numeric readout inside/above bar */}
                  <text
                    x={cx}
                    y={Math.min(BAR_BOTTOM_Y - 4, barY + 12)}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="800"
                    fontFamily="monospace"
                    fill="#ffffff"
                  >
                    {stage.rate}
                  </text>

                  {/* Tiny excess pill inside top-right corner of bay */}
                  {!isBn && excess > 0 && (
                    <text
                      x={cx + 33}
                      y={BAR_TOP_Y + 8}
                      textAnchor="end"
                      fontSize="7.5"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#5eead4"
                    >
                      +{excess}
                    </text>
                  )}
                </g>
              );
            })}

            {/* ═══ DASHED HORIZONTAL THROUGHPUT CAP LINE ═══ */}
            <g>
              <line
                x1="36"
                y1={capLineY}
                x2="764"
                y2={capLineY}
                stroke="#dc2626"
                strokeWidth="1.6"
                strokeDasharray="6 4"
              />
              {/* Right cap badge */}
              <rect
                x="738"
                y={capLineY - 8}
                width="48"
                height="16"
                rx="3"
                fill="#dc2626"
              />
              <text
                x="762"
                y={capLineY + 3.2}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="monospace"
                fill="#ffffff"
              >
                {bottleneckRate}
              </text>
            </g>

            {/* ═══ CHAMFERED FACTORY FLOOR DECK (y=214) ═══ */}
            <g>
              <polygon
                points={`20,${FLOOR_Y} 780,${FLOOR_Y} 788,${FLOOR_Y + 10} 12,${FLOOR_Y + 10}`}
                fill={`url(#${floorDeckId})`}
                stroke="#334155"
                strokeWidth="1"
              />
              <line
                x1="20"
                y1={FLOOR_Y + 1.5}
                x2="780"
                y2={FLOOR_Y + 1.5}
                stroke="#f8fafc"
                strokeWidth="1"
                strokeOpacity="0.6"
              />
              {/* Anchor deck seam ticks */}
              {[115, 210, 305, 400, 495, 590, 685].map((tx) => (
                <line
                  key={`deck-${tx}`}
                  x1={tx}
                  y1={FLOOR_Y + 2}
                  x2={tx}
                  y2={FLOOR_Y + 9}
                  stroke="#334155"
                  strokeWidth="0.8"
                  strokeOpacity="0.5"
                />
              ))}
            </g>

            {/* ═══ ACTIVE BOTTLENECK PULSING WARNING BEACON ═══ */}
            <g>
              <circle
                cx={bottleneckCx}
                cy={21}
                r="10"
                fill="#dc2626"
                fillOpacity="0.35"
                className="gf-beacon-ping-alert"
                style={{
                  transformOrigin: `${bottleneckCx}px 21px`,
                  transformBox: 'view-box',
                }}
              />
              <rect
                x={bottleneckCx - 42}
                y="11"
                width="84"
                height="20"
                rx="10"
                fill="#b91c1c"
                stroke="#fef3c7"
                strokeWidth="1.2"
              />
              {/* Clean vector warning triangle (zero emoji) */}
              <polygon
                points={`${bottleneckCx - 29},25 ${bottleneckCx - 23},15 ${bottleneckCx - 17},25`}
                fill="#fbbf24"
              />
              <line
                x1={bottleneckCx - 23}
                y1="18.2"
                x2={bottleneckCx - 23}
                y2="21.8"
                stroke="#78350f"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <circle cx={bottleneckCx - 23} cy="23.5" r="0.8" fill="#78350f" />
              <text
                x={bottleneckCx + 8}
                y="24.2"
                textAnchor="middle"
                fontSize="8.8"
                fontWeight="700"
                fill="#ffffff"
                style={{
                  direction: isAr ? 'rtl' : 'ltr',
                  unicodeBidi: 'plaintext',
                }}
              >
                {isAr ? 'الاختناق' : 'Bottleneck'}
              </text>
            </g>

            {/* ═══ STATION INDEX & SHORT LABELS BELOW FLOOR DECK ═══ */}
            {stages.map((stage, idx) => {
              const cx = STATION_CENTERS[stage.id];
              const isBn = stage.id === bottleneck.id;
              return (
                <g key={`lbl-${stage.id}`}>
                  <rect
                    x={cx - 46}
                    y={232}
                    width="92"
                    height="20"
                    rx="10"
                    fill={isBn ? '#fef3c7' : '#e2e8f0'}
                    stroke={isBn ? '#d97706' : '#94a3b8'}
                    strokeWidth={isBn ? 1.3 : 0.8}
                  />
                  <text
                    x={cx}
                    y={245.5}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill={isBn ? '#92400e' : '#1e293b'}
                    style={{
                      direction: isAr ? 'rtl' : 'ltr',
                      unicodeBidi: 'plaintext',
                    }}
                  >
                    {`${idx + 1}. ${isAr ? stage.shortAr : stage.shortEn}`}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Compact Dark KPI Strip (#0f172a) */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-600 bg-[#0f172a] p-4 text-white shadow-sm">
            <p className="text-xs font-bold text-slate-200">
              {isAr ? 'معدل الخط' : 'Line Throughput'}
            </p>
            <p
              dir="ltr"
              className={`mt-1.5 flex items-baseline gap-1 font-mono text-2xl font-extrabold tabular-nums text-emerald-400 ${isAr ? 'justify-end' : 'justify-start'}`}
            >
              <span>{bottleneckRate}</span>
              <span className="text-xs font-semibold text-slate-300">bpm</span>
            </p>
            <p className="mt-1.5 truncate text-[11px] font-medium text-slate-300">
              {isAr
                ? `تحكمه: ${bottleneckName}`
                : `Governed by ${bottleneckName}`}
            </p>
          </div>

          <div className="rounded-xl border border-slate-600 bg-[#0f172a] p-4 text-white shadow-sm">
            <p className="text-xs font-bold text-slate-200">
              {isAr ? 'تراكم WIP' : 'WIP Buildup'}
            </p>
            <p
              dir="ltr"
              className={`mt-1.5 flex items-baseline gap-1 font-mono text-2xl font-extrabold tabular-nums ${
                wip > 0 ? 'text-rose-400' : 'text-emerald-400'
              } ${isAr ? 'justify-end' : 'justify-start'}`}
            >
              <span>{wip > 0 ? `+${wip}` : '0'}</span>
              <span className="text-xs font-semibold text-slate-300">/min</span>
            </p>
            <p className="mt-1.5 truncate text-[11px] font-medium text-slate-300">
              {wip > 0
                ? isAr
                  ? `قبل ${bottleneckName}`
                  : `before ${bottleneckName}`
                : isAr
                  ? 'لا يوجد تكدس'
                  : 'No buildup'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-600 bg-[#0f172a] p-4 text-white shadow-sm">
            <p className="text-xs font-bold text-slate-200">
              {isAr ? 'قيمة ساعة الاختناق' : 'Bottleneck Stoppage Value'}
            </p>
            <p
              dir="ltr"
              className={`mt-1.5 flex items-baseline gap-1 font-mono text-2xl font-extrabold tabular-nums text-amber-400 ${isAr ? 'justify-end' : 'justify-start'}`}
            >
              <span>${hourlyLoss.toLocaleString('en-US')}</span>
              <span className="text-xs font-semibold text-slate-300">/hr</span>
            </p>
            <p className="mt-1.5 text-[11px] font-medium text-slate-300">
              {isAr
                ? 'ساعة توقف = مبيعات ضائعة'
                : '1 lost hr = 1 hr lost sales'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-600 bg-[#0f172a] p-4 text-white shadow-sm">
            <p className="text-xs font-bold text-slate-200">
              {isAr ? 'توازن الخط' : 'Line Balance'}
            </p>
            <p
              dir="ltr"
              className={`mt-1.5 font-mono text-2xl font-extrabold tabular-nums ${
                lineBalancePct >= 90
                  ? 'text-emerald-400'
                  : lineBalancePct >= 65
                    ? 'text-sky-400'
                    : 'text-amber-400'
              } ${isAr ? 'text-end' : 'text-start'}`}
            >
              {lineBalancePct}%
            </p>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-700">
              <div
                className={`h-full rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  lineBalancePct >= 90
                    ? 'bg-emerald-400'
                    : lineBalancePct >= 65
                      ? 'bg-sky-400'
                      : 'bg-amber-400'
                }`}
                style={{ width: `${lineBalancePct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Polished 4 Interactive Slider Cards */}
        <div className="grid gap-3 sm:grid-cols-2">
          {stages.map((stage, idx) => {
            const isBottleneck = stage.id === bottleneck.id;
            const stageName = isAr ? stage.nameAr : stage.nameEn;
            const excess = stage.rate - bottleneckRate;
            return (
              <div
                key={stage.id}
                className={`rounded-xl border p-3.5 transition-colors motion-reduce:transition-none ${
                  isBottleneck
                    ? 'border-amber-600 bg-amber-50/90 shadow-xs dark:border-amber-500 dark:bg-amber-950/30'
                    : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                        isBottleneck
                          ? 'bg-amber-700 text-white'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {stageName}
                    </p>
                  </div>
                  {isBottleneck ? (
                    <span className="rounded-full bg-amber-700 px-2 py-0.5 text-[11px] font-bold text-white">
                      {isAr ? 'نقطة الاختناق' : 'Bottleneck'}
                    </span>
                  ) : (
                    <span
                      dir="ltr"
                      className="rounded-full border border-teal-300 bg-teal-50 px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums text-teal-800 dark:border-teal-700 dark:bg-teal-950/50 dark:text-teal-300"
                    >
                      +{excess}
                    </span>
                  )}
                </div>

                <div className="mt-2 flex items-baseline justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span>
                    {isAr ? 'الطاقة التشغيلية' : 'Operating Capacity'}
                  </span>
                  <span className="font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    <span dir="ltr">{stage.rate}</span>{' '}
                    <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                      bpm
                    </span>
                  </span>
                </div>

                <input
                  type="range"
                  min={40}
                  max={200}
                  step={5}
                  value={stage.rate}
                  onChange={(e) => updateRate(stage.id, Number(e.target.value))}
                  className={`mt-2 w-full cursor-pointer ${
                    isBottleneck ? 'accent-amber-600' : 'accent-teal-600'
                  }`}
                  aria-label={
                    isAr
                      ? `طاقة محطة ${stage.nameAr}`
                      : `Capacity of ${stage.nameEn}`
                  }
                />

                <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                  {isBottleneck
                    ? isAr
                      ? 'هذه المحطة تحكم سرعة المصنع كله — أي تحسين هنا يرفع المبيعات فوراً.'
                      : 'Governs total plant throughput — improving it lifts revenue immediately.'
                    : isAr
                      ? `طاقة فائضة (+${excess}) — تسريعها لا يزيد المبيعات.`
                      : `Excess capacity (+${excess}) — accelerating it adds zero sales.`}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
