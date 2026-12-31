import { useId, useState } from 'react';

interface BottlingConveyorVisualProps {
  lang?: 'ar' | 'en';
}

const STATION_DATA = [
  { id: 'wash', ar: '1. الغسيل', en: '1. Washing', maxCap: 160, x: 56, w: 112 },
  {
    id: 'fill',
    ar: '2. التعبئة',
    en: '2. Filling',
    maxCap: 80,
    x: 256,
    w: 124,
  },
  {
    id: 'cap',
    ar: '3. التغطية',
    en: '3. Capping',
    maxCap: 110,
    x: 462,
    w: 112,
  },
  {
    id: 'pack',
    ar: '4. التغليف',
    en: '4. Packing',
    maxCap: 130,
    x: 650,
    w: 112,
  },
] as const;

export default function BottlingConveyorVisual({
  lang = 'ar',
}: BottlingConveyorVisualProps) {
  const [mode, setMode] = useState<'unbalanced' | 'dbr'>('unbalanced');
  const isAr = lang === 'ar';
  const isDbr = mode === 'dbr';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const steelId = `${uid}-steel`;
  const beltId = `${uid}-belt`;
  const bodyBlueId = `${uid}-blue`;
  const bodyAmberId = `${uid}-amber`;
  const bottleGradId = `${uid}-bottle`;
  const juiceGradId = `${uid}-juice`;

  const washRate = isDbr ? 80 : 160;
  const fillRate = 80;
  const wipDelta = washRate - fillRate;
  const wipPositions = isDbr
    ? [186, 206, 226]
    : [176, 188, 200, 212, 224, 236, 182, 194, 206, 218, 230, 196, 210, 222];

  const rollerXs = [44, 180, 318, 456, 594, 756];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 3.1.B — مقطع عرضي لخط التعبئة: تراكم المخزون قبل الاختناق مقابل ضبط DBR'
            : 'Figure 3.1.B — Bottling Line Cutaway: Unbalanced WIP Pile-Up vs. DBR Control'}
        </span>

        <div className="inline-flex rounded-lg border border-slate-300 bg-[#F7F5F0] p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMode('unbalanced')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors motion-reduce:transition-none ${
              !isDbr
                ? 'bg-rose-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {isAr ? 'دفع الغسيل (160/د)' : 'Push Wash (160/m)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('dbr')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors motion-reduce:transition-none ${
              isDbr
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {isAr ? 'ضبط DBR (80/د)' : 'DBR Pace (80/m)'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 800 310"
            className="mx-auto block h-auto w-full min-w-[660px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقطع هندسي لخط تعبئة من أربع محطات يوضح نقطة الاختناق عند التعبئة وتراكم المخزون'
                : 'Engineering cutaway of a four-station bottling line showing the filling bottleneck and WIP accumulation'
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
                  strokeOpacity="0.18"
                  strokeWidth="0.7"
                />
              </pattern>
              <linearGradient id={steelId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id={beltId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id={bodyBlueId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="35%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#0c4a6e" />
              </linearGradient>
              <linearGradient
                id={bodyAmberId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fcd34d" />
                <stop offset="35%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient
                id={bottleGradId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#bae6fd" />
                <stop offset="50%" stopColor="#e0f2fe" />
                <stop offset="100%" stopColor="#7dd3fc" />
              </linearGradient>
              <linearGradient
                id={juiceGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>

            <rect
              x="0"
              y="0"
              width="800"
              height="310"
              fill={`url(#${gridId})`}
            />

            {/* Concrete floor baseline */}
            <rect
              x="20"
              y="264"
              width="760"
              height="10"
              rx="2"
              fill="#cbd5e1"
            />
            <line
              x1="20"
              y1="264"
              x2="780"
              y2="264"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Conveyor structural legs anchored flush to y=264 */}
            {[60, 210, 410, 610, 740].map((lx) => (
              <g key={lx}>
                <rect
                  x={lx - 6}
                  y="214"
                  width="12"
                  height="50"
                  fill={`url(#${steelId})`}
                  stroke="#1e293b"
                  strokeWidth="1.5"
                />
                <rect
                  x={lx - 12}
                  y="258"
                  width="24"
                  height="6"
                  rx="1"
                  fill="#334155"
                />
              </g>
            ))}

            {/* 3D Conveyor frame and moving belt */}
            <rect
              x="30"
              y="194"
              width="740"
              height="24"
              rx="10"
              fill={`url(#${beltId})`}
              stroke="#0f172a"
              strokeWidth="2"
            />
            <line
              x1="44"
              y1="199"
              x2="756"
              y2="199"
              stroke="#94a3b8"
              strokeWidth="1.8"
              strokeDasharray="10 8"
              className="gf-shaft-scroll"
            />

            {/* Drive rollers with view-box transformOrigin */}
            {rollerXs.map((rx) => (
              <g
                key={rx}
                className="gf-spin"
                style={{
                  transformOrigin: `${rx}px 206px`,
                  transformBox: 'view-box',
                }}
              >
                <circle
                  cx={rx}
                  cy="206"
                  r="7.5"
                  fill={`url(#${steelId})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <line
                  x1={rx - 5}
                  y1="206"
                  x2={rx + 5}
                  y2="206"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <line
                  x1={rx}
                  y1="201"
                  x2={rx}
                  y2="211"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
              </g>
            ))}

            {/* Overhead Rope control line when DBR is active */}
            {isDbr && (
              <g>
                <path
                  d="M 318 68 C 245 30, 175 30, 112 68"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2.8"
                  strokeDasharray="7 5"
                />
                <polygon points="112,68 122,60 120,71" fill="#059669" />
                <rect
                  x="170"
                  y="24"
                  width="92"
                  height="22"
                  rx="6"
                  fill="#ecfdf5"
                  stroke="#059669"
                  strokeWidth="1.5"
                />
                <text
                  x="216"
                  y="39"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#065f46"
                  style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
                >
                  {isAr ? 'إشارة الحبل' : 'Rope Signal'}
                </text>
              </g>
            )}

            {/* Station 1: Washer */}
            <g>
              <rect
                x="56"
                y="96"
                width="112"
                height="98"
                rx="6"
                fill={`url(#${bodyBlueId})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              <rect
                x="70"
                y="112"
                width="84"
                height="52"
                rx="4"
                fill="#0c4a6e"
                stroke="#7dd3fc"
                strokeWidth="1.2"
              />
              {/* Water jets inside washer */}
              {[88, 112, 136].map((jx) => (
                <line
                  key={jx}
                  x1={jx}
                  y1="116"
                  x2={jx}
                  y2="160"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              ))}
              <rect
                x="56"
                y="72"
                width="112"
                height="24"
                rx="4"
                fill="#e2e8f0"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <text
                x="112"
                y="88"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="#0f172a"
                style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
              >
                {isAr ? '1. الغسيل' : '1. Washer'}
              </text>
              <text
                x="112"
                y="184"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#e0f2fe"
              >
                {washRate} bpm
              </text>
            </g>

            {/* WIP Accumulation Zone right BEFORE Filler */}
            <g>
              <rect
                x="170"
                y={isDbr ? 162 : 122}
                width="82"
                height={isDbr ? 32 : 72}
                rx="4"
                fill={isDbr ? '#059669' : '#e11d48'}
                fillOpacity={isDbr ? 0.14 : 0.16}
                stroke={isDbr ? '#059669' : '#be123c'}
                strokeWidth="1.5"
                strokeDasharray="5 3"
              />
              <text
                x="211"
                y={isDbr ? 154 : 112}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill={isDbr ? '#065f46' : '#9f1239'}
                style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
              >
                {isDbr
                  ? isAr
                    ? 'مخزن حماية'
                    : 'Time Buffer'
                  : isAr
                    ? 'تكدّس +80/د'
                    : 'WIP +80/m'}
              </text>

              {wipPositions.map((bx, idx) => {
                const row = idx < 6 ? 0 : idx < 11 ? 1 : 2;
                const by = 172 - row * 20;
                return (
                  <g key={`${bx}-${idx}`}>
                    <rect
                      x={bx}
                      y={by}
                      width="9"
                      height="21"
                      rx="2"
                      fill={`url(#${bottleGradId})`}
                      stroke="#0369a1"
                      strokeWidth="1"
                    />
                    <rect
                      x={bx + 2}
                      y={by - 4}
                      width="5"
                      height="4"
                      rx="1"
                      fill="#0284c7"
                    />
                  </g>
                );
              })}
            </g>

            {/* Station 2: Bottleneck Filler */}
            <g>
              <rect
                x="256"
                y="84"
                width="124"
                height="110"
                rx="6"
                fill={`url(#${bodyAmberId})`}
                stroke="#0f172a"
                strokeWidth="2.4"
              />
              {/* Hopper tank on top */}
              <polygon
                points="286,58 350,58 338,84 298,84"
                fill={`url(#${steelId})`}
                stroke="#0f172a"
                strokeWidth="1.8"
              />
              {/* Filler glass window */}
              <rect
                x="274"
                y="108"
                width="88"
                height="58"
                rx="4"
                fill="#451a03"
                stroke="#fde68a"
                strokeWidth="1.4"
              />
              {/* Filling nozzles */}
              {[292, 318, 344].map((nx) => (
                <g key={nx}>
                  <rect
                    x={nx - 3}
                    y="112"
                    width="6"
                    height="18"
                    fill="#cbd5e1"
                  />
                  <line
                    x1={nx}
                    y1="130"
                    x2={nx}
                    y2="150"
                    stroke="#fbbf24"
                    strokeWidth="2.6"
                  />
                  <rect
                    x={nx - 5}
                    y="148"
                    width="10"
                    height="17"
                    rx="2"
                    fill={`url(#${juiceGradId})`}
                    stroke="#fef3c7"
                    strokeWidth="0.9"
                  />
                </g>
              ))}
              {/* Bottleneck badge */}
              <rect
                x="256"
                y="34"
                width="124"
                height="22"
                rx="4"
                fill="#b45309"
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <text
                x="318"
                y="49"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill="#fef3c7"
                style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
              >
                {isAr ? '2. التعبئة (الاختناق)' : '2. Filler (Bottleneck)'}
              </text>
              <text
                x="318"
                y="184"
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#fef3c7"
              >
                80 bpm
              </text>
            </g>

            {/* Bottles moving between Filler -> Capper (spaced at 80 bpm) */}
            {[402, 434].map((bx) => (
              <g key={bx}>
                <rect
                  x={bx}
                  y="172"
                  width="10"
                  height="21"
                  rx="2"
                  fill={`url(#${juiceGradId})`}
                  stroke="#78350f"
                  strokeWidth="1"
                />
                <rect
                  x={bx + 2}
                  y="168"
                  width="6"
                  height="4"
                  rx="1"
                  fill="#fef3c7"
                />
              </g>
            ))}

            {/* Station 3: Capper */}
            <g>
              <rect
                x="462"
                y="96"
                width="112"
                height="98"
                rx="6"
                fill={`url(#${bodyBlueId})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              <rect
                x="478"
                y="112"
                width="80"
                height="52"
                rx="4"
                fill="#0c4a6e"
                stroke="#7dd3fc"
                strokeWidth="1.2"
              />
              <rect
                x="508"
                y="116"
                width="20"
                height="24"
                rx="2"
                fill="#e2e8f0"
              />
              <rect x="514" y="140" width="8" height="16" fill="#f59e0b" />
              <rect
                x="462"
                y="72"
                width="112"
                height="24"
                rx="4"
                fill="#e2e8f0"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <text
                x="518"
                y="88"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="#0f172a"
                style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
              >
                {isAr ? '3. التغطية' : '3. Capper'}
              </text>
              <text
                x="518"
                y="184"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#e0f2fe"
              >
                110 cap (80 act)
              </text>
            </g>

            {/* Starved gap before Packer */}
            <g>
              <line
                x1="582"
                y1="158"
                x2="642"
                y2="158"
                stroke="#64748b"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              <text
                x="612"
                y="150"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#475569"
                style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
              >
                {isAr ? 'فراغ / جوع' : 'Starved'}
              </text>
              <rect
                x="606"
                y="172"
                width="10"
                height="21"
                rx="2"
                fill={`url(#${juiceGradId})`}
                stroke="#78350f"
                strokeWidth="1"
              />
              <rect
                x="608"
                y="168"
                width="6"
                height="4"
                rx="1"
                fill="#0f172a"
              />
            </g>

            {/* Station 4: Packer */}
            <g>
              <rect
                x="650"
                y="96"
                width="112"
                height="98"
                rx="6"
                fill={`url(#${bodyBlueId})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              <rect
                x="668"
                y="114"
                width="76"
                height="48"
                rx="4"
                fill="#0c4a6e"
                stroke="#7dd3fc"
                strokeWidth="1.2"
              />
              {/* Carton boxes inside packer */}
              <rect
                x="678"
                y="130"
                width="26"
                height="24"
                rx="2"
                fill="#d6b48a"
                stroke="#78350f"
                strokeWidth="1.2"
              />
              <rect
                x="710"
                y="130"
                width="24"
                height="24"
                rx="2"
                fill="#d6b48a"
                stroke="#78350f"
                strokeWidth="1.2"
              />
              <rect
                x="650"
                y="72"
                width="112"
                height="24"
                rx="4"
                fill="#e2e8f0"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <text
                x="706"
                y="88"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="#0f172a"
                style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
              >
                {isAr ? '4. التغليف' : '4. Packer'}
              </text>
              <text
                x="706"
                y="184"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#e0f2fe"
              >
                130 cap (80 act)
              </text>
            </g>

            {/* Footer axis note inside SVG */}
            <text
              x="400"
              y="294"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#334155"
              style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
            >
              {isAr
                ? 'اتجاه تدفق الإنتاج: يسار ← يمين | صافي مبيعات الخط محكوم دائماً بـ 80 زجاجة/دقيقة'
                : 'Flow direction: left → right | Net line sales are strictly capped at 80 bottles/min'}
            </text>
          </svg>
        </div>

        {/* Compact digital KPI strip */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-400">
              {isAr ? 'المخرجات النهائية للمصنع' : 'Net Plant Throughput'}
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold text-amber-400">
              80 <span className="text-xs font-normal text-slate-300">bpm</span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {isAr
                ? 'قيمتها $24,000 / ساعة'
                : 'Worth $24,000 / hr at $5/bottle'}
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-400">
              {isAr ? 'معدل تراكم المخزون (WIP)' : 'WIP Build-Up Rate'}
            </div>
            <div
              className={`mt-1 font-mono text-xl font-extrabold ${
                isDbr ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {isDbr ? '0' : `+${wipDelta}`}{' '}
              <span className="text-xs font-normal text-slate-300">bpm</span>
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {isDbr
                ? isAr
                  ? 'مخزن زمني ثابت يحمي التعبئة'
                  : 'Fixed buffer protects Filler'
                : isAr
                  ? 'تجميد سيولة وتكدس قبل التعبئة'
                  : 'Frozen cash piling before Filler'}
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-400">
              {isAr ? 'الطاقة الفائضة في التغليف' : 'Packer Idle Capacity'}
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold text-sky-400">
              38.5%
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {isAr
                ? 'ينتظر التعبئة (80 من أصل 130)'
                : 'Waiting on Filler (80 of 130 bpm)'}
            </div>
          </div>
        </div>

        {/* Station cards below */}
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          {STATION_DATA.map((st) => {
            const isConstraint = st.id === 'fill';
            return (
              <div
                key={st.id}
                className={`rounded-lg border px-3 py-2 text-xs ${
                  isConstraint
                    ? 'border-amber-500/70 bg-amber-50 text-amber-950 dark:border-amber-500/50 dark:bg-amber-950/30 dark:text-amber-200'
                    : 'border-slate-300 bg-white/80 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <div className="font-bold">{isAr ? st.ar : st.en}</div>
                <div className="mt-0.5 font-mono text-[11px]">
                  {isConstraint
                    ? isAr
                      ? 'السرعة الحاكمة: 80/د'
                      : 'Governing: 80 bpm'
                    : isAr
                      ? `طاقة قصوى: ${st.maxCap}/د`
                      : `Max cap: ${st.maxCap} bpm`}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'المصدر: تطبيق هندسي لنظرية القيود (Goldratt, The Goal) ومبدأ الطبلة والمخزن والحبل (DBR) على خط تعبئة رباعي المحطات.'
          : 'Source: Engineering application of Theory of Constraints (Goldratt, The Goal) and Drum-Buffer-Rope (DBR) on a four-station bottling line.'}
      </figcaption>
    </figure>
  );
}
