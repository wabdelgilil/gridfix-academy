import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface CriticalityRedundancyVisualProps {
  lang?: 'ar' | 'en';
}

type RedundancyConfig = 'solo' | 'onePlusOne' | 'nPlusOne';
type PumpStatus = 'run' | 'standby' | 'fail' | 'empty';

interface BranchSpec {
  id: string;
  tag: string;
  centerY: number;
  status: PumpStatus;
  loadLabel: string;
  isTakeover?: boolean;
}

const SINGLE_PUMP_AVAILABILITY = 0.95; // 95% inherent availability (438h downtime/yr)
const DOWNTIME_COST_PER_HR_USD = 2500;
const HOURS_PER_YEAR = 8760;

const VIEWBOX_W = 680;
const VIEWBOX_H = 390;

// Exact Y centers for the 3 parallel piping branches
const BRANCH_A_Y = 68;
const BRANCH_B_Y = 195;
const BRANCH_C_Y = 322;

// Motor slot geometry aligned to the RibbedMotorUnitSvg shaft axis (y = 167/300)
const MOTOR_SLOT_W = 112;
const MOTOR_SLOT_X = 284; // centered around x = 340
const SHAFT_OFFSET_Y = 49;

export default function CriticalityRedundancyVisual({
  lang = 'ar',
}: CriticalityRedundancyVisualProps) {
  const [config, setConfig] = useState<RedundancyConfig>('solo');
  const [pumpAFailed, setPumpAFailed] = useState(false);

  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const pipeMetalId = `${uid}-pipe-metal`;
  const tankShellId = `${uid}-tank-shell`;
  const fluidId = `${uid}-fluid`;

  // Exact system availability & expected annual downtime from configuration
  const q = 1 - SINGLE_PUMP_AVAILABILITY;
  const systemAvailability =
    config === 'solo'
      ? SINGLE_PUMP_AVAILABILITY
      : config === 'onePlusOne'
        ? 1 - q * q
        : 1 - (3 * q * q - 2 * q * q * q); // 2-of-3 (N+1)

  const expectedDowntimeHrs = HOURS_PER_YEAR * (1 - systemAvailability);
  const expectedAnnualLossUsd = expectedDowntimeHrs * DOWNTIME_COST_PER_HR_USD;

  const lineRunning = config !== 'solo' || !pumpAFailed;
  const flowRatePct = lineRunning ? 100 : 0;
  const tier =
    config === 'solo' ? 'A' : config === 'onePlusOne' ? 'B' : 'B / C';

  const availabilityPctText =
    config === 'nPlusOne'
      ? (systemAvailability * 100).toFixed(3)
      : (systemAvailability * 100).toFixed(2);

  // Per-branch operational state directly driving both pipes and inline motors
  const branchA: BranchSpec = {
    id: 'a',
    tag: 'P-101A',
    centerY: BRANCH_A_Y,
    status: pumpAFailed ? 'fail' : 'run',
    loadLabel: pumpAFailed ? '0%' : config === 'nPlusOne' ? '50%' : '100%',
  };

  const branchB: BranchSpec = {
    id: 'b',
    tag: 'P-101B',
    centerY: BRANCH_B_Y,
    status:
      config === 'solo'
        ? 'empty'
        : config === 'onePlusOne'
          ? pumpAFailed
            ? 'run'
            : 'standby'
          : 'run',
    loadLabel:
      config === 'solo'
        ? ''
        : config === 'onePlusOne'
          ? pumpAFailed
            ? '100%'
            : '0%'
          : '50%',
    isTakeover: config === 'onePlusOne' && pumpAFailed,
  };

  const branchC: BranchSpec = {
    id: 'c',
    tag: 'P-101C',
    centerY: BRANCH_C_Y,
    status: config !== 'nPlusOne' ? 'empty' : pumpAFailed ? 'run' : 'standby',
    loadLabel: config !== 'nPlusOne' ? '' : pumpAFailed ? '50%' : '0%',
    isTakeover: config === 'nPlusOne' && pumpAFailed,
  };

  const branches = [branchA, branchB, branchC];

  const getPipeColor = (b: BranchSpec) => {
    if (b.status === 'fail') return '#dc2626';
    if (b.status === 'run') return b.isTakeover ? '#059669' : '#0284c7';
    if (b.status === 'standby') return '#b45309';
    return '#94a3b8';
  };

  const getBadgeText = (b: BranchSpec) => {
    if (b.status === 'fail') return isAr ? 'معطّلة / FAULT' : 'FAULT';
    if (b.status === 'standby') return isAr ? 'احتياطي / STANDBY' : 'STANDBY';
    if (b.status === 'run') {
      if (config === 'nPlusOne') {
        return isAr ? `تعمل ${b.loadLabel}` : `RUN ${b.loadLabel}`;
      }
      return b.isTakeover
        ? isAr
          ? 'تعمل 100% / RUN'
          : 'TAKEOVER 100%'
        : isAr
          ? 'تعمل / RUN'
          : 'RUN 100%';
    }
    return isAr ? 'غير مركّبة' : 'Not Installed';
  };

  const getBadgeClasses = (b: BranchSpec) => {
    if (b.status === 'fail') {
      return 'border-rose-600/80 bg-rose-600 text-white';
    }
    if (b.status === 'run') {
      return b.isTakeover
        ? 'border-emerald-600/80 bg-emerald-600 text-white'
        : 'border-sky-600/80 bg-[#0284c7] text-white';
    }
    if (b.status === 'standby') {
      return 'border-amber-500/70 bg-amber-100 text-amber-900 dark:bg-amber-950/90 dark:text-amber-200';
    }
    return 'border-slate-300 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400';
  };

  const statusLine = isAr
    ? !pumpAFailed
      ? config === 'solo'
        ? 'الوضع الآن: المضخة P-101A تعمل منفردة بتدفق 100% — أي عطل ميكانيكي أو كهربائي فيها يوقف خط الإنتاج فوراً.'
        : config === 'onePlusOne'
          ? 'الوضع الآن: P-101A تغذي الخط بتدفق 100% بينما P-101B في وضع الاستعداد الجاهز لامتصاص أي تعطل لحظي.'
          : 'الوضع الآن: مضختان تتقاسمان 100% من الحمل (50% لكل منهما) مع مضخة ثالثة (+1) جاهزة للتدخل الفوري.'
      : config === 'solo'
        ? 'توقف كامل! المضخة P-101A خرجت من الخدمة بلا بديل — انهار التدفق إلى 0% وبدأ الخط يخسر نحو 2,500 دولار في الساعة.'
        : config === 'onePlusOne'
          ? 'امتُصّت الصدمة! توقف P-101A فتح خط الاحتياطي وأقلعت P-101B فوراً؛ بقي التدفق مستمراً عند 100% دون ثانية توقف.'
          : 'الخط محمي! عند توقف P-101A عملت P-101B و P-101C معاً بالتوازي (50% + 50%) وبقي التدفق ثابتاً عند 100%.'
    : !pumpAFailed
      ? config === 'solo'
        ? 'Live state: Pump P-101A carries 100% of line flow alone — any bearing or seal trip halts production immediately.'
        : config === 'onePlusOne'
          ? 'Live state: P-101A feeds 100% flow while P-101B stands ready in hot standby for instant takeover.'
          : 'Live state: Two duty pumps share 100% load (50% each) while a third standby pump (+1) waits for automatic cutover.'
      : config === 'solo'
        ? 'Line halted! P-101A tripped with no backup — flow collapsed to 0%, burning roughly $2,500 per hour in downtime.'
        : config === 'onePlusOne'
          ? 'Shock absorbed! P-101B started automatically the moment P-101A tripped — flow stays locked at 100%.'
          : 'Line protected! P-101B and P-101C run in parallel (50% + 50%) — flow and discharge pressure hold steady at 100%.';

  // Vertical manifold leg active states
  const suctionUpperActive = branchA.status === 'run';
  const suctionLowerActive = branchC.status === 'run';
  const dischargeUpperActive = branchA.status === 'run';
  const dischargeLowerActive = branchC.status === 'run';
  const anyFlowActive = branches.some((b) => b.status === 'run');
  const dischargeMainColor = !lineRunning
    ? '#dc2626'
    : pumpAFailed && config !== 'solo'
      ? '#059669'
      : '#0284c7';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Single learning objective banner */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: إثبات بالأرقام كيف تخفض الازدواجية (1+1 و N+1) حرجية نفس المضخة من فئة A إلى فئة B.'
          : 'Learning objective: Prove mathematically how redundancy (1+1 and N+1) drops the exact same pump from Tier A to Tier B.'}
      </div>

      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 bg-[#E9E6DD] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/50">
        <div className="flex flex-wrap rounded-lg border border-slate-300 bg-white/80 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-950/60">
          {(
            [
              { key: 'solo', label: isAr ? 'فردي (Solo)' : 'Solo (1×100%)' },
              {
                key: 'onePlusOne',
                label: isAr ? 'مزدوج (1+1)' : 'Standby (1+1)',
              },
              {
                key: 'nPlusOne',
                label: isAr ? 'متوازي (N+1)' : 'Parallel (2+1)',
              },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setConfig(opt.key)}
              className={`cursor-pointer rounded-md px-2.5 py-1.5 transition-colors ${
                config === opt.key
                  ? 'bg-[#1482DB] text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPumpAFailed((prev) => !prev)}
          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
            pumpAFailed
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-500'
              : 'border-rose-600 bg-rose-600 text-white hover:bg-rose-500'
          }`}
        >
          {pumpAFailed
            ? isAr
              ? 'إعادة تشغيل P-101A'
              : 'Reset P-101A'
            : isAr
              ? 'حقن عطل في P-101A'
              : 'Inject Fault on P-101A'}
        </button>
      </div>

      {/* Main grid: Unified Inline Piping Schematic + Compact Matte Telemetry Panel */}
      <div className="grid gap-5 p-5 lg:grid-cols-12">
        <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3.5 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-8">
          <div
            className="mb-2 flex items-center justify-between font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-400"
            dir="ltr"
          >
            <span>HEADER P-101 // DEMAND: 100%</span>
            <span
              className={
                !lineRunning
                  ? 'font-bold text-rose-600 dark:text-rose-400'
                  : pumpAFailed
                    ? 'font-bold text-amber-600 dark:text-amber-300'
                    : 'font-bold text-emerald-700 dark:text-emerald-400'
              }
            >
              FLOW: {flowRatePct}% ({lineRunning ? 'ONLINE' : 'HALTED'})
            </span>
          </div>

          {/* Unified schematic container: exact SVG/HTML coordinate sync */}
          <div
            dir="ltr"
            className="relative w-full overflow-hidden rounded-md"
            style={{ aspectRatio: `${VIEWBOX_W} / ${VIEWBOX_H}` }}
          >
            <svg
              viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
              className="absolute inset-0 h-full w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label="Unified Redundancy Pumping Header Schematic with Inline Motors"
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
                    stroke="rgba(100,116,139,0.14)"
                    strokeWidth="0.7"
                  />
                </pattern>
                <linearGradient
                  id={pipeMetalId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="45%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient
                  id={tankShellId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="35%" stopColor="#94a3b8" />
                  <stop offset="75%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id={fluidId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>

              <rect
                width={VIEWBOX_W}
                height={VIEWBOX_H}
                rx="8"
                fill={`url(#${gridId})`}
              />

              {/* Suction tank TK-101 */}
              <g>
                <ellipse
                  cx="52"
                  cy="262"
                  rx="34"
                  ry="9"
                  fill="rgba(15,23,42,0.22)"
                />
                <rect
                  x="20"
                  y="124"
                  width="64"
                  height="134"
                  fill={`url(#${tankShellId})`}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <rect
                  x="24"
                  y="162"
                  width="56"
                  height="92"
                  fill={lineRunning ? `url(#${fluidId})` : '#64748b'}
                  opacity="0.68"
                />
                <ellipse
                  cx="52"
                  cy="124"
                  rx="32"
                  ry="10"
                  fill="#94a3b8"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <text
                  x="52"
                  y="206"
                  fill="#ffffff"
                  fontSize="12"
                  fontFamily="monospace"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  TK-101
                </text>
              </g>

              {/* Main suction feed from TK-101 to distribution manifold */}
              <rect
                x="84"
                y="187"
                width="52"
                height="16"
                fill={`url(#${pipeMetalId})`}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <line
                x1="86"
                y1={BRANCH_B_Y}
                x2="136"
                y2={BRANCH_B_Y}
                stroke={anyFlowActive ? '#0284c7' : '#dc2626'}
                strokeWidth="4"
              />
              {anyFlowActive && (
                <line
                  x1="86"
                  y1={BRANCH_B_Y}
                  x2="136"
                  y2={BRANCH_B_Y}
                  stroke="#e0f2fe"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="12"
                    to="0"
                    dur="0.65s"
                    repeatCount="indefinite"
                  />
                </line>
              )}

              {/* Suction vertical manifold legs */}
              <line
                x1="136"
                y1={BRANCH_A_Y}
                x2="136"
                y2={BRANCH_B_Y}
                stroke={
                  suctionUpperActive
                    ? '#0284c7'
                    : branchA.status === 'fail'
                      ? '#dc2626'
                      : '#94a3b8'
                }
                strokeWidth="7"
                strokeLinecap="round"
              />
              {suctionUpperActive && (
                <line
                  x1="136"
                  y1={BRANCH_B_Y}
                  x2="136"
                  y2={BRANCH_A_Y}
                  stroke="#bae6fd"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="16"
                    to="0"
                    dur="0.8s"
                    repeatCount="indefinite"
                  />
                </line>
              )}

              <line
                x1="136"
                y1={BRANCH_B_Y}
                x2="136"
                y2={BRANCH_C_Y}
                stroke={
                  suctionLowerActive
                    ? branchC.isTakeover
                      ? '#059669'
                      : '#0284c7'
                    : branchC.status === 'standby'
                      ? '#94a3b8'
                      : '#cbd5e1'
                }
                strokeWidth={branchC.status === 'empty' ? '2.5' : '7'}
                strokeDasharray={branchC.status === 'empty' ? '5 5' : undefined}
                strokeLinecap="round"
              />
              {suctionLowerActive && (
                <line
                  x1="136"
                  y1={BRANCH_B_Y}
                  x2="136"
                  y2={BRANCH_C_Y}
                  stroke="#d1fae5"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="16"
                    to="0"
                    dur="0.85s"
                    repeatCount="indefinite"
                  />
                </line>
              )}

              {/* Discharge vertical manifold legs */}
              <line
                x1="504"
                y1={BRANCH_A_Y}
                x2="504"
                y2={BRANCH_B_Y}
                stroke={
                  dischargeUpperActive
                    ? '#0284c7'
                    : branchA.status === 'fail'
                      ? '#dc2626'
                      : '#94a3b8'
                }
                strokeWidth="7"
                strokeLinecap="round"
              />
              {dischargeUpperActive && (
                <line
                  x1="504"
                  y1={BRANCH_A_Y}
                  x2="504"
                  y2={BRANCH_B_Y}
                  stroke="#bae6fd"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="16"
                    to="0"
                    dur="0.8s"
                    repeatCount="indefinite"
                  />
                </line>
              )}

              <line
                x1="504"
                y1={BRANCH_B_Y}
                x2="504"
                y2={BRANCH_C_Y}
                stroke={
                  dischargeLowerActive
                    ? branchC.isTakeover
                      ? '#059669'
                      : '#0284c7'
                    : branchC.status === 'standby'
                      ? '#94a3b8'
                      : '#cbd5e1'
                }
                strokeWidth={branchC.status === 'empty' ? '2.5' : '7'}
                strokeDasharray={branchC.status === 'empty' ? '5 5' : undefined}
                strokeLinecap="round"
              />
              {dischargeLowerActive && (
                <line
                  x1="504"
                  y1={BRANCH_C_Y}
                  x2="504"
                  y2={BRANCH_B_Y}
                  stroke="#d1fae5"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="16"
                    to="0"
                    dur="0.85s"
                    repeatCount="indefinite"
                  />
                </line>
              )}

              {/* Horizontal branch piping for A, B, and C */}
              {branches.map((b) => {
                const pipeColor = getPipeColor(b);
                const isRunning = b.status === 'run';
                const isEmpty = b.status === 'empty';
                const isFailed = b.status === 'fail';
                const isStandby = b.status === 'standby';
                const animDur = config === 'nPlusOne' ? '0.95s' : '0.68s';
                const pulseStroke = b.isTakeover ? '#d1fae5' : '#e0f2fe';

                return (
                  <g key={b.id}>
                    {isEmpty ? (
                      <>
                        {/* Dim dashed unpopulated line */}
                        <line
                          x1="136"
                          y1={b.centerY}
                          x2="504"
                          y2={b.centerY}
                          stroke="#94a3b8"
                          strokeWidth="2.5"
                          strokeDasharray="7 7"
                          opacity="0.65"
                        />
                        <rect
                          x={MOTOR_SLOT_X - 4}
                          y={b.centerY - 26}
                          width={MOTOR_SLOT_W + 8}
                          height="52"
                          rx="8"
                          fill="rgba(148,163,184,0.08)"
                          stroke="#94a3b8"
                          strokeWidth="1.5"
                          strokeDasharray="5 4"
                        />
                      </>
                    ) : (
                      <>
                        {/* Outer dark pipe casing for depth */}
                        <line
                          x1="136"
                          y1={b.centerY}
                          x2="286"
                          y2={b.centerY}
                          stroke="#0f172a"
                          strokeWidth="10"
                        />
                        <line
                          x1="392"
                          y1={b.centerY}
                          x2="504"
                          y2={b.centerY}
                          stroke="#0f172a"
                          strokeWidth="10"
                        />

                        {/* Colored fluid core */}
                        <line
                          x1="136"
                          y1={b.centerY}
                          x2="286"
                          y2={b.centerY}
                          stroke={pipeColor}
                          strokeWidth="6.5"
                          strokeDasharray={isFailed ? '8 6' : undefined}
                          opacity={isStandby ? 0.55 : 1}
                        />
                        <line
                          x1="392"
                          y1={b.centerY}
                          x2="504"
                          y2={b.centerY}
                          stroke={pipeColor}
                          strokeWidth="6.5"
                          strokeDasharray={isFailed ? '8 6' : undefined}
                          opacity={isStandby ? 0.55 : 1}
                        />

                        {/* Animated flow pulses when running */}
                        {isRunning && (
                          <>
                            <line
                              x1="140"
                              y1={b.centerY}
                              x2="284"
                              y2={b.centerY}
                              stroke={pulseStroke}
                              strokeWidth="3"
                              strokeDasharray="8 10"
                            >
                              <animate
                                attributeName="stroke-dashoffset"
                                from="18"
                                to="0"
                                dur={animDur}
                                repeatCount="indefinite"
                              />
                            </line>
                            <line
                              x1="394"
                              y1={b.centerY}
                              x2="500"
                              y2={b.centerY}
                              stroke={pulseStroke}
                              strokeWidth="3"
                              strokeDasharray="8 10"
                            >
                              <animate
                                attributeName="stroke-dashoffset"
                                from="18"
                                to="0"
                                dur={animDur}
                                repeatCount="indefinite"
                              />
                            </line>
                          </>
                        )}

                        {/* Mounting flanges flanking the pump unit */}
                        <rect
                          x="278"
                          y={b.centerY - 12}
                          width="7"
                          height="24"
                          rx="1.5"
                          fill={`url(#${pipeMetalId})`}
                          stroke="#0f172a"
                          strokeWidth="1.2"
                        />
                        <rect
                          x="395"
                          y={b.centerY - 12}
                          width="7"
                          height="24"
                          rx="1.5"
                          fill={`url(#${pipeMetalId})`}
                          stroke="#0f172a"
                          strokeWidth="1.2"
                        />

                        {/* Isolation check-valve symbol on suction side */}
                        <polygon
                          points={`208,${b.centerY - 8} 224,${b.centerY} 208,${b.centerY + 8}`}
                          fill={
                            isFailed
                              ? '#ef4444'
                              : isRunning
                                ? '#0ea5e9'
                                : '#cbd5e1'
                          }
                          stroke="#0f172a"
                          strokeWidth="1.3"
                        />

                        {/* Branch tag on suction side */}
                        <text
                          x="176"
                          y={b.centerY - 12}
                          fill={
                            isFailed
                              ? '#dc2626'
                              : isRunning
                                ? b.isTakeover
                                  ? '#047857'
                                  : '#0369a1'
                                : '#475569'
                          }
                          fontSize="11"
                          fontFamily="monospace"
                          fontWeight="800"
                          textAnchor="middle"
                        >
                          {b.tag}
                        </text>
                      </>
                    )}

                    {/* Manifold junction nodes */}
                    <circle
                      cx="136"
                      cy={b.centerY}
                      r={isEmpty ? 3.5 : 5}
                      fill={isEmpty ? '#cbd5e1' : '#334155'}
                      stroke="#0f172a"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="504"
                      cy={b.centerY}
                      r={isEmpty ? 3.5 : 5}
                      fill={isEmpty ? '#cbd5e1' : '#334155'}
                      stroke="#0f172a"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              })}

              {/* Main discharge header to process vessel */}
              <rect
                x="504"
                y="187"
                width="68"
                height="16"
                fill={`url(#${pipeMetalId})`}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <line
                x1="506"
                y1={BRANCH_B_Y}
                x2="570"
                y2={BRANCH_B_Y}
                stroke={dischargeMainColor}
                strokeWidth="4.2"
              />
              {lineRunning && (
                <line
                  x1="506"
                  y1={BRANCH_B_Y}
                  x2="570"
                  y2={BRANCH_B_Y}
                  stroke="#ecfdf5"
                  strokeWidth="2.6"
                  strokeDasharray="6 6"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="12"
                    to="0"
                    dur="0.6s"
                    repeatCount="indefinite"
                  />
                </line>
              )}

              {/* Process vessel */}
              <g>
                <ellipse
                  cx="614"
                  cy="262"
                  rx="32"
                  ry="8"
                  fill="rgba(15,23,42,0.22)"
                />
                <rect
                  x="572"
                  y="132"
                  width="84"
                  height="126"
                  rx="10"
                  fill={lineRunning ? '#064e3b' : '#7f1d1d'}
                  stroke={lineRunning ? '#10b981' : '#ef4444'}
                  strokeWidth="2.6"
                />
                <text
                  x="614"
                  y="186"
                  fill="#ecfdf5"
                  fontSize="12"
                  fontFamily="monospace"
                  fontWeight="800"
                  textAnchor="middle"
                >
                  {lineRunning ? 'LINE OK' : 'HALTED'}
                </text>
                <text
                  x="614"
                  y="214"
                  fill="#ffffff"
                  fontSize="18"
                  fontFamily="monospace"
                  fontWeight="800"
                  textAnchor="middle"
                >
                  {flowRatePct}%
                </text>
              </g>
            </svg>

            {/* Inline 3D Ribbed Motor Units mounted directly on the 3 pipe branches */}
            {branches.map((b) => {
              const leftPct = (MOTOR_SLOT_X / VIEWBOX_W) * 100;
              const widthPct = (MOTOR_SLOT_W / VIEWBOX_W) * 100;
              const topPct = ((b.centerY - SHAFT_OFFSET_Y) / VIEWBOX_H) * 100;

              if (b.status === 'empty') {
                return (
                  <div
                    key={b.id}
                    className="pointer-events-none absolute flex items-center justify-center"
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      top: `${((b.centerY - 22) / VIEWBOX_H) * 100}%`,
                      height: `${(44 / VIEWBOX_H) * 100}%`,
                    }}
                  >
                    <span
                      dir={isAr ? 'rtl' : 'ltr'}
                      className="rounded border border-slate-300/90 bg-[#F7F5F0]/95 px-1.5 py-0.5 text-center text-[8px] font-bold text-slate-500 shadow-sm sm:text-[9.5px] dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-400"
                    >
                      {getBadgeText(b)}
                    </span>
                  </div>
                );
              }

              const isStandby = b.status === 'standby';

              return (
                <div
                  key={b.id}
                  className="pointer-events-none absolute flex flex-col items-center"
                  style={{
                    left: `${leftPct}%`,
                    width: `${widthPct}%`,
                    top: `${topPct}%`,
                  }}
                >
                  <div
                    className={`w-full transition-all duration-300 ${
                      isStandby
                        ? 'opacity-75 grayscale-[60%] [&_*]:![animation-play-state:paused]'
                        : b.isTakeover
                          ? 'drop-shadow-[0_0_8px_rgba(16,185,129,0.55)]'
                          : b.status === 'fail'
                            ? 'drop-shadow-[0_0_8px_rgba(239,68,68,0.55)]'
                            : 'drop-shadow-[0_0_6px_rgba(14,165,233,0.45)]'
                    }`}
                  >
                    <RibbedMotorUnitSvg
                      failed={b.status === 'fail'}
                      label={`Pump ${b.tag}`}
                      className="h-auto w-full"
                    />
                  </div>
                  <span
                    dir={isAr ? 'rtl' : 'ltr'}
                    className={`-mt-2 whitespace-nowrap rounded border px-1.5 py-0.5 text-[7.5px] font-extrabold leading-none shadow-sm sm:text-[9px] ${getBadgeClasses(
                      b
                    )}`}
                  >
                    {getBadgeText(b)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact matte telemetry readout screen */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-700 bg-[#111317] p-4 text-slate-100 lg:col-span-4">
          <div className="space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {isAr ? 'شاشة الحسابات الحية' : 'RELIABILITY READOUT'}
            </div>

            <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-900/90 px-3 py-2.5">
              <span className="text-xs text-slate-400">
                {isAr ? 'تصنيف الحرجية' : 'Criticality Tier'}
              </span>
              <span
                className={`rounded px-2.5 py-0.5 font-mono text-sm font-extrabold ${
                  config === 'solo'
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                TIER {tier}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-900/90 px-3 py-2.5">
              <span className="text-xs text-slate-400">
                {isAr ? 'إتاحة المنظومة' : 'Availability'}
              </span>
              <span
                dir="ltr"
                className={`font-mono text-base font-extrabold ${
                  config === 'solo' ? 'text-rose-400' : 'text-emerald-400'
                }`}
              >
                {availabilityPctText}%
              </span>
            </div>

            <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-900/90 px-3 py-2.5">
              <span className="text-xs text-slate-400">
                {isAr ? 'التوقف السنوي المتوقع' : 'Downtime / yr'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-sm font-bold text-white"
              >
                {expectedDowntimeHrs.toFixed(1)} h
              </span>
            </div>

            <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-900/90 px-3 py-2.5">
              <span className="text-xs text-slate-400">
                {isAr ? 'الخسارة المتوقعة سنوياً' : 'Expected Loss / yr'}
              </span>
              <span
                dir="ltr"
                className={`font-mono text-sm font-bold ${
                  config === 'solo' ? 'text-rose-400' : 'text-emerald-400'
                }`}
              >
                ${Math.round(expectedAnnualLossUsd).toLocaleString('en-US')}
              </span>
            </div>
          </div>

          <div
            className="rounded-md border border-slate-800 bg-slate-900/90 p-3 font-mono text-[11px] leading-relaxed text-sky-300"
            dir="ltr"
          >
            {config === 'solo'
              ? 'A_sys = A = 0.95 (q = 0.05)'
              : config === 'onePlusOne'
                ? 'A_sys = 1 − (1 − 0.95)² = 0.9975'
                : 'A_sys = 1 − (3q² − 2q³) = 0.99275'}
          </div>
        </div>
      </div>

      {/* Live physical status line */}
      <div
        className={`border-t px-5 py-3 text-xs font-semibold leading-relaxed ${
          !lineRunning
            ? 'border-rose-300 bg-rose-100/80 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : pumpAFailed
              ? 'border-amber-300 bg-amber-100/70 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
              : 'border-slate-300 bg-[#E6E2D8] text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'
        }`}
      >
        {statusLine}
      </div>
    </figure>
  );
}
