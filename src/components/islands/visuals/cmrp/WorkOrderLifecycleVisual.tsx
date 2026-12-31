import { useId, useState } from 'react';

interface WorkOrderLifecycleVisualProps {
  lang?: 'ar' | 'en';
}

function HexBolt({
  cx,
  cy,
  r = 3.2,
  fill,
}: {
  cx: number;
  cy: number;
  r?: number;
  fill: string;
}) {
  const pts = Array.from({ length: 6 })
    .map((_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    })
    .join(' ');
  return (
    <g>
      <polygon points={pts} fill={fill} stroke="#1e293b" strokeWidth="0.7" />
      <circle cx={cx} cy={cy} r={r * 0.36} fill="#334155" opacity="0.7" />
    </g>
  );
}

function PipeFlange({
  x,
  cy,
  height = 28,
  gradId,
  boltFill,
}: {
  x: number;
  cy: number;
  height?: number;
  gradId: string;
  boltFill: string;
}) {
  const top = cy - height / 2;
  return (
    <g>
      <rect
        x={x - 3.5}
        y={top}
        width={7}
        height={height}
        rx={1.5}
        fill={`url(#${gradId})`}
        stroke="#1e293b"
        strokeWidth="1"
      />
      <HexBolt cx={x} cy={top + 4} r={2} fill={boltFill} />
      <HexBolt cx={x} cy={top + height - 4} r={2} fill={boltFill} />
    </g>
  );
}

export default function WorkOrderLifecycleVisual({
  lang = 'ar',
}: WorkOrderLifecycleVisualProps) {
  const [mode, setMode] = useState<'lifecycle' | 'bypass'>('lifecycle');
  const isAr = lang === 'ar';
  const isBypass = mode === 'bypass';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const pipeGrad = `${uid}-pipe`;
  const pipeVertGrad = `${uid}-pipe-v`;
  const funnelGrad = `${uid}-funnel`;
  const steelBoxGrad = `${uid}-steel-box`;
  const gateFaceGrad = `${uid}-gate-face`;
  const bypassGrad = `${uid}-bypass`;
  const vaultBodyGrad = `${uid}-vault-body`;
  const vaultSideGrad = `${uid}-vault-side`;
  const vaultTopGrad = `${uid}-vault-top`;
  const boltGrad = `${uid}-bolt`;
  const ledGlow = `${uid}-led-glow`;
  const floorShadow = `${uid}-floor-shadow`;
  const dropAnim = `${uid}-drop`;
  const flowAnim = `${uid}-flow`;

  const stages = [
    { num: '01', ar: 'طلب العمل (WR)', en: 'Work Request' },
    { num: '02', ar: 'حراسة البوابة', en: 'Screening Gate' },
    { num: '03', ar: 'التخطيط', en: 'Planning' },
    { num: '04', ar: 'الجدولة', en: 'Scheduling' },
    { num: '05', ar: 'التنفيذ', en: 'Execution' },
    { num: '06', ar: 'الإغلاق والتاريخ', en: 'Closure & Ledger' },
  ];

  // LED matrix colors for CMMS server/archive vault
  const ledMatrix = [
    ['#34d399', '#38bdf8', '#34d399', '#10b981'],
    ['#10b981', '#34d399', '#fbbf24', '#34d399'],
    ['#38bdf8', '#10b981', '#34d399', '#38bdf8'],
  ];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 4.2 — لوحة حراسة البوابة: تدفق منضبط في CMMS مقابل الالتفاف الشفهي'
            : 'FIG 4.2 — Screening Gate Control Board: Disciplined CMMS Flow vs Verbal Bypass'}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('bypass')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              isBypass
                ? 'border-rose-800 bg-rose-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'التفاف خارج النظام' : 'Unrecorded Bypass'}
          </button>
          <button
            type="button"
            onClick={() => setMode('lifecycle')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              !isBypass
                ? 'border-emerald-800 bg-emerald-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'الدورة الستية المنضبطة' : '6-Stage Controlled Flow'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 760 258"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مخطط لوحة تحكم يوضح بوابة التصفية وحماية المخطط مقابل مسار الالتفاف غير المسجل'
                : 'Control board diagram showing the screening gate protecting planning versus an unrecorded bypass pipe'
            }
          >
            <defs>
              <style>{`
                @keyframes ${dropAnim} {
                  0% { transform: translateY(-16px); opacity: 0; }
                  18% { opacity: 1; }
                  78% { opacity: 1; }
                  100% { transform: translateY(20px); opacity: 0; }
                }
                @keyframes ${flowAnim} {
                  from { stroke-dashoffset: 36; }
                  to { stroke-dashoffset: 0; }
                }
                .${uid}-capsule {
                  animation: ${dropAnim} 2.6s ease-in infinite;
                }
                .${uid}-capsule-2 {
                  animation: ${dropAnim} 2.6s ease-in 0.85s infinite;
                }
                .${uid}-capsule-3 {
                  animation: ${dropAnim} 2.6s ease-in 1.7s infinite;
                }
                .${uid}-flow {
                  animation: ${flowAnim} 1.05s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                  .${uid}-capsule,
                  .${uid}-capsule-2,
                  .${uid}-capsule-3,
                  .${uid}-flow {
                    animation: none !important;
                  }
                }
              `}</style>

              {/* Cylindrical horizontal pipe gradient */}
              <linearGradient id={pipeGrad} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="22%" stopColor="#e2e8f0" />
                <stop offset="48%" stopColor="#cbd5e1" />
                <stop offset="78%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              {/* Cylindrical vertical pipe gradient */}
              <linearGradient
                id={pipeVertGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#334155" />
                <stop offset="30%" stopColor="#cbd5e1" />
                <stop offset="55%" stopColor="#f1f5f9" />
                <stop offset="82%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              {/* Stainless funnel metallic cone */}
              <linearGradient id={funnelGrad} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="24%" stopColor="#e2e8f0" />
                <stop offset="45%" stopColor="#f8fafc" />
                <stop offset="72%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              {/* Brushed steel housing */}
              <linearGradient
                id={steelBoxGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>

              {/* Screening gate face plate */}
              <linearGradient
                id={gateFaceGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>

              {/* Bypass pipe gradient */}
              <linearGradient id={bypassGrad} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="50%" stopColor="#be123c" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>

              {/* 3D CMMS Server/Archive Vault gradients */}
              <linearGradient
                id={vaultBodyGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#334155" />
                <stop offset="42%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>

              <linearGradient
                id={vaultSideGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>

              <linearGradient
                id={vaultTopGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              {/* Bolt head gradient */}
              <radialGradient id={boltGrad} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="55%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </radialGradient>

              {/* Floor shadow */}
              <linearGradient
                id={floorShadow}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0f172a" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
              </linearGradient>

              {/* LED glow filter */}
              <filter id={ledGlow} x="-70%" y="-70%" width="240%" height="240%">
                <feGaussianBlur stdDeviation="2.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Engineering grid */}
            {Array.from({ length: 18 }).map((_, i) => (
              <line
                key={`g-${i}`}
                x1={i * 44}
                y1={0}
                x2={i * 44}
                y2={258}
                stroke="#cbd5e1"
                strokeWidth="0.6"
                strokeDasharray="3 4"
                opacity="0.55"
              />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <line
                key={`gh-${i}`}
                x1={0}
                y1={i * 40}
                x2={760}
                y2={i * 40}
                stroke="#cbd5e1"
                strokeWidth="0.6"
                strokeDasharray="3 4"
                opacity="0.45"
              />
            ))}

            {/* Floor baseplate & ambient shadow */}
            <rect
              x={16}
              y={241}
              width={728}
              height={9}
              fill={`url(#${floorShadow})`}
            />
            <rect x={18} y={235} width={724} height={7} rx={2} fill="#1e293b" />
            <line
              x1={20}
              y1={236}
              x2={740}
              y2={236}
              stroke="#64748b"
              strokeWidth="1"
            />

            {/* Support Stanchions for Intermediate Stages 03, 04, 05 */}
            {[358, 472, 586].map((sx) => (
              <g key={`st-${sx}`}>
                <rect
                  x={sx - 6}
                  y={137}
                  width={12}
                  height={98}
                  fill={`url(#${pipeVertGrad})`}
                  stroke="#334155"
                  strokeWidth="0.9"
                />
                <polygon
                  points={`${sx - 14},235 ${sx + 14},235 ${sx + 11},227 ${sx - 11},227`}
                  fill="#475569"
                  stroke="#1e293b"
                  strokeWidth="0.9"
                />
              </g>
            ))}

            {/* ── BYPASS PIPE (behind reject chute junction, active in bypass mode) ── */}
            <g opacity={isBypass ? 1 : 0.22}>
              {/* Outer steel casing path */}
              <path
                d="M 76,138 L 76,174 Q 76,184 86,184 L 542,184 Q 552,184 552,194 L 552,204"
                fill="none"
                stroke="#334155"
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Inner metallic / crimson pipe body */}
              <path
                d="M 76,138 L 76,174 Q 76,184 86,184 L 542,184 Q 552,184 552,194 L 552,204"
                fill="none"
                stroke={isBypass ? `url(#${bypassGrad})` : '#64748b'}
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Animated dashed flow chevrons ONLY when bypass is active */}
              {isBypass && (
                <path
                  d="M 76,138 L 76,174 Q 76,184 86,184 L 542,184 Q 552,184 552,194 L 552,204"
                  fill="none"
                  stroke="#fecdd3"
                  strokeWidth="3.5"
                  strokeDasharray="10 8"
                  strokeLinecap="round"
                  className={`${uid}-flow`}
                />
              )}
              {/* Pipe flange collars along bypass */}
              <PipeFlange
                x={140}
                cy={184}
                height={26}
                gradId={pipeGrad}
                boltFill={`url(#${boltGrad})`}
              />
              <PipeFlange
                x={365}
                cy={184}
                height={26}
                gradId={pipeGrad}
                boltFill={`url(#${boltGrad})`}
              />
              <PipeFlange
                x={510}
                cy={184}
                height={26}
                gradId={pipeGrad}
                boltFill={`url(#${boltGrad})`}
              />

              {/* LOST HISTORY Catch Basin anchored to floor */}
              <rect
                x={440}
                y={198}
                width={224}
                height={37}
                rx={6}
                fill={isBypass ? '#4c0519' : '#334155'}
                stroke={isBypass ? '#fb7185' : '#64748b'}
                strokeWidth="2"
                filter={isBypass ? `url(#${ledGlow})` : undefined}
              />
              <rect
                x={446}
                y={204}
                width={212}
                height={25}
                rx={3}
                fill={isBypass ? '#881337' : '#1e293b'}
                opacity="0.7"
              />
              <text
                x={552}
                y={220}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="10.2"
                fontWeight="800"
                fill={isBypass ? '#fecdd3' : '#94a3b8'}
              >
                LOST HISTORY • ZERO MTBF
              </text>
              <HexBolt cx={448} cy={205} r={2} fill={`url(#${boltGrad})`} />
              <HexBolt cx={656} cy={205} r={2} fill={`url(#${boltGrad})`} />
            </g>

            {/* ── MAIN HORIZONTAL METALLIC PIPELINE (Hopper -> Gate -> 03 -> 04 -> 05 -> Vault) ── */}
            {/* Segment 1: Hopper to Gatekeeper */}
            <rect
              x={110}
              y={86}
              width={66}
              height={20}
              fill={`url(#${pipeGrad})`}
              stroke="#1e293b"
              strokeWidth="1.2"
            />
            <PipeFlange
              x={122}
              cy={96}
              height={30}
              gradId={pipeGrad}
              boltFill={`url(#${boltGrad})`}
            />
            <PipeFlange
              x={172}
              cy={96}
              height={30}
              gradId={pipeGrad}
              boltFill={`url(#${boltGrad})`}
            />

            {/* Segment 2: Gatekeeper to CMMS Vault */}
            <rect
              x={282}
              y={86}
              width={364}
              height={20}
              fill={`url(#${pipeGrad})`}
              stroke="#1e293b"
              strokeWidth="1.2"
              opacity={isBypass ? '0.32' : '1'}
            />
            {/* Active dashed flow chevrons ONLY on lifecycle path */}
            {!isBypass && (
              <>
                <line
                  x1={116}
                  y1={96}
                  x2={176}
                  y2={96}
                  stroke="#34d399"
                  strokeWidth="4"
                  strokeDasharray="10 8"
                  className={`${uid}-flow`}
                />
                <line
                  x1={282}
                  y1={96}
                  x2={644}
                  y2={96}
                  stroke="#34d399"
                  strokeWidth="4"
                  strokeDasharray="10 8"
                  className={`${uid}-flow`}
                />
              </>
            )}

            {/* Flanged Pipe Joints along Controlled Pipeline */}
            {[286, 312, 404, 426, 518, 540, 632, 643].map((fx) => (
              <g key={`fl-${fx}`} opacity={isBypass ? 0.35 : 1}>
                <PipeFlange
                  x={fx}
                  cy={96}
                  height={30}
                  gradId={pipeGrad}
                  boltFill={`url(#${boltGrad})`}
                />
              </g>
            ))}

            {/* ── STAGE 01: 3D TAPERED STAINLESS INCOMING REQUESTS HOPPER ── */}
            {/* Vertical support struts */}
            <line
              x1={42}
              y1={128}
              x2={42}
              y2={235}
              stroke="#475569"
              strokeWidth="5"
            />
            <line
              x1={110}
              y1={128}
              x2={110}
              y2={235}
              stroke="#475569"
              strokeWidth="5"
            />
            <polygon
              points="32,235 52,235 49,227 35,227"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="0.9"
            />
            <polygon
              points="100,235 120,235 117,227 103,227"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="0.9"
            />

            {/* Animated Request Capsules dropping into funnel mouth */}
            <g>
              <g className={`${uid}-capsule`}>
                <rect
                  x={48}
                  y={32}
                  width={22}
                  height={11}
                  rx={5.5}
                  fill="#0284c7"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <circle cx={53} cy={37.5} r={1.8} fill="#e0f2fe" />
              </g>
              <g className={`${uid}-capsule-2`}>
                <rect
                  x={78}
                  y={28}
                  width={22}
                  height={11}
                  rx={5.5}
                  fill="#f59e0b"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <circle cx={83} cy={33.5} r={1.8} fill="#fef3c7" />
              </g>
              <g className={`${uid}-capsule-3`}>
                <rect
                  x={64}
                  y={30}
                  width={22}
                  height={11}
                  rx={5.5}
                  fill="#dc2626"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <circle cx={69} cy={35.5} r={1.8} fill="#fee2e2" />
              </g>
            </g>

            {/* Tapered 3D stainless cone body */}
            <polygon
              points="26,59 126,59 102,130 50,130"
              fill={`url(#${funnelGrad})`}
              stroke="#1e293b"
              strokeWidth="1.5"
            />
            {/* Inner curved rim shadow */}
            <ellipse
              cx={76}
              cy={59}
              rx={50}
              ry={4.5}
              fill="#334155"
              opacity="0.55"
            />
            {/* Horizontal weld seam band */}
            <line
              x1={42}
              y1={106}
              x2={110}
              y2={106}
              stroke="#64748b"
              strokeWidth="1.2"
              opacity="0.6"
            />
            {/* Bolted Top Flange Ring */}
            <rect
              x={19}
              y={50}
              width={114}
              height={10}
              rx={2}
              fill={`url(#${steelBoxGrad})`}
              stroke="#1e293b"
              strokeWidth="1.2"
            />
            {[27, 51, 76, 101, 125].map((bx) => (
              <HexBolt
                key={`hf-${bx}`}
                cx={bx}
                cy={55}
                r={2.2}
                fill={`url(#${boltGrad})`}
              />
            ))}
            {/* Bottom Discharge Neck Flange */}
            <rect
              x={46}
              y={130}
              width={60}
              height={9}
              rx={1.5}
              fill={`url(#${steelBoxGrad})`}
              stroke="#1e293b"
              strokeWidth="1.1"
            />
            <HexBolt cx={53} cy={134.5} r={2} fill={`url(#${boltGrad})`} />
            <HexBolt cx={99} cy={134.5} r={2} fill={`url(#${boltGrad})`} />
            {/* Hopper Header Tag */}
            <rect x={36} y={12} width={80} height={18} rx={4} fill="#0f172a" />
            <text
              x={76}
              y={24.5}
              textAnchor="middle"
              fontFamily="monospace"
              fontSize="9.8"
              fontWeight="700"
              fill="#e2e8f0"
            >
              01 WR INTAKE
            </text>

            {/* ── REJECT / MERGE CHUTE DOWNWARD FROM GATEKEEPER ── */}
            <rect
              x={216}
              y={152}
              width={26}
              height={46}
              fill={`url(#${pipeVertGrad})`}
              stroke="#334155"
              strokeWidth="1.2"
              opacity={isBypass ? 0.45 : 1}
            />
            <rect
              x={178}
              y={198}
              width={102}
              height={37}
              rx={5}
              fill="#e2e8f0"
              stroke="#475569"
              strokeWidth="1.5"
              opacity={isBypass ? 0.55 : 1}
            />
            <rect
              x={186}
              y={205}
              width={86}
              height={23}
              rx={3}
              fill="#cbd5e1"
              stroke="#64748b"
              strokeWidth="1"
            />
            <text
              x={229}
              y={220}
              textAnchor="middle"
              fontFamily="monospace"
              fontSize="9.5"
              fontWeight="800"
              fill="#334155"
            >
              DUP / REJECT
            </text>
            <HexBolt cx={185} cy={205} r={1.8} fill={`url(#${boltGrad})`} />
            <HexBolt cx={273} cy={205} r={1.8} fill={`url(#${boltGrad})`} />

            {/* ── STAGE 02: 3D CHAMFERED SCREENING GATEKEEPER VALVE HOUSING ── */}
            <g>
              {/* Outer 3D chamfered steel housing */}
              <polygon
                points="186,38 272,38 282,48 282,144 272,154 186,154 176,144 176,48"
                fill={`url(#${steelBoxGrad})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              {/* Inner machined face plate */}
              <polygon
                points="191,44 267,44 276,53 276,139 267,148 191,148 182,139 182,53"
                fill={`url(#${gateFaceGrad})`}
                stroke="#475569"
                strokeWidth="1"
              />
              {/* 4 Corner Hex Bolts */}
              <HexBolt cx={189} cy={52} r={3.2} fill={`url(#${boltGrad})`} />
              <HexBolt cx={269} cy={52} r={3.2} fill={`url(#${boltGrad})`} />
              <HexBolt cx={189} cy={140} r={3.2} fill={`url(#${boltGrad})`} />
              <HexBolt cx={269} cy={140} r={3.2} fill={`url(#${boltGrad})`} />

              {/* Recessed Status Header Display */}
              <rect
                x={196}
                y={50}
                width={66}
                height={19}
                rx={3}
                fill="#0f172a"
              />
              <text
                x={229}
                y={63}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="9.8"
                fontWeight="800"
                fill={isBypass ? '#fb7185' : '#38bdf8'}
              >
                02 GATE
              </text>

              {/* Glowing Traffic LED Indicator (OPEN emerald vs BYPASS crimson) */}
              <rect
                x={196}
                y={74}
                width={66}
                height={18}
                rx={4}
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="1"
              />
              <circle
                cx={207}
                cy={83}
                r={5}
                fill={isBypass ? '#fb7185' : '#34d399'}
                filter={`url(#${ledGlow})`}
              />
              <circle cx={205.5} cy={81.5} r={1.6} fill="#ffffff" />
              <text
                x={236}
                y={86.5}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="8.8"
                fontWeight="800"
                fill={isBypass ? '#fecdd3' : '#a7f3d0'}
              >
                {isBypass ? 'BYPASS' : 'OPEN'}
              </text>

              {/* Mechanical Diverter Lever quadrant arc */}
              <path
                d="M 229,116 m 24,0 a 24,24 0 0,1 -24,24"
                fill="none"
                stroke="#1e293b"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.45"
              />

              {/* Pivot Hub */}
              <circle
                cx={229}
                cy={116}
                r={12}
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <circle cx={229} cy={116} r={5.5} fill={`url(#${boltGrad})`} />

              {/* Rotating Mechanical Diverter Lever (strict transformBox: 'view-box') */}
              <g
                className="motion-reduce:transition-none"
                style={{
                  transformBox: 'view-box',
                  transformOrigin: '229px 116px',
                  transform: isBypass ? 'rotate(95deg)' : 'rotate(0deg)',
                  transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <rect
                  x={229}
                  y={112.5}
                  width={31}
                  height={7}
                  rx={3.5}
                  fill="#0f172a"
                  stroke="#475569"
                  strokeWidth="0.9"
                />
                <circle
                  cx={260}
                  cy={116}
                  r={6.2}
                  fill={isBypass ? '#e11d48' : '#059669'}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <circle
                  cx={258}
                  cy={114}
                  r={1.8}
                  fill="#ffffff"
                  opacity="0.7"
                />
              </g>
            </g>

            {/* ── INTERMEDIATE STAGES 03, 04, 05 ── */}
            {[
              { x: 316, num: '03', code: 'PLAN', color: '#0369a1' },
              { x: 430, num: '04', code: 'SCHD', color: '#b45309' },
              { x: 544, num: '05', code: 'EXEC', color: '#c2410c' },
            ].map((st) => (
              <g key={st.num} opacity={isBypass ? 0.32 : 1}>
                <rect
                  x={st.x}
                  y={55}
                  width={84}
                  height={82}
                  rx={7}
                  fill={`url(#${steelBoxGrad})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                <rect
                  x={st.x + 5}
                  y={60}
                  width={74}
                  height={22}
                  rx={4}
                  fill={st.color}
                />
                <text
                  x={st.x + 42}
                  y={74.5}
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontSize="10.2"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {st.num} • {st.code}
                </text>
                {/* Rotary pressure/progress dial */}
                <circle
                  cx={st.x + 42}
                  cy={109}
                  r={16}
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                <circle
                  cx={st.x + 42}
                  cy={109}
                  r={11.5}
                  fill="#f8fafc"
                  stroke={st.color}
                  strokeWidth="1.8"
                />
                <line
                  x1={st.x + 42}
                  y1={109}
                  x2={st.x + 49}
                  y2={102}
                  stroke={st.color}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx={st.x + 42} cy={109} r={2.5} fill="#0f172a" />
                {/* Corner rivets */}
                <HexBolt
                  cx={st.x + 8}
                  cy={129}
                  r={1.8}
                  fill={`url(#${boltGrad})`}
                />
                <HexBolt
                  cx={st.x + 76}
                  cy={129}
                  r={1.8}
                  fill={`url(#${boltGrad})`}
                />
              </g>
            ))}

            {/* ── STAGE 06: 3D STEEL CMMS SERVER / ARCHIVE VAULT CABINET ── */}
            <g opacity={isBypass ? 0.34 : 1}>
              {/* Cabinet anchor feet flush to floor */}
              <rect
                x={656}
                y={156}
                width={14}
                height={79}
                fill={`url(#${pipeVertGrad})`}
                stroke="#1e293b"
                strokeWidth="1"
              />
              <rect
                x={716}
                y={156}
                width={14}
                height={79}
                fill={`url(#${pipeVertGrad})`}
                stroke="#1e293b"
                strokeWidth="1"
              />
              <polygon
                points="649,235 677,235 674,227 652,227"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="0.9"
              />
              <polygon
                points="709,235 737,235 734,227 712,227"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="0.9"
              />

              {/* 3D Side Bevel (depth) */}
              <polygon
                points="734,36 744,44 744,158 734,158"
                fill={`url(#${vaultSideGrad})`}
                stroke="#020617"
                strokeWidth="1"
              />
              {/* 3D Top Bevel */}
              <polygon
                points="646,36 656,28 744,28 734,36"
                fill={`url(#${vaultTopGrad})`}
                stroke="#0f172a"
                strokeWidth="1"
              />
              {/* Main Vault Chassis */}
              <rect
                x={646}
                y={36}
                width={88}
                height={122}
                rx={5}
                fill={`url(#${vaultBodyGrad})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              {/* Inner recessed steel door frame */}
              <rect
                x={652}
                y={42}
                width={76}
                height={110}
                rx={3}
                fill="none"
                stroke="#475569"
                strokeWidth="1.2"
              />
              {/* Vault Header Bezel */}
              <rect
                x={657}
                y={47}
                width={66}
                height={19}
                rx={3}
                fill="#020617"
                stroke="#059669"
                strokeWidth="1"
              />
              <text
                x={690}
                y={60}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="9.8"
                fontWeight="800"
                fill="#6ee7b7"
              >
                06 CMMS
              </text>

              {/* Glowing LED Matrix (4x3 server indicators) */}
              <rect
                x={658}
                y={71}
                width={64}
                height={26}
                rx={3}
                fill="#020617"
                stroke="#334155"
                strokeWidth="0.8"
              />
              {ledMatrix.map((row, ri) =>
                row.map((col, ci) => (
                  <circle
                    key={`led-${ri}-${ci}`}
                    cx={668 + ci * 14.5}
                    cy={77.5 + ri * 6.5}
                    r={2.2}
                    fill={isBypass ? '#475569' : col}
                    filter={!isBypass ? `url(#${ledGlow})` : undefined}
                    opacity={isBypass ? 0.35 : 0.95}
                  />
                ))
              )}

              {/* Sculpted Circular Vault Lock Wheel */}
              <circle
                cx={690}
                cy={124}
                r={20}
                fill="#0f172a"
                stroke="#94a3b8"
                strokeWidth="2.4"
              />
              <circle
                cx={690}
                cy={124}
                r={15.5}
                fill="none"
                stroke="#059669"
                strokeWidth="1.4"
                opacity={isBypass ? 0.3 : 0.9}
              />
              {/* 3 Chrome Lock Wheel Spokes */}
              {[0, 120, 240].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <line
                    key={`spoke-${deg}`}
                    x1={690}
                    y1={124}
                    x2={690 + Math.cos(rad) * 18}
                    y2={124 + Math.sin(rad) * 18}
                    stroke="#cbd5e1"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                );
              })}
              {/* Center hub + MTBF badge */}
              <circle
                cx={690}
                cy={124}
                r={7.5}
                fill={`url(#${boltGrad})`}
                stroke="#0f172a"
                strokeWidth="1"
              />
              <text
                x={690}
                y={150}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="8.2"
                fontWeight="800"
                fill="#a7f3d0"
              >
                MTBF VAULT
              </text>

              {/* Vault Corner Rivets */}
              <HexBolt cx={656} cy={46} r={1.8} fill={`url(#${boltGrad})`} />
              <HexBolt cx={724} cy={46} r={1.8} fill={`url(#${boltGrad})`} />
              <HexBolt cx={656} cy={148} r={1.8} fill={`url(#${boltGrad})`} />
              <HexBolt cx={724} cy={148} r={1.8} fill={`url(#${boltGrad})`} />
            </g>
          </svg>
        </div>

        {/* High-contrast small KPI readout strip */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'دقة MTBF / MTTR' : 'MTBF / MTTR Trust'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-sm font-bold ${
                isBypass ? 'text-rose-300' : 'text-emerald-300'
              }`}
            >
              {isBypass ? '0% — Blind' : '100% — Valid'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'سلامة سجل التراكم' : 'Backlog Integrity'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-sm font-bold ${
                isBypass ? 'text-rose-300' : 'text-sky-300'
              }`}
            >
              {isBypass ? 'Unmeasured' : 'Tracked'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'أثر التكاليف' : 'Asset Cost Ledger'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-sm font-bold ${
                isBypass ? 'text-amber-300' : 'text-emerald-300'
              }`}
            >
              {isBypass ? 'Unallocated' : 'Per Asset'}
            </div>
          </div>
        </div>

        {/* 6 Stage Legend Chips */}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {stages.map((s) => (
            <div
              key={s.num}
              className={`rounded-md border px-2.5 py-2 text-center text-xs ${
                isBypass && Number(s.num) >= 2
                  ? 'border-rose-300 bg-rose-50/70 text-rose-900 opacity-75 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-200'
                  : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100'
              }`}
            >
              <span
                dir="ltr"
                className="block font-mono text-[10px] font-bold text-slate-500 dark:text-slate-300"
              >
                {s.num}
              </span>
              <span className="mt-0.5 block font-bold">
                {isAr ? s.ar : s.en}
              </span>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
