import { useId, useState } from 'react';

interface MaintVsReliabilityCarVisualProps {
  lang?: 'ar' | 'en';
}

type FocusMode = 'compare' | 'maintenance' | 'reliability';

export default function MaintVsReliabilityCarVisual({
  lang = 'ar',
}: MaintVsReliabilityCarVisualProps) {
  const isAr = lang === 'ar';
  const [focus, setFocus] = useState<FocusMode>('compare');
  const [month, setMonth] = useState<number>(6);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const skyLeftId = `${uid}-sky-left`;
  const skyRightId = `${uid}-sky-right`;
  const carLeftId = `${uid}-car-left`;
  const carRightId = `${uid}-car-right`;
  const roadId = `${uid}-road`;
  const steamId = `${uid}-steam`;
  const haloId = `${uid}-halo`;

  const reactiveStops = Math.max(1, Math.floor((month + 1) / 2));
  const reactiveHours = reactiveStops * 3;
  const reactiveCost = reactiveStops * 180;
  const reliableStops = month >= 10 ? 1 : 0;
  const reliableChecks = Math.ceil(month / 3);
  const reliableCost = reliableChecks * 45 + reliableStops * 90;

  const leftOpacity = focus === 'reliability' ? 0.34 : 1;
  const rightOpacity = focus === 'maintenance' ? 0.34 : 1;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'تشبيه السيارة اليومية: الصيانة التفاعلية مقابل الموثوقية الاستباقية'
            : 'Everyday Car Analogy: Reactive Maintenance vs. Proactive Reliability'}
        </span>
        <div className="flex items-center gap-1">
          {(
            [
              ['compare', isAr ? 'مقارنة' : 'Compare'],
              ['maintenance', isAr ? 'الصيانة فقط' : 'Maintenance'],
              ['reliability', isAr ? 'الموثوقية فقط' : 'Reliability'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFocus(id)}
              className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
                focus === id
                  ? 'border-slate-800 bg-slate-800 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-400/70 bg-[#FAF7F0] text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300/80 bg-[#F7F5F0] dark:border-slate-700 dark:bg-slate-900">
          <svg
            viewBox="0 0 760 280"
            className="mx-auto block h-auto w-full max-w-[760px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقارنة بصرية بين ميكانيكي يصلّح إطاراً مثقوباً على جانب الطريق وسيارة ذكية تتحرك بهدوء مع فحوص استباقية'
                : 'Side-by-side road scene comparing roadside flat-tire repair with proactive smart vehicle health monitoring'
            }
          >
            <defs>
              <linearGradient id={skyLeftId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fde6c4" />
                <stop offset="65%" stopColor="#f8ebe0" />
                <stop offset="100%" stopColor="#f3e5d8" />
              </linearGradient>
              <linearGradient id={skyRightId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#cde9f7" />
                <stop offset="65%" stopColor="#e6f4f8" />
                <stop offset="100%" stopColor="#eef7f2" />
              </linearGradient>
              <linearGradient id={carLeftId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="55%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#991b1b" />
              </linearGradient>
              <linearGradient id={carRightId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="55%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#075985" />
              </linearGradient>
              <linearGradient id={roadId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <radialGradient id={steamId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* ================= LEFT SCENE: REACTIVE MAINTENANCE ================= */}
            <g
              onClick={() => setFocus('maintenance')}
              className="cursor-pointer"
              opacity={leftOpacity}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="0"
                y="0"
                width="380"
                height="280"
                fill={`url(#${skyLeftId})`}
              />
              {/* Distant warm hills */}
              <path
                d="M 0 185 Q 95 142 200 176 Q 290 148 380 182 L 380 218 L 0 218 Z"
                fill="#e2cfb8"
              />
              {/* Ground shoulder */}
              <rect x="0" y="206" width="380" height="20" fill="#d8c3a5" />
              {/* Asphalt road */}
              <rect
                x="0"
                y="220"
                width="380"
                height="60"
                fill={`url(#${roadId})`}
              />
              <line
                x1="12"
                y1="250"
                x2="368"
                y2="250"
                stroke="#f8fafc"
                strokeWidth="3"
                strokeDasharray="20 18"
                opacity="0.7"
              />

              {/* Red roadside warning triangle */}
              <g transform="translate(34, 198)">
                <polygon
                  points="18,4 34,30 2,30"
                  fill="#fef2f2"
                  stroke="#dc2626"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <rect
                  x="16.5"
                  y="13"
                  width="3"
                  height="9"
                  rx="1.5"
                  fill="#991b1b"
                />
                <circle cx="18" cy="25.5" r="1.8" fill="#991b1b" />
              </g>

              {/* Soft steam puffs from open hood */}
              <circle cx="148" cy="128" r="16" fill={`url(#${steamId})`} />
              <circle cx="164" cy="112" r="20" fill={`url(#${steamId})`} />
              <circle cx="144" cy="96" r="15" fill={`url(#${steamId})`} />

              {/* Stopped red car body (slightly tilted on flat front tire) */}
              <g transform="translate(96, 148) rotate(-2.5, 95, 58)">
                {/* Chassis shadow */}
                <ellipse
                  cx="98"
                  cy="74"
                  rx="88"
                  ry="8"
                  fill="#1e293b"
                  opacity="0.35"
                />
                {/* Lower body */}
                <path
                  d="M 10 46 L 26 24 L 62 12 L 130 12 L 160 32 L 184 36 C 192 38 194 46 194 54 L 194 64 L 8 64 L 8 52 Z"
                  fill={`url(#${carLeftId})`}
                  stroke="#450a0a"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                {/* Windows */}
                <path
                  d="M 65 18 L 126 18 L 148 34 L 52 34 Z"
                  fill="#e2e8f0"
                  stroke="#450a0a"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <line
                  x1="98"
                  y1="18"
                  x2="98"
                  y2="34"
                  stroke="#450a0a"
                  strokeWidth="1.5"
                />
                {/* Open front hood */}
                <path
                  d="M 12 46 L 44 10"
                  stroke="#7f1d1d"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <line
                  x1="20"
                  y1="45"
                  x2="36"
                  y2="18"
                  stroke="#64748b"
                  strokeWidth="2"
                />
                {/* Rear intact wheel */}
                <circle
                  cx="150"
                  cy="64"
                  r="16"
                  fill="#1e293b"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <circle cx="150" cy="64" r="7.5" fill="#cbd5e1" />
                {/* Front flat tire (squished) */}
                <ellipse
                  cx="48"
                  cy="70"
                  rx="20"
                  ry="9.5"
                  fill="#1e293b"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <ellipse cx="48" cy="66" rx="8" ry="5" fill="#cbd5e1" />
              </g>

              {/* Toolbox on road */}
              <g transform="translate(292, 198)">
                <rect
                  x="0"
                  y="6"
                  width="32"
                  height="20"
                  rx="3"
                  fill="#b45309"
                  stroke="#451a03"
                  strokeWidth="1.4"
                />
                <path
                  d="M 9 6 L 9 2 L 23 2 L 23 6"
                  fill="none"
                  stroke="#451a03"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <rect
                  x="13"
                  y="13"
                  width="6"
                  height="4"
                  rx="1"
                  fill="#fde68a"
                />
              </g>

              {/* Mechanic figure kneeling by flat tire */}
              <g transform="translate(106, 174)">
                {/* Hard hat / cap */}
                <circle
                  cx="14"
                  cy="11"
                  r="8"
                  fill="#fed7aa"
                  stroke="#7c2d12"
                  strokeWidth="1.2"
                />
                <path d="M 6 9 Q 14 1 22 9 Z" fill="#1d4ed8" />
                <line
                  x1="5"
                  y1="9"
                  x2="25"
                  y2="9"
                  stroke="#1e3a8a"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Torso (leaning toward tire) */}
                <path
                  d="M 10 20 L 24 20 L 28 42 L 10 42 Z"
                  fill="#2563eb"
                  stroke="#1e3a8a"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                {/* Legs kneeling */}
                <path
                  d="M 14 42 L 24 54 L 10 58"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Arm holding wrench */}
                <path
                  d="M 22 25 L 40 34"
                  fill="none"
                  stroke="#fed7aa"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 38 33 L 52 38"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle
                  cx="53"
                  cy="39"
                  r="3"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="2"
                />
              </g>

              {/* Clean top badge */}
              <rect
                x="18"
                y="16"
                width="150"
                height="32"
                rx="16"
                fill="#fff7ed"
                stroke="#dc2626"
                strokeWidth="1.6"
              />
              <circle cx="36" cy="32" r="5" fill="#dc2626" />
              <text
                x="98"
                y="36"
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#991b1b"
                style={
                  isAr
                    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                    : undefined
                }
              >
                {isAr ? 'الصيانة: إصلاح العطل' : 'MAINTENANCE: FIX'}
              </text>
            </g>

            {/* ================= CENTER DIVIDER ================= */}
            <line
              x1="380"
              y1="0"
              x2="380"
              y2="280"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <circle
              cx="380"
              cy="32"
              r="15"
              fill="#FAF7F0"
              stroke="#64748b"
              strokeWidth="1.8"
            />
            <text
              x="380"
              y="36"
              textAnchor="middle"
              fontSize="10"
              fontWeight="900"
              fill="#334155"
            >
              VS
            </text>

            {/* ================= RIGHT SCENE: PROACTIVE RELIABILITY ================= */}
            <g
              onClick={() => setFocus('reliability')}
              className="cursor-pointer"
              opacity={rightOpacity}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="380"
                y="0"
                width="380"
                height="280"
                fill={`url(#${skyRightId})`}
              />
              {/* Bright morning sun */}
              <circle cx="696" cy="54" r="24" fill="#fde047" opacity="0.9" />
              <circle cx="696" cy="54" r="34" fill="#fef08a" opacity="0.35" />
              {/* Calm rolling hills */}
              <path
                d="M 380 186 Q 470 144 570 174 Q 670 142 760 176 L 760 218 L 380 218 Z"
                fill="#b8dfca"
              />
              {/* Grass shoulder */}
              <rect x="380" y="206" width="380" height="20" fill="#86c5a3" />
              {/* Smooth highway */}
              <rect
                x="380"
                y="220"
                width="380"
                height="60"
                fill={`url(#${roadId})`}
              />
              <line
                x1="392"
                y1="250"
                x2="748"
                y2="250"
                stroke="#f8fafc"
                strokeWidth="3"
                strokeDasharray="20 18"
                opacity="0.8"
              />

              {/* Motion wind lines behind cruising car */}
              <line
                x1="416"
                y1="168"
                x2="462"
                y2="168"
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              <line
                x1="404"
                y1="184"
                x2="454"
                y2="184"
                stroke="#0d9488"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.6"
              />
              <line
                x1="428"
                y1="198"
                x2="466"
                y2="198"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.55"
              />

              {/* Protective sensor halo behind car */}
              <circle cx="576" cy="182" r="96" fill={`url(#${haloId})`} />

              {/* Sleek cruising teal-blue car */}
              <g transform="translate(476, 152)">
                <ellipse
                  cx="98"
                  cy="70"
                  rx="88"
                  ry="8"
                  fill="#0f172a"
                  opacity="0.3"
                />
                <path
                  d="M 10 42 L 26 26 L 62 10 L 132 10 L 164 28 L 190 36 C 196 38 198 46 198 54 L 198 62 L 6 62 L 6 50 Z"
                  fill={`url(#${carRightId})`}
                  stroke="#0c4a6e"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M 66 16 L 128 16 L 152 30 L 48 30 Z"
                  fill="#e0f2fe"
                  stroke="#0c4a6e"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <line
                  x1="100"
                  y1="16"
                  x2="100"
                  y2="30"
                  stroke="#0c4a6e"
                  strokeWidth="1.5"
                />
                {/* Headlight beam */}
                <polygon
                  points="196,42 232,36 232,58 196,50"
                  fill="#fef08a"
                  opacity="0.35"
                />
                {/* Spinning rear wheel */}
                <g
                  className="gf-spin"
                  style={{
                    transformBox: 'view-box',
                    transformOrigin: '48px 62px',
                  }}
                >
                  <circle
                    cx="48"
                    cy="62"
                    r="16"
                    fill="#1e293b"
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  <circle cx="48" cy="62" r="8" fill="#e2e8f0" />
                  <line
                    x1="48"
                    y1="54"
                    x2="48"
                    y2="70"
                    stroke="#475569"
                    strokeWidth="1.8"
                  />
                  <line
                    x1="40"
                    y1="62"
                    x2="56"
                    y2="62"
                    stroke="#475569"
                    strokeWidth="1.8"
                  />
                </g>
                {/* Spinning front wheel */}
                <g
                  className="gf-spin"
                  style={{
                    transformBox: 'view-box',
                    transformOrigin: '150px 62px',
                  }}
                >
                  <circle
                    cx="150"
                    cy="62"
                    r="16"
                    fill="#1e293b"
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  <circle cx="150" cy="62" r="8" fill="#e2e8f0" />
                  <line
                    x1="150"
                    y1="54"
                    x2="150"
                    y2="70"
                    stroke="#475569"
                    strokeWidth="1.8"
                  />
                  <line
                    x1="142"
                    y1="62"
                    x2="158"
                    y2="62"
                    stroke="#475569"
                    strokeWidth="1.8"
                  />
                </g>
              </g>

              {/* 3 Halo Check Callouts (Pressure / Temp / Oil) */}
              {/* 1. Tire Pressure */}
              <g transform="translate(506, 86)">
                <line
                  x1="18"
                  y1="30"
                  x2="18"
                  y2="112"
                  stroke="#10b981"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                  opacity="0.8"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="#ecfdf5"
                  stroke="#059669"
                  strokeWidth="2"
                />
                <text
                  x="18"
                  y="21"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fill="#065f46"
                >
                  PSI
                </text>
              </g>
              {/* 2. Engine Temperature */}
              <g transform="translate(566, 72)">
                <line
                  x1="18"
                  y1="32"
                  x2="18"
                  y2="86"
                  stroke="#0284c7"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                  opacity="0.8"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="#e0f2fe"
                  stroke="#0284c7"
                  strokeWidth="2"
                />
                <text
                  x="18"
                  y="22"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fill="#075985"
                >
                  °C
                </text>
              </g>
              {/* 3. Oil / Battery Check */}
              <g transform="translate(626, 86)">
                <line
                  x1="18"
                  y1="30"
                  x2="18"
                  y2="96"
                  stroke="#10b981"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                  opacity="0.8"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="#ecfdf5"
                  stroke="#059669"
                  strokeWidth="2"
                />
                <path
                  d="M 11.5 18.5 L 16 23 L 25 13.5"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Clean top badge */}
              <rect
                x="400"
                y="16"
                width="166"
                height="32"
                rx="16"
                fill="#ecfdf5"
                stroke="#059669"
                strokeWidth="1.6"
              />
              <circle cx="418" cy="32" r="5" fill="#059669" />
              <text
                x="488"
                y="36"
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#065f46"
                style={
                  isAr
                    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                    : undefined
                }
              >
                {isAr ? 'الموثوقية: منع العطل' : 'RELIABILITY: PREVENT'}
              </text>
            </g>
          </svg>
        </div>

        {/* Light Single-Row Simulation Strip */}
        <div className="mt-4 flex flex-col gap-3 rounded-lg border border-slate-300/80 bg-white/80 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex flex-1 flex-col gap-1">
            <label
              htmlFor={`${uid}-month`}
              className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              <span>{isAr ? 'الأفق الزمني للرحلات' : 'Time Horizon'}</span>
              <span
                dir="ltr"
                className="font-mono text-[#0c5ba0] dark:text-sky-300"
              >
                {month} {isAr ? 'شهور' : 'months'}
              </span>
            </label>
            <input
              id={`${uid}-month`}
              type="range"
              min={2}
              max={12}
              step={1}
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="w-full cursor-pointer accent-[#0c5ba0]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="rounded-md border border-rose-200 bg-rose-50 px-3 py-1.5 dark:border-rose-900/60 dark:bg-rose-950/40">
              <div className="font-semibold text-rose-800 dark:text-rose-200">
                {isAr ? 'رد فعل فقط' : 'Reactive only'}
              </div>
              <div
                dir="ltr"
                className="font-mono font-extrabold text-rose-900 dark:text-rose-100"
              >
                {reactiveStops} stops · {reactiveHours}h · ${reactiveCost}
              </div>
            </div>
            <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 dark:border-emerald-900/60 dark:bg-emerald-950/40">
              <div className="font-semibold text-emerald-800 dark:text-emerald-200">
                {isAr ? 'نظام موثوقية' : 'Reliability routine'}
              </div>
              <div
                dir="ltr"
                className="font-mono font-extrabold text-emerald-900 dark:text-emerald-100"
              >
                {reliableStops} stop · {reliableChecks} chk · ${reliableCost}
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
