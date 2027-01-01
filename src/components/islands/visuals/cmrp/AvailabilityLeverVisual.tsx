import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface AvailabilityLeverVisualProps {
  lang?: 'ar' | 'en';
}

type ScenarioKey = 'baseline' | 'mtbf_up' | 'mttr_down' | 'dual';

interface ScenarioSpec {
  key: ScenarioKey;
  labelAr: string;
  labelEn: string;
  mtbf: number;
  mttr: number;
  aldt: number;
  costTagAr: string;
  costTagEn: string;
  descAr: string;
  descEn: string;
  accent: string;
  accentDark: string;
}

const SCENARIOS: Record<ScenarioKey, ScenarioSpec> = {
  baseline: {
    key: 'baseline',
    labelAr: 'الوضع الحالي (Baseline)',
    labelEn: 'Baseline Plant',
    mtbf: 500,
    mttr: 25,
    aldt: 15,
    costTagAr: 'وضع مرجعي',
    costTagEn: 'Reference',
    descAr:
      'ضاغط هواء صناعي بمتوسط 500 ساعة بين الأعطال، و25 ساعة إصلاح فعلي، و15 ساعة إضافية انتظار قطع وتصاريح عمل.',
    descEn:
      'Industrial air compressor running 500h between failures, 25h active repair, plus 15h waiting for parts and permits.',
    accent: '#d97706',
    accentDark: '#78350f',
  },
  mtbf_up: {
    key: 'mtbf_up',
    labelAr: 'خيار A: رفع MTBF +50%',
    labelEn: 'Option A: +50% MTBF',
    mtbf: 750,
    mttr: 25,
    aldt: 15,
    costTagAr: 'تعديل هندسي مكلف',
    costTagEn: 'High CapEx Redesign',
    descAr:
      'رفعنا الموثوقية 50% (إلى 750 ساعة) بتحديث المحامل والمبردات، لكن زمن الإصلاح والانتظار بقي كما هو. الإتاحة الذاتية صعدت إلى 96.77%.',
    descEn:
      'We boosted reliability 50% (to 750h) via upgraded bearings and cooling, but repair & wait times stayed flat. Ai rose to 96.77%.',
    accent: '#0284c7',
    accentDark: '#0c4a6e',
  },
  mttr_down: {
    key: 'mttr_down',
    labelAr: 'خيار B: خفض MTTR -50%',
    labelEn: 'Option B: -50% MTTR',
    mtbf: 500,
    mttr: 12.5,
    aldt: 4,
    costTagAr: 'تخطيط وحزم عمل (أسرع)',
    costTagEn: 'Kitting & SOPs (Fast Win)',
    descAr:
      'خفضنا زمن الإصلاح للنصف (12.5 ساعة) بتجهيز حزم العمل (Kitting) وقطع الغيار والإجراءات القياسية. لاحظ كيف قفزت الإتاحة إلى 97.56% — أعلى من خيار A وبربع التكلفة!',
    descEn:
      'Cutting active repair in half (12.5h) via pre-kitted spares and SOPs lifted Ai to 97.56% — beating Option A faster and at lower cost!',
    accent: '#0d9488',
    accentDark: '#134e4a',
  },
  dual: {
    key: 'dual',
    labelAr: 'خيار C: الشقين معاً',
    labelEn: 'Option C: Both Levers',
    mtbf: 750,
    mttr: 12.5,
    aldt: 4,
    costTagAr: 'مستوى عالمي > 98%',
    costTagEn: 'World-Class > 98%',
    descAr:
      'دمج الموثوقية (MTBF = 750h) مع قابلية الصيانة والتجهيز المسبق (MTTR = 12.5h) يقفز بالإتاحة الذاتية إلى 98.36% — اختراق عتبة المستوى العالمي!',
    descEn:
      'Combining reliability growth (MTBF = 750h) with kitted rapid repair (MTTR = 12.5h) pushes Ai to 98.36% — crossing the World-Class 98% mark!',
    accent: '#16a34a',
    accentDark: '#14532d',
  },
};

export default function AvailabilityLeverVisual({
  lang = 'ar',
}: AvailabilityLeverVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [selected, setSelected] = useState<ScenarioKey>('mttr_down');
  const isAr = lang === 'ar';

  const s = SCENARIOS[selected];
  const ai = (s.mtbf / (s.mtbf + s.mttr)) * 100;
  const mdt = s.mttr + s.aldt;
  const ao = (s.mtbf / (s.mtbf + mdt)) * 100;
  const gap = ai - ao;
  const isWorldClass = ai >= 98;

  const scalePct = (val: number) => Math.max(0, Math.min(100, (val - 90) * 10));
  const aiWidth = (scalePct(ai) / 100) * 400;
  const aoWidth = (scalePct(ao) / 100) * 400;
  const worldClassX = 95 + (scalePct(98) / 100) * 400;
  const needleAngle = -110 + (scalePct(ai) / 100) * 220;

  const tankGradId = `${uid}-tank`;
  const steelGradId = `${uid}-steel`;
  const bezelGradId = `${uid}-bezel`;
  const dialGradId = `${uid}-dial`;
  const brassGradId = `${uid}-brass`;
  const aiBarGradId = `${uid}-ai-bar`;
  const aoBarGradId = `${uid}-ao-bar`;
  const trackGradId = `${uid}-track`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 2.4C // ميزان الإتاحة: رفع MTBF مقابل خفض MTTR والفرق بين Ai و Ao'
              : 'FIG 2.4C // Availability Levers: Raising MTBF vs Cutting MTTR & Ai vs Ao'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'أيهما يرفع الإتاحة أسرع على ضاغط هواء (MTBF = 500h, MTTR = 25h)؟ قارن بالأرقام!'
              : 'Which lever raises availability faster on a compressor (MTBF = 500h, MTTR = 25h)? Compare!'}
          </div>
        </div>
        <span
          className={`rounded border px-2.5 py-1 font-mono text-[11px] font-bold ${
            isWorldClass
              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300'
          }`}
        >
          {isWorldClass
            ? 'WORLD-CLASS ≥ 98%'
            : `BELOW 98% (${(98 - ai).toFixed(2)}% GAP)`}
        </span>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="grid grid-cols-2 border-b border-slate-300 sm:grid-cols-4 dark:border-slate-700">
        {(['baseline', 'mtbf_up', 'mttr_down', 'dual'] as const).map((key) => {
          const item = SCENARIOS[key];
          const isActive = selected === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`cursor-pointer border-b-2 px-2.5 py-2.5 text-center text-xs font-bold transition ${
                isActive
                  ? 'bg-white text-slate-900 shadow-inner dark:bg-slate-800 dark:text-white'
                  : 'border-transparent bg-[#E9E5DC]/70 text-slate-600 hover:bg-white/60 dark:bg-slate-900/60 dark:text-slate-400'
              }`}
              style={isActive ? { borderBottomColor: item.accent } : undefined}
            >
              <span className="block">
                {isAr ? item.labelAr : item.labelEn}
              </span>
              <span
                className="mt-0.5 block text-[10px] font-semibold"
                style={{ color: item.accent }}
              >
                {isAr ? item.costTagAr : item.costTagEn}
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-5">
        <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
          {/* 3D Industrial Air Compressor (reusing RibbedMotorUnitSvg) & Steel-Bezel Availability Gauge */}
          <div className="flex flex-col items-center justify-between gap-3 rounded-lg border border-[#2a3342] bg-[#131922] p-4 text-slate-100 shadow-inner">
            <div
              className="flex w-full items-center justify-between font-mono text-[10px] font-bold text-slate-300"
              dir="ltr"
            >
              <span>AIR COMP C-301</span>
              <span style={{ color: s.accent }}>
                {isWorldClass ? 'OPTIMAL' : 'ACTIVE'}
              </span>
            </div>

            <div className="flex w-full flex-col items-center">
              {/* Reusable 3D ribbed electric motor drive seated on receiver tank saddle */}
              <div className="relative z-10 -mb-6 flex w-full items-end justify-center">
                <RibbedMotorUnitSvg
                  failed={false}
                  label="Compressor Drive Motor C-301"
                  className="h-auto w-[148px]"
                />
              </div>

              <svg
                viewBox="0 0 220 82"
                className="h-auto w-full max-w-[210px]"
                style={{ direction: 'ltr' }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id={tankGradId}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={s.accent} />
                    <stop offset="52%" stopColor={s.accentDark} />
                    <stop offset="100%" stopColor="#090d14" />
                  </linearGradient>
                  <linearGradient
                    id={steelGradId}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#e2e8f0" />
                    <stop offset="45%" stopColor="#64748b" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                </defs>

                <ellipse
                  cx="110"
                  cy="74"
                  rx="90"
                  ry="7"
                  fill="rgba(0,0,0,0.45)"
                />
                {/* Skid legs */}
                <rect
                  x="44"
                  y="54"
                  width="16"
                  height="18"
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                <rect
                  x="160"
                  y="54"
                  width="16"
                  height="18"
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                {/* Steel mounting saddle deck supporting the ribbed motor feet */}
                <rect
                  x="56"
                  y="10"
                  width="108"
                  height="7"
                  rx="1.5"
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                {/* Horizontal receiver tank */}
                <rect
                  x="26"
                  y="16"
                  width="168"
                  height="44"
                  rx="22"
                  fill={`url(#${tankGradId})`}
                  stroke="#0f172a"
                  strokeWidth="2.2"
                />
                {/* Specular highlight band */}
                <line
                  x1="48"
                  y1="23"
                  x2="172"
                  y2="23"
                  stroke="rgba(255,255,255,0.38)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                {/* Bolted end weld seam rings */}
                <line
                  x1="56"
                  y1="17"
                  x2="56"
                  y2="59"
                  stroke="#0f172a"
                  strokeOpacity="0.35"
                  strokeWidth="1.6"
                />
                <line
                  x1="164"
                  y1="17"
                  x2="164"
                  y2="59"
                  stroke="#0f172a"
                  strokeOpacity="0.35"
                  strokeWidth="1.6"
                />
                {/* Discharge flange elbow & status beacon */}
                <path
                  d="M 182 10 L 182 20"
                  stroke={`url(#${steelGradId})`}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle
                  cx="182"
                  cy="10"
                  r="6"
                  fill={s.accent}
                  opacity="0.35"
                  className={
                    isWorldClass ? 'gf-beacon-ping' : 'gf-beacon-ping-alert'
                  }
                />
                <circle
                  cx="182"
                  cy="10"
                  r="3.2"
                  fill={s.accent}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
                <text
                  x="110"
                  y="42"
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  RECEIVER 8 bar
                </text>
              </svg>
            </div>

            {/* 3D Brushed-Steel Bezel Availability Dial Gauge */}
            <div className="flex w-full items-center justify-between border-t border-slate-800 pt-3">
              <div>
                <div className="text-[11px] text-slate-300">
                  {isAr ? 'الإتاحة الذاتية (Ai)' : 'Inherent (Ai)'}
                </div>
                <div
                  dir="ltr"
                  className="font-mono text-2xl font-black"
                  style={{ color: s.accent }}
                >
                  {ai.toFixed(2)}%
                </div>
              </div>
              <svg
                width="108"
                height="88"
                viewBox="0 0 210 172"
                style={{ direction: 'ltr' }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id={bezelGradId}
                    x1="12%"
                    y1="8%"
                    x2="88%"
                    y2="92%"
                  >
                    <stop offset="0%" stopColor="#e2e8f0" />
                    <stop offset="40%" stopColor="#64748b" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                  <radialGradient id={dialGradId} cx="45%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#1e232d" />
                    <stop offset="100%" stopColor="#090b0f" />
                  </radialGradient>
                  <radialGradient id={brassGradId} cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#fef08a" />
                    <stop offset="55%" stopColor="#eab308" />
                    <stop offset="100%" stopColor="#854d0e" />
                  </radialGradient>
                </defs>
                <circle cx="105" cy="96" r="74" fill={`url(#${bezelGradId})`} />
                <circle cx="105" cy="96" r="64" fill={`url(#${dialGradId})`} />
                <path
                  d="M 55 124 A 56 56 0 0 1 68 54"
                  fill="none"
                  stroke="#b45309"
                  strokeWidth="9"
                />
                <path
                  d="M 68 54 A 56 56 0 0 1 132 47"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="9"
                />
                <path
                  d="M 132 47 A 56 56 0 0 1 155 124"
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="9"
                />
                <g
                  className="motion-reduce:transition-none"
                  style={{
                    transformOrigin: '105px 96px',
                    transformBox: 'view-box',
                    transform: `rotate(${needleAngle}deg)`,
                    transition:
                      'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <polygon points="102,104 108,104 105,38" fill="#f8fafc" />
                </g>
                <circle cx="105" cy="96" r="10" fill={`url(#${brassGradId})`} />
              </svg>
            </div>
          </div>

          {/* Dark SCADA Comparison Bars (Ai vs Ao on 90%–100% scale) */}
          <div className="flex flex-col justify-between rounded-lg border border-[#2a3342] bg-[#0c1118] p-4 shadow-inner">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-bold text-slate-400">
              <span>ZOOMED SCALE // 90% TO 100%</span>
              <span className="text-amber-400">
                ALDT GAP = {gap.toFixed(2)}%
              </span>
            </div>

            <svg
              viewBox="0 0 568 168"
              className="w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'مقارنة الإتاحة الذاتية والتشغيلية'
                  : 'Inherent vs Operational Availability Comparison'
              }
            >
              <defs>
                <linearGradient
                  id={trackGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient
                  id={aiBarGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
                  <stop offset="22%" stopColor={s.accent} />
                  <stop offset="100%" stopColor={s.accentDark} />
                </linearGradient>
                <linearGradient
                  id={aoBarGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="45%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
              </defs>

              {/* Scale Grid 90% to 100% */}
              {[90, 92, 94, 96, 98, 100].map((pct) => {
                const x = 95 + ((pct - 90) / 10) * 400;
                return (
                  <g key={pct}>
                    <line
                      x1={x}
                      y1={24}
                      x2={x}
                      y2={132}
                      stroke={pct === 98 ? '#22c55e' : '#475569'}
                      strokeOpacity={pct === 98 ? '0.9' : '0.32'}
                      strokeWidth={pct === 98 ? '2' : '1'}
                      strokeDasharray={pct === 98 ? '5 3' : '2 3'}
                    />
                    <text
                      x={x}
                      y={148}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight={pct === 98 ? 'bold' : 'normal'}
                      fill={pct === 98 ? '#4ade80' : '#94a3b8'}
                      fontFamily="monospace"
                    >
                      {pct}%
                    </text>
                  </g>
                );
              })}

              <text
                x={worldClassX}
                y={15}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="bold"
                fill="#4ade80"
                fontFamily="monospace"
              >
                WORLD-CLASS (98%)
              </text>

              {/* Row 1: Ai */}
              <text
                x={86}
                y={52}
                textAnchor="end"
                fontSize="11"
                fontWeight="bold"
                fill="#e2e8f0"
                fontFamily="monospace"
              >
                Ai (Inherent)
              </text>
              <rect
                x={95}
                y={34}
                width={400}
                height={28}
                rx={6}
                fill={`url(#${trackGradId})`}
                stroke="#334155"
                strokeWidth="1"
              />
              <rect
                x={95}
                y={35}
                width={aiWidth}
                height={26}
                rx={5}
                fill={`url(#${aiBarGradId})`}
                className="motion-reduce:transition-none"
                style={{
                  transition: 'width 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              {/* Gloss strip */}
              <rect
                x={97}
                y={37}
                width={Math.max(0, aiWidth - 4)}
                height={6}
                rx={3}
                fill="#ffffff"
                opacity="0.22"
                className="motion-reduce:transition-none"
                style={{
                  transition: 'width 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <text
                x={504}
                y={52}
                fontSize="12.5"
                fontWeight="bold"
                fill={s.accent}
                fontFamily="monospace"
              >
                {ai.toFixed(2)}%
              </text>

              {/* Visual ALDT Gap indicator between Ao and Ai */}
              {aiWidth > aoWidth + 4 && (
                <g>
                  <rect
                    x={95 + aoWidth}
                    y={66}
                    width={aiWidth - aoWidth}
                    height={16}
                    fill="#f59e0b"
                    fillOpacity="0.18"
                    stroke="#f59e0b"
                    strokeWidth="0.8"
                    strokeDasharray="3 2"
                  />
                  <line
                    x1={95 + aoWidth}
                    y1={74}
                    x2={95 + aiWidth}
                    y2={74}
                    stroke="#fbbf24"
                    strokeWidth="1.2"
                  />
                </g>
              )}

              {/* Row 2: Ao */}
              <text
                x={86}
                y={104}
                textAnchor="end"
                fontSize="11"
                fontWeight="bold"
                fill="#cbd5e1"
                fontFamily="monospace"
              >
                Ao (Operat.)
              </text>
              <rect
                x={95}
                y={86}
                width={400}
                height={28}
                rx={6}
                fill={`url(#${trackGradId})`}
                stroke="#334155"
                strokeWidth="1"
              />
              <rect
                x={95}
                y={87}
                width={aoWidth}
                height={26}
                rx={5}
                fill={`url(#${aoBarGradId})`}
                className="motion-reduce:transition-none"
                style={{
                  transition: 'width 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <rect
                x={97}
                y={89}
                width={Math.max(0, aoWidth - 4)}
                height={6}
                rx={3}
                fill="#ffffff"
                opacity="0.18"
                className="motion-reduce:transition-none"
                style={{
                  transition: 'width 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <text
                x={504}
                y={104}
                fontSize="12.5"
                fontWeight="bold"
                fill="#cbd5e1"
                fontFamily="monospace"
              >
                {ao.toFixed(2)}%
              </text>
            </svg>
          </div>
        </div>

        {/* Formula Readout Cards */}
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <div className="rounded-md border border-slate-300 bg-gradient-to-b from-white to-[#f6f4ef] p-3 shadow-xs dark:border-slate-700 dark:from-slate-800 dark:to-slate-800/70">
            <div className="font-mono text-[10px] font-bold text-slate-500">
              MTBF
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-lg font-black text-sky-700 dark:text-sky-400"
            >
              {s.mtbf} h
            </div>
          </div>

          <div className="rounded-md border border-slate-300 bg-gradient-to-b from-white to-[#f6f4ef] p-3 shadow-xs dark:border-slate-700 dark:from-slate-800 dark:to-slate-800/70">
            <div className="font-mono text-[10px] font-bold text-slate-500">
              MTTR ({isAr ? 'إصلاح فعلي' : 'Active Repair'})
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-lg font-black text-teal-700 dark:text-teal-400"
            >
              {s.mttr} h
            </div>
          </div>

          <div className="rounded-md border border-slate-300 bg-gradient-to-b from-white to-[#f6f4ef] p-3 shadow-xs dark:border-slate-700 dark:from-slate-800 dark:to-slate-800/70">
            <div className="font-mono text-[10px] font-bold text-slate-500">
              ALDT ({isAr ? 'انتظار قطع/تصاريح' : 'Logistics Delay'})
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-lg font-black text-amber-700 dark:text-amber-400"
            >
              +{s.aldt} h
            </div>
          </div>

          <div
            className="rounded-md border p-3 shadow-xs"
            style={{
              borderColor: s.accent,
              backgroundColor: 'rgba(20, 130, 219, 0.06)',
            }}
          >
            <div className="font-mono text-[10px] font-bold text-slate-500">
              Ai / Ao
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-base font-black"
              style={{ color: s.accent }}
            >
              {ai.toFixed(2)}% / {ao.toFixed(2)}%
            </div>
          </div>
        </div>

        {/* Explanation */}
        <div
          className="mt-3 rounded border-s-4 bg-white p-3.5 text-xs leading-relaxed text-slate-800 shadow-xs dark:bg-slate-800/80 dark:text-slate-200"
          style={{ borderColor: s.accent }}
        >
          {isAr ? s.descAr : s.descEn}
        </div>
      </div>
    </figure>
  );
}
