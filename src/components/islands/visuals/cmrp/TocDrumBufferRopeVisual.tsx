import { useId, useState } from 'react';

interface TocDrumBufferRopeVisualProps {
  lang?: 'ar' | 'en';
}

export default function TocDrumBufferRopeVisual({
  lang = 'ar',
}: TocDrumBufferRopeVisualProps) {
  const [drumPace, setDrumPace] = useState(80);
  const [bufferMin, setBufferMin] = useState(15);
  const [ropeEnabled, setRopeEnabled] = useState(true);
  const [microStop, setMicroStop] = useState(false);

  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const gridId = `${uid}-grid`;
  const hopperId = `${uid}-hopper`;
  const hopperSideId = `${uid}-hopper-side`;
  const steelId = `${uid}-steel`;
  const steelCapId = `${uid}-steel-cap`;
  const glassId = `${uid}-glass`;
  const motorId = `${uid}-motor`;
  const motorFailId = `${uid}-motor-fail`;
  const brassId = `${uid}-brass`;
  const brassRingId = `${uid}-brass-ring`;
  const crateFrontId = `${uid}-crate-front`;
  const crateSideId = `${uid}-crate-side`;
  const crateTopId = `${uid}-crate-top`;
  const skidId = `${uid}-skid`;
  const tankClipId = `${uid}-tank-clip`;
  const fluidGreenId = `${uid}-fluid-green`;
  const fluidAmberId = `${uid}-fluid-amber`;
  const fluidRoseId = `${uid}-fluid-rose`;

  // Micro-stop lasts 10 minutes upstream. Buffer protects the bottleneck if bufferMin >= 10.
  const upstreamStopMin = microStop ? 10 : 0;
  const bottleneckStarved = microStop && bufferMin < upstreamStopMin;
  const releaseRate = ropeEnabled ? drumPace : 130;
  const effectiveOutput = bottleneckStarved ? 0 : drumPace;
  const excessWipPerHr = Math.max(0, (releaseRate - drumPace) * 60);
  const bufferPct = Math.min(100, Math.round((bufferMin / 30) * 100));
  const bufferRemainingMin = microStop
    ? Math.max(0, bufferMin - upstreamStopMin)
    : bufferMin;

  // Dynamic liquid fill inside glass cylinder (interior y: 112..180, height: 68)
  const tankInteriorTop = 112;
  const tankInteriorHeight = 68;
  const fillHeight = Math.round((bufferRemainingMin / 30) * tankInteriorHeight);
  const fillY = tankInteriorTop + tankInteriorHeight - fillHeight;
  const fillGradId =
    bufferRemainingMin === 0
      ? fluidRoseId
      : bufferRemainingMin < 10
        ? fluidAmberId
        : fluidGreenId;
  const fluidTopColor =
    bufferRemainingMin === 0
      ? '#fb7185'
      : bufferRemainingMin < 10
        ? '#fcd34d'
        : '#6ee7b7';

  // Conveyor roller centers along the track between stations
  const rollerXs = [194, 210, 226, 242, 258, 412, 428, 444, 460, 626, 642, 658];
  const finYs = [120, 130, 140, 150, 160];
  const drumSpokeAngles = [0, 60, 120, 180, 240, 300];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 3.1.D — منظومة الطبلة والمخزن المؤقت والحبل (DBR) وحماية الاختناق من التوقفات القصيرة'
            : 'Figure 3.1.D — Drum-Buffer-Rope (DBR) Flow Control & Upstream Micro-Stop Protection'}
        </span>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setRopeEnabled((v) => !v)}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition-colors motion-reduce:transition-none ${
              ropeEnabled
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-rose-700 bg-rose-700 text-white'
            }`}
          >
            {isAr
              ? ropeEnabled
                ? 'الحبل: مفعّل'
                : 'الحبل: مفصول (دفع حر)'
              : ropeEnabled
                ? 'Rope: ON'
                : 'Rope: OFF (Push)'}
          </button>
          <button
            type="button"
            onClick={() => setMicroStop((v) => !v)}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition-colors motion-reduce:transition-none ${
              microStop
                ? 'border-amber-700 bg-amber-600 text-white'
                : 'border-slate-400 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {isAr
              ? microStop
                ? 'توقف أمامي: 10 دقائق'
                : 'محاكاة توقف أمامي (10 د)'
              : microStop
                ? 'Upstream Stop: 10 min'
                : 'Simulate 10m Stop'}
          </button>
        </div>
      </div>

      {/* Main workspace */}
      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* Sliders */}
        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          <label className="rounded-lg border border-slate-300 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              <span>
                {isAr
                  ? 'إيقاع الطبلة (سرعة الاختناق)'
                  : 'Drum Pace (Bottleneck Speed)'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-amber-700 dark:text-amber-400"
              >
                {drumPace} bpm
              </span>
            </div>
            <input
              type="range"
              min={60}
              max={110}
              step={5}
              value={drumPace}
              onChange={(e) => setDrumPace(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-amber-600"
              aria-label={isAr ? 'إيقاع الطبلة' : 'Drum pace'}
            />
          </label>

          <label className="rounded-lg border border-slate-300 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              <span>
                {isAr ? 'حجم المخزن الزمني الواقي' : 'Protective Time Buffer'}
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  dir="ltr"
                  className="font-mono text-emerald-700 dark:text-emerald-400"
                >
                  {bufferMin} min
                </span>
                <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                  ({isAr ? 'سعة الضبط:' : 'cap:'}{' '}
                  <span dir="ltr" className="font-mono">
                    {bufferPct}%
                  </span>
                  )
                </span>
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={30}
              step={5}
              value={bufferMin}
              onChange={(e) => setBufferMin(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-emerald-600"
              aria-label={isAr ? 'حجم المخزن المؤقت' : 'Protective time buffer'}
            />
          </label>
        </div>

        {/* Two-layer clarification strip: Scheduling Signal vs Physical Flow */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/70 bg-emerald-50 px-3 py-1 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {isAr
              ? '↑ الطبقة العلوية: قرار جدولة إداري (إشارة الحبل — ليست سلكًا حقيقيًا)'
              : '↑ Upper layer: Administrative scheduling signal (the Rope — not a physical cable)'}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/70 bg-amber-50 px-3 py-1 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            {isAr
              ? '↓ الطبقة السفلية: تدفق إنتاج فعلي (خامات ← مخزن ← اختناق ← مبيعات)'
              : '↓ Lower layer: Physical production flow (Raw → Buffer → Drum → Sales)'}
          </span>
        </div>

        {/* 3D Industrial Schematic SVG */}
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 800 280"
            className="mx-auto block h-auto w-full min-w-[660px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مخطط ثلاثي الأبعاد لمنظومة الطبلة والمخزن المؤقت والحبل لخط إنتاج مترابط'
                : '3D industrial schematic of Drum-Buffer-Rope synchronization across a production line'
            }
          >
            <defs>
              <pattern
                id={gridId}
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#94a3b8"
                  strokeOpacity="0.16"
                  strokeWidth="0.7"
                />
              </pattern>

              {/* Station 1: Steel Hopper */}
              <linearGradient id={hopperId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="32%" stopColor="#e2e8f0" />
                <stop offset="72%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={hopperSideId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              {/* Brushed Steel & Caps */}
              <linearGradient id={steelId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="40%" stopColor="#94a3b8" />
                <stop offset="85%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={steelCapId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="30%" stopColor="#cbd5e1" />
                <stop offset="55%" stopColor="#f8fafc" />
                <stop offset="82%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              {/* Station 2: Glass Buffer Cylinder */}
              <linearGradient id={glassId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.65" />
                <stop offset="18%" stopColor="#f8fafc" stopOpacity="0.82" />
                <stop offset="50%" stopColor="#e2e8f0" stopOpacity="0.32" />
                <stop offset="82%" stopColor="#94a3b8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#475569" stopOpacity="0.72" />
              </linearGradient>
              <linearGradient
                id={fluidGreenId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#047857" />
                <stop offset="30%" stopColor="#34d399" />
                <stop offset="72%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#065f46" />
              </linearGradient>
              <linearGradient
                id={fluidAmberId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="30%" stopColor="#fbbf24" />
                <stop offset="72%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#92400e" />
              </linearGradient>
              <linearGradient
                id={fluidRoseId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#9f1239" />
                <stop offset="40%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>
              <clipPath id={tankClipId}>
                <rect x="284" y="109" width="96" height="72" rx="3" />
              </clipPath>

              {/* Station 3: Ribbed Motor + Sculpted Brass Drum */}
              <linearGradient id={motorId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="28%" stopColor="#1482DB" />
                <stop offset="75%" stopColor="#08467d" />
                <stop offset="100%" stopColor="#041e38" />
              </linearGradient>
              <linearGradient
                id={motorFailId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="28%" stopColor="#dc2626" />
                <stop offset="75%" stopColor="#7f1d1d" />
                <stop offset="100%" stopColor="#35080f" />
              </linearGradient>
              <radialGradient id={brassId} cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="40%" stopColor="#f59e0b" />
                <stop offset="78%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </radialGradient>
              <linearGradient
                id={brassRingId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="45%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>

              {/* Station 4: Corrugated Cartons */}
              <linearGradient
                id={crateFrontId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e5b887" />
                <stop offset="100%" stopColor="#c58f58" />
              </linearGradient>
              <linearGradient
                id={crateSideId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#b67f48" />
                <stop offset="100%" stopColor="#8c5a2b" />
              </linearGradient>
              <linearGradient id={crateTopId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f2d2ad" />
                <stop offset="100%" stopColor="#dfb07c" />
              </linearGradient>

              {/* Chamfered Steel Skid */}
              <linearGradient id={skidId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="35%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Engineering grid background */}
            <rect
              x="0"
              y="0"
              width="800"
              height="280"
              fill={`url(#${gridId})`}
            />

            {/* Overhead Rope Feedback Cable (Drum telemetry -> Raw Gate actuator) */}
            <g>
              <path
                d="M 532 72 C 490 8, 164 8, 114 48"
                fill="none"
                stroke={ropeEnabled ? '#059669' : '#64748b'}
                strokeWidth={ropeEnabled ? 3 : 2.2}
                strokeDasharray={ropeEnabled ? '7 4' : '4 8'}
                strokeLinecap="round"
                opacity={ropeEnabled ? 1 : 0.65}
              />
              {ropeEnabled && (
                <polygon points="114,50 108,38 120,39" fill="#059669" />
              )}
              {!ropeEnabled && (
                <g aria-hidden="true">
                  <line
                    x1="167"
                    y1="23"
                    x2="179"
                    y2="35"
                    stroke="#e11d48"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="179"
                    y1="23"
                    x2="167"
                    y2="35"
                    stroke="#e11d48"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
              )}
              {/* Rope Pill */}
              <rect
                x="230"
                y="12"
                width="206"
                height="24"
                rx="12"
                fill={ropeEnabled ? '#064e3b' : '#334155'}
                stroke={ropeEnabled ? '#10b981' : '#94a3b8'}
                strokeWidth="1.5"
              />
              <text
                x="333"
                y="28"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill={ropeEnabled ? '#ecfdf5' : '#e2e8f0'}
                style={
                  isAr
                    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                    : { direction: 'ltr' }
                }
              >
                {ropeEnabled
                  ? isAr
                    ? `الحبل: ضخ ${releaseRate} فقط`
                    : `Rope: Release ${releaseRate} bpm`
                  : isAr
                    ? 'الحبل مفصول — دفع عشوائي'
                    : 'Rope OFF — Uncontrolled Push'}
              </text>
            </g>

            {/* Ground shadow under chamfered skid */}
            <ellipse
              cx="400"
              cy="217"
              rx="374"
              ry="5"
              fill="rgba(15,23,42,0.22)"
            />

            {/* Roller Conveyor Track connecting stations */}
            <g>
              {/* Conveyor steel rails */}
              <rect
                x="130"
                y="168"
                width="546"
                height="12"
                rx="3"
                fill={`url(#${steelId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              {/* Individual roller pins */}
              {rollerXs.map((rx) => (
                <g key={rx}>
                  <circle
                    cx={rx}
                    cy="174"
                    r="3.2"
                    fill="#cbd5e1"
                    stroke="#1e293b"
                    strokeWidth="0.9"
                  />
                  <circle cx={rx} cy="174" r="1" fill="#334155" />
                </g>
              ))}
              {/* Conveyor support legs grounded at y=204 */}
              {[222, 434, 646].map((lx) => (
                <rect
                  key={lx}
                  x={lx - 4}
                  y="180"
                  width="8"
                  height="24"
                  fill="#475569"
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
              ))}
            </g>

            {/* Animated Flow Chevrons along conveyor between stations */}
            <g aria-hidden="true">
              {/* Gate -> Buffer chevrons */}
              <path
                d="M 206 154 L 214 159 L 206 164 M 224 154 L 232 159 L 224 164 M 242 154 L 250 159 L 242 164"
                fill="none"
                stroke={microStop ? '#d97706' : '#0284c7'}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={microStop ? 0.35 : 0.9}
              />
              {/* Buffer -> Drum chevrons */}
              <path
                d="M 418 154 L 426 159 L 418 164 M 436 154 L 444 159 L 436 164 M 454 154 L 462 159 L 454 164"
                fill="none"
                stroke={bufferRemainingMin === 0 ? '#e11d48' : '#10b981'}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={bottleneckStarved ? 0.3 : 0.95}
              />
              {/* Drum -> Sales chevrons */}
              <path
                d="M 626 154 L 634 159 L 626 164 M 644 154 L 652 159 L 644 164"
                fill="none"
                stroke={bottleneckStarved ? '#e11d48' : '#d97706'}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={bottleneckStarved ? 0.3 : 0.95}
              />
            </g>

            {/* Chamfered Steel Base Skid (common floor surface at y=204) */}
            <polygon
              points="36,204 764,204 776,214 24,214"
              fill={`url(#${skidId})`}
              stroke="#0f172a"
              strokeWidth="1.6"
            />
            <line
              x1="36"
              y1="205.5"
              x2="764"
              y2="205.5"
              stroke="#94a3b8"
              strokeWidth="0.9"
              opacity="0.55"
            />
            {/* Skid anchor bolts */}
            {[56, 178, 276, 392, 492, 608, 672, 746].map((bx) => (
              <rect
                key={bx}
                x={bx - 2.5}
                y="207.5"
                width="5"
                height="3.2"
                rx="0.8"
                fill="#cbd5e1"
                stroke="#0f172a"
                strokeWidth="0.6"
              />
            ))}

            {/* ===================================================== */}
            {/* STATION 1: 3D Infeed Hopper & Pneumatic Gate Valve    */}
            {/* ===================================================== */}
            <g>
              {/* Support frame legs grounded on skid y=204 */}
              <rect
                x="78"
                y="144"
                width="10"
                height="60"
                fill="#475569"
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              <rect
                x="140"
                y="144"
                width="10"
                height="60"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              {/* Horizontal cross-brace */}
              <rect
                x="88"
                y="186"
                width="52"
                height="6"
                fill="#64748b"
                stroke="#0f172a"
                strokeWidth="1"
              />
              {/* Foot pads */}
              <rect
                x="72"
                y="200"
                width="22"
                height="4"
                rx="1"
                fill="#1e293b"
              />
              <rect
                x="134"
                y="200"
                width="22"
                height="4"
                rx="1"
                fill="#1e293b"
              />

              {/* Tapered 3D steel hopper body */}
              <polygon
                points="66,90 162,90 134,146 94,146"
                fill={`url(#${hopperId})`}
                stroke="#0f172a"
                strokeWidth="1.7"
              />
              {/* Shaded right facet for 3D depth */}
              <polygon
                points="126,90 162,90 134,146 118,146"
                fill={`url(#${hopperSideId})`}
                opacity="0.32"
              />
              {/* Bolted top rim flange */}
              <rect
                x="60"
                y="82"
                width="108"
                height="10"
                rx="2"
                fill={`url(#${steelCapId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {[70, 88, 106, 122, 140, 158].map((bx) => (
                <circle
                  key={bx}
                  cx={bx}
                  cy="87"
                  r="1.7"
                  fill="#0f172a"
                  stroke="#e2e8f0"
                  strokeWidth="0.4"
                />
              ))}

              {/* Material level visible peeking slightly at hopper throat */}
              <polygon
                points="74,82 154,82 146,74 82,74"
                fill={microStop ? '#f59e0b' : '#38bdf8'}
                stroke="#0f172a"
                strokeWidth="1.1"
                opacity="0.85"
              />

              {/* Discharge chute & angled spout onto conveyor */}
              <polygon
                points="94,146 134,146 138,166 154,170 154,178 96,178 94,166"
                fill={`url(#${steelId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />

              {/* Pneumatic gate valve actuator mounted on left of throat */}
              <rect
                x="44"
                y="148"
                width="34"
                height="20"
                rx="3"
                fill={microStop ? '#b45309' : '#0284c7'}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <rect
                x="78"
                y="155"
                width="16"
                height="6"
                fill="#cbd5e1"
                stroke="#0f172a"
                strokeWidth="1"
              />
              {/* Gate sliding blade inside chute */}
              <rect
                x="94"
                y="152"
                width={microStop ? 40 : 12}
                height="12"
                rx="1.5"
                fill={microStop ? '#f59e0b' : '#10b981'}
                stroke="#0f172a"
                strokeWidth="1"
                style={{ transition: 'width 260ms ease, fill 260ms ease' }}
              />
              {/* Actuator top pilot lamp */}
              <circle
                cx="61"
                cy="144"
                r="4"
                fill={microStop ? '#f59e0b' : '#22c55e'}
                stroke="#0f172a"
                strokeWidth="1"
              />

              {/* Rate / blocked pill above hopper */}
              <rect
                x="72"
                y="50"
                width="84"
                height="20"
                rx="10"
                fill={microStop ? '#78350f' : '#0f172a'}
                stroke={microStop ? '#f59e0b' : '#38bdf8'}
                strokeWidth="1.3"
              />
              <text
                x="114"
                y="63.5"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fill={microStop ? '#fde68a' : '#e0f2fe'}
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              >
                {microStop ? 'STOP 10m' : `${releaseRate} bpm`}
              </text>

              {/* Station 1 bottom badge */}
              <rect
                x="56"
                y="222"
                width="116"
                height="24"
                rx="6"
                fill="#0f172a"
                stroke={microStop ? '#f59e0b' : '#38bdf8'}
                strokeWidth="1.2"
              />
              <text
                x="114"
                y="238"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#f1f5f9"
                style={
                  isAr
                    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                    : { direction: 'ltr' }
                }
              >
                {isAr ? 'بوابة الخامات' : 'Raw Gate'}
              </text>
            </g>

            {/* ===================================================== */}
            {/* STATION 2: 3D Cylindrical Glass Surge Buffer Tank     */}
            {/* ===================================================== */}
            <g>
              {/* Tank steel support legs grounded at y=204 */}
              <rect
                x="294"
                y="186"
                width="10"
                height="18"
                fill="#475569"
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              <rect
                x="360"
                y="186"
                width="10"
                height="18"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              <rect
                x="288"
                y="200"
                width="22"
                height="4"
                rx="1"
                fill="#1e293b"
              />
              <rect
                x="354"
                y="200"
                width="22"
                height="4"
                rx="1"
                fill="#1e293b"
              />

              {/* Bottom conical sump + metallic collar */}
              <polygon
                points="284,183 380,183 366,193 298,193"
                fill={`url(#${steelCapId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <rect
                x="278"
                y="179"
                width="108"
                height="8"
                rx="2"
                fill={`url(#${steelCapId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />

              {/* Translucent cylinder interior background */}
              <rect
                x="284"
                y="109"
                width="96"
                height="70"
                fill="#cbd5e1"
                fillOpacity="0.35"
              />

              {/* Dynamic liquid fill clipped cleanly inside tank */}
              <g clipPath={`url(#${tankClipId})`}>
                {fillHeight > 0 && (
                  <>
                    <rect
                      x="284"
                      y={fillY}
                      width="96"
                      height={fillHeight + 2}
                      fill={`url(#${fillGradId})`}
                      style={{ transition: 'y 300ms ease, height 300ms ease' }}
                    />
                    <ellipse
                      cx="332"
                      cy={fillY}
                      rx="48"
                      ry="4.2"
                      fill={fluidTopColor}
                      opacity="0.88"
                      style={{ transition: 'cy 300ms ease' }}
                    />
                  </>
                )}
              </g>

              {/* Outer 3D glass reflection overlay */}
              <rect
                x="284"
                y="109"
                width="96"
                height="70"
                fill={`url(#${glassId})`}
                stroke="#0f172a"
                strokeWidth="1.6"
              />
              {/* Crisp specular highlight stripe on left glass curve */}
              <rect
                x="293"
                y="113"
                width="9"
                height="62"
                rx="3"
                fill="#ffffff"
                opacity="0.48"
              />
              <rect
                x="306"
                y="113"
                width="3"
                height="62"
                rx="1.5"
                fill="#ffffff"
                opacity="0.3"
              />

              {/* Top metallic dome cap + bolted flange collar */}
              <path
                d="M 284 102 Q 284 88 332 88 Q 380 88 380 102 Z"
                fill={`url(#${steelCapId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {/* Pressure vent cap */}
              <rect
                x="325"
                y="82"
                width="14"
                height="7"
                rx="1.5"
                fill="#475569"
                stroke="#0f172a"
                strokeWidth="1.1"
              />
              <rect
                x="278"
                y="101"
                width="108"
                height="8"
                rx="2"
                fill={`url(#${steelCapId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              {[288, 306, 324, 340, 358, 376].map((bx) => (
                <circle
                  key={bx}
                  cx={bx}
                  cy="105"
                  r="1.5"
                  fill="#0f172a"
                  stroke="#e2e8f0"
                  strokeWidth="0.35"
                />
              ))}

              {/* Graduated scale ticks (30 / 15 / 0) on right side of tank */}
              <g aria-hidden="true">
                <line
                  x1="382"
                  y1="112"
                  x2="391"
                  y2="112"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <line
                  x1="382"
                  y1="129"
                  x2="387"
                  y2="129"
                  stroke="#475569"
                  strokeWidth="1"
                />
                <line
                  x1="382"
                  y1="146"
                  x2="391"
                  y2="146"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <line
                  x1="382"
                  y1="163"
                  x2="387"
                  y2="163"
                  stroke="#475569"
                  strokeWidth="1"
                />
                <line
                  x1="382"
                  y1="178"
                  x2="391"
                  y2="178"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
              </g>
              <text
                x="394"
                y="115.5"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fill="#1e293b"
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              >
                30
              </text>
              <text
                x="394"
                y="149.5"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fill="#1e293b"
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              >
                15
              </text>
              <text
                x="394"
                y="181.5"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fill="#1e293b"
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              >
                0
              </text>

              {/* Crisp dark pill readout cleanly ABOVE tank rim (no overlap with fill bar!) */}
              <line
                x1="332"
                y1="76"
                x2="332"
                y2="82"
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <rect
                x="292"
                y="54"
                width="80"
                height="22"
                rx="11"
                fill="#0f172a"
                stroke={
                  bufferRemainingMin === 0
                    ? '#fb7185'
                    : bufferRemainingMin < 10
                      ? '#fbbf24'
                      : '#34d399'
                }
                strokeWidth="1.4"
              />
              <text
                x="332"
                y="69"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fill={
                  bufferRemainingMin === 0
                    ? '#fda4af'
                    : bufferRemainingMin < 10
                      ? '#fde68a'
                      : '#a7f3d0'
                }
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              >
                {bufferRemainingMin} min
              </text>

              {/* Station 2 bottom badge */}
              <rect
                x="270"
                y="222"
                width="124"
                height="24"
                rx="6"
                fill="#0f172a"
                stroke={
                  bufferRemainingMin === 0
                    ? '#fb7185'
                    : bufferRemainingMin < 10
                      ? '#fbbf24'
                      : '#10b981'
                }
                strokeWidth="1.2"
              />
              <text
                x="332"
                y="238"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#f1f5f9"
                style={
                  isAr
                    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                    : { direction: 'ltr' }
                }
              >
                {isAr ? 'المخزن المؤقت' : 'Time Buffer'}
              </text>
            </g>

            {/* ===================================================== */}
            {/* STATION 3: 3D Rotary Bottleneck Machine (The Drum)    */}
            {/* ===================================================== */}
            <g>
              {/* Cast-steel mounting pedestal resting flush on y=204 */}
              <polygon
                points="492,182 606,182 612,204 486,204"
                fill={`url(#${steelId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <rect
                x="496"
                y="174"
                width="106"
                height="10"
                rx="2"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="1.3"
              />

              {/* Ribbed electric drive motor housing (right side, RibbedMotorUnitSvg style) */}
              <rect
                x="564"
                y="112"
                width="48"
                height="58"
                rx="5"
                fill={
                  bottleneckStarved
                    ? `url(#${motorFailId})`
                    : `url(#${motorId})`
                }
                stroke="#0f172a"
                strokeWidth="1.6"
              />
              {/* Cooling fins */}
              {finYs.map((fy) => (
                <line
                  key={fy}
                  x1="567"
                  y1={fy}
                  x2="609"
                  y2={fy}
                  stroke="#0f172a"
                  strokeOpacity="0.48"
                  strokeWidth="1.6"
                />
              ))}
              {/* Motor rear fan cowl */}
              <path
                d="M 612 118 Q 622 120 622 141 Q 622 162 612 164 Z"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              {/* Motor terminal box + telemetry lamp */}
              <rect
                x="576"
                y="101"
                width="24"
                height="11"
                rx="2"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <circle
                cx="588"
                cy="97"
                r="4"
                fill={bottleneckStarved ? '#ef4444' : '#22c55e'}
                stroke="#0f172a"
                strokeWidth="1"
              />
              {/* Motor foot mount */}
              <rect
                x="570"
                y="170"
                width="36"
                height="6"
                fill="#475569"
                stroke="#0f172a"
                strokeWidth="1.1"
              />

              {/* Horizontal drive shaft linking motor to drum turret */}
              <rect
                x="554"
                y="135"
                width="12"
                height="10"
                fill="#cbd5e1"
                stroke="#0f172a"
                strokeWidth="1.2"
              />

              {/* Guard frame pedestal cradle under drum */}
              <rect
                x="496"
                y="136"
                width="72"
                height="38"
                rx="4"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="1.4"
                opacity="0.92"
              />

              {/* Sculpted 3D brass drum / turret wheel (cy=140, cx=532) */}
              <circle
                cx="532"
                cy="140"
                r="36"
                fill={bottleneckStarved ? '#7f1d1d' : `url(#${brassRingId})`}
                stroke="#0f172a"
                strokeWidth="2.2"
              />
              <circle
                cx="532"
                cy="140"
                r="29"
                fill={bottleneckStarved ? '#450a0a' : '#1e293b'}
                stroke={bottleneckStarved ? '#fca5a5' : '#fde68a'}
                strokeWidth="1.2"
              />

              {/* Rotating mechanical turret spokes — ZERO text overlaps this wheel! */}
              <g
                className={
                  bottleneckStarved
                    ? undefined
                    : 'gf-spin motion-reduce:animate-none'
                }
                style={{
                  transformOrigin: '532px 140px',
                  transformBox: 'view-box',
                }}
              >
                {drumSpokeAngles.map((deg) => (
                  <line
                    key={deg}
                    x1="532"
                    y1="140"
                    x2="532"
                    y2="112"
                    stroke={bottleneckStarved ? '#f87171' : '#fbbf24'}
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform={`rotate(${deg} 532 140)`}
                  />
                ))}
                <circle
                  cx="532"
                  cy="140"
                  r="23"
                  fill="none"
                  stroke={bottleneckStarved ? '#fca5a5' : '#fef3c7'}
                  strokeWidth="1.4"
                  strokeDasharray="6 6"
                />
                {/* Outer bolt studs rotating with drum */}
                {[0, 90, 180, 270].map((deg) => (
                  <circle
                    key={`b-${deg}`}
                    cx="532"
                    cy="115"
                    r="2.4"
                    fill="#f8fafc"
                    stroke="#0f172a"
                    strokeWidth="0.8"
                    transform={`rotate(${deg} 532 140)`}
                  />
                ))}
              </g>

              {/* Center bolted hub cap (static on top) */}
              <circle
                cx="532"
                cy="140"
                r="11"
                fill={`url(#${brassId})`}
                stroke="#0f172a"
                strokeWidth="1.6"
              />
              <circle cx="532" cy="140" r="4" fill="#0f172a" />

              {/* Drum live rate pill cleanly ABOVE housing */}
              <line
                x1="532"
                y1="94"
                x2="532"
                y2="104"
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <rect
                x="488"
                y="72"
                width="88"
                height="22"
                rx="11"
                fill={bottleneckStarved ? '#881337' : '#0f172a'}
                stroke={bottleneckStarved ? '#fb7185' : '#fbbf24'}
                strokeWidth="1.4"
              />
              <text
                x="532"
                y="87"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fill={bottleneckStarved ? '#ffe4e6' : '#fef3c7'}
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              >
                {bottleneckStarved ? 'STARVED' : `${drumPace} bpm`}
              </text>

              {/* Station 3 bottom badge — cleanly BELOW machine, ZERO overlap with rotating spokes */}
              <rect
                x="482"
                y="222"
                width="134"
                height="24"
                rx="6"
                fill={bottleneckStarved ? '#881337' : '#0f172a'}
                stroke={bottleneckStarved ? '#fb7185' : '#f59e0b'}
                strokeWidth="1.3"
              />
              <text
                x="549"
                y="238"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#fef3c7"
                style={
                  isAr
                    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                    : { direction: 'ltr' }
                }
              >
                {isAr ? 'الطبلة — القيد' : 'Drum — Constraint'}
              </text>
            </g>

            {/* ===================================================== */}
            {/* STATION 4: 3D Shipping Cartons & Dock Pallet          */}
            {/* ===================================================== */}
            <g>
              {/* Wooden/steel shipping pallet grounded on y=204 */}
              <rect
                x="666"
                y="191"
                width="96"
                height="5"
                rx="1"
                fill="#b45309"
                stroke="#0f172a"
                strokeWidth="1.1"
              />
              <rect
                x="670"
                y="196"
                width="14"
                height="8"
                fill="#78350f"
                stroke="#0f172a"
                strokeWidth="1"
              />
              <rect
                x="707"
                y="196"
                width="14"
                height="8"
                fill="#78350f"
                stroke="#0f172a"
                strokeWidth="1"
              />
              <rect
                x="744"
                y="196"
                width="14"
                height="8"
                fill="#78350f"
                stroke="#0f172a"
                strokeWidth="1"
              />

              {/* Bottom left carton */}
              <g>
                <rect
                  x="671"
                  y="160"
                  width="36"
                  height="31"
                  fill={`url(#${crateFrontId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <polygon
                  points="707,160 714,154 714,185 707,191"
                  fill={`url(#${crateSideId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <polygon
                  points="671,160 678,154 714,154 707,160"
                  fill={`url(#${crateTopId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                {/* Packing tape + label */}
                <rect
                  x="686"
                  y="160"
                  width="6"
                  height="9"
                  fill="#fef3c7"
                  opacity="0.72"
                />
                <rect
                  x="676"
                  y="175"
                  width="12"
                  height="7"
                  rx="1"
                  fill="#f8fafc"
                  stroke="#78350f"
                  strokeWidth="0.6"
                />
              </g>

              {/* Bottom right carton */}
              <g>
                <rect
                  x="714"
                  y="160"
                  width="36"
                  height="31"
                  fill={`url(#${crateFrontId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <polygon
                  points="750,160 757,154 757,185 750,191"
                  fill={`url(#${crateSideId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <polygon
                  points="714,160 721,154 757,154 750,160"
                  fill={`url(#${crateTopId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <rect
                  x="729"
                  y="160"
                  width="6"
                  height="9"
                  fill="#fef3c7"
                  opacity="0.72"
                />
                <rect
                  x="719"
                  y="175"
                  width="12"
                  height="7"
                  rx="1"
                  fill="#f8fafc"
                  stroke="#78350f"
                  strokeWidth="0.6"
                />
              </g>

              {/* Top centered carton */}
              <g>
                <rect
                  x="693"
                  y="129"
                  width="36"
                  height="27"
                  fill={`url(#${crateFrontId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <polygon
                  points="729,129 736,123 736,150 729,156"
                  fill={`url(#${crateSideId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <polygon
                  points="693,129 700,123 736,123 729,129"
                  fill={`url(#${crateTopId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <rect
                  x="708"
                  y="129"
                  width="6"
                  height="8"
                  fill="#fef3c7"
                  opacity="0.72"
                />
                {/* Tiny shipping barcode strip */}
                <line
                  x1="699"
                  y1="146"
                  x2="714"
                  y2="146"
                  stroke="#451a03"
                  strokeWidth="2"
                  strokeDasharray="2 1.5"
                />
              </g>

              {/* Output rate pill cleanly above pallet */}
              <rect
                x="674"
                y="93"
                width="80"
                height="22"
                rx="11"
                fill="#0f172a"
                stroke={bottleneckStarved ? '#fb7185' : '#34d399'}
                strokeWidth="1.4"
              />
              <text
                x="714"
                y="108"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fill={bottleneckStarved ? '#fda4af' : '#a7f3d0'}
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              >
                {effectiveOutput} bpm
              </text>

              {/* Station 4 bottom badge */}
              <rect
                x="664"
                y="222"
                width="100"
                height="24"
                rx="6"
                fill="#0f172a"
                stroke={bottleneckStarved ? '#fb7185' : '#64748b'}
                strokeWidth="1.2"
              />
              <text
                x="714"
                y="238"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#f1f5f9"
                style={
                  isAr
                    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                    : { direction: 'ltr' }
                }
              >
                {isAr ? 'المبيعات' : 'Sales Out'}
              </text>
            </g>

            {/* Bottom single-line diagnostic status */}
            <text
              x="400"
              y="268"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={
                bottleneckStarved
                  ? '#9f1239'
                  : microStop
                    ? '#92400e'
                    : '#334155'
              }
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : { direction: 'ltr' }
              }
            >
              {bottleneckStarved
                ? isAr
                  ? 'المخزن أصغر من التوقف (10 د) — جاع الاختناق وتوقفت المبيعات'
                  : 'Buffer too small for 10 min stop — Bottleneck starved and sales halted'
                : microStop
                  ? isAr
                    ? `امتص المخزن التوقف بالكامل (المتبقي ${bufferRemainingMin} د) واستمرت المبيعات`
                    : `Buffer absorbed the 10 min stop (${bufferRemainingMin} min left) — sales protected`
                  : isAr
                    ? 'حالة مستقرة: الطبلة تحدد الإيقاع، المخزن يحرسها، والحبل يمنع التكدس.'
                    : 'Steady state: Drum paces output, Buffer guards continuity, Rope stops WIP flooding.'}
            </text>
          </svg>
        </div>

        {/* High-contrast #0f172a KPI cards */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-xs font-bold text-slate-200">
              {isAr ? 'حالة الاختناق الآن' : 'Constraint Status'}
            </div>
            <div
              className={`mt-1.5 text-2xl font-extrabold ${
                bottleneckStarved ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {bottleneckStarved ? (
                isAr ? (
                  'متوقف'
                ) : (
                  'STARVED'
                )
              ) : (
                <span dir="ltr" className="inline-flex items-baseline gap-1.5">
                  <span className="font-mono">{effectiveOutput}</span>
                  <span className="text-xs font-semibold text-slate-300">
                    bpm
                  </span>
                </span>
              )}
            </div>
            <div className="mt-1 text-[11px] font-medium text-slate-300">
              {bottleneckStarved
                ? isAr
                  ? 'نقص تغذية (جائع)'
                  : 'Input starved'
                : isAr
                  ? 'يعمل بإيقاع الطبلة'
                  : 'Running at drum pace'}
            </div>
          </div>

          <div className="rounded-lg border border-slate-600 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-xs font-bold text-slate-200">
              {isAr ? 'تكدّس فائض / ساعة' : 'Excess WIP Added / Hr'}
            </div>
            <div
              className={`mt-1.5 text-2xl font-extrabold ${
                excessWipPerHr > 0 ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              <span dir="ltr" className="inline-flex items-baseline gap-1.5">
                <span className="font-mono">
                  +{excessWipPerHr.toLocaleString('en-US')}
                </span>
                <span className="text-xs font-semibold text-slate-300">
                  units
                </span>
              </span>
            </div>
            <div className="mt-1 text-[11px] font-medium text-slate-300">
              {excessWipPerHr > 0
                ? isAr
                  ? 'تراكم ناتج عن فصل الحبل'
                  : 'Overflow from unthrottled release'
                : isAr
                  ? 'ضخ متزامن بلا تكدّس'
                  : 'Synchronized release — zero flood'}
            </div>
          </div>

          <div className="rounded-lg border border-slate-600 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-xs font-bold text-slate-200">
              {isAr ? 'هامش الأمان المتبقي' : 'Remaining Time Shield'}
            </div>
            <div className="mt-1.5 text-2xl font-extrabold text-amber-400">
              <span dir="ltr" className="inline-flex items-baseline gap-1.5">
                <span className="font-mono">{bufferRemainingMin}</span>
                <span className="text-xs font-semibold text-slate-300">
                  min
                </span>
              </span>
            </div>
            <div className="mt-1 text-[11px] font-medium text-slate-300">
              {isAr ? 'سعة الضبط:' : 'Buffer setting:'}{' '}
              <span dir="ltr" className="font-mono text-slate-200">
                {bufferPct}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer caption */}
      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'تطبيق منهجية DBR في مصانع المعالجة والتعبئة: كلما زاد تذبذب المحطات الأمامية، احتجنا مخزناً زمنياً أكبر قليلاً لحماية القيد.'
          : 'DBR in process manufacturing: size the protective time buffer to absorb typical upstream micro-stops without flooding aisles.'}
      </figcaption>
    </figure>
  );
}
