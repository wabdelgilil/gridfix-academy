import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface PfCostEscalationVisualProps {
  lang?: 'ar' | 'en';
}

interface CostStage {
  id: 'ultrasound' | 'vibration' | 'thermography' | 'audible' | 'pointf';
  labelAr: string;
  labelEn: string;
  mult: number;
  multLabel: string;
  leadAr: string;
  leadEn: string;
  shipAr: string;
  shipEn: string;
  downtimeAr: string;
  downtimeEn: string;
  color: string;
  noteAr: string;
  noteEn: string;
  failed: boolean;
  hot: boolean;
  vibrate: boolean;
}

const STAGES: CostStage[] = [
  {
    id: 'ultrasound',
    labelAr: 'موجات فوق صوتية',
    labelEn: 'Ultrasound',
    mult: 1,
    multLabel: '1×',
    leadAr: '4–6 أسابيع',
    leadEn: '4–6 weeks',
    shipAr: 'شراء قياسي من المخزن',
    shipEn: 'Standard stock issue',
    downtimeAr: '0 ساعة (مجدول)',
    downtimeEn: '0 hrs (scheduled)',
    color: '#0284c7',
    noteAr:
      'رصد مبكر عند النقطة P: إعادة تزييت أو استبدال محمل في وردية مخططة بأدنى تكلفة.',
    noteEn:
      'Earliest Point P catch: precision lubrication or calm swap during a planned shift.',
    failed: false,
    hot: false,
    vibrate: false,
  },
  {
    id: 'vibration',
    labelAr: 'تحليل اهتزازات',
    labelEn: 'Vibration',
    mult: 2.5,
    multLabel: '2–3×',
    leadAr: '2–4 أسابيع',
    leadEn: '2–4 weeks',
    shipAr: 'شراء مخطط بسعر تعاقدي',
    shipEn: 'Planned PO at contract price',
    downtimeAr: '2 ساعة (مخطط)',
    downtimeEn: '2 hrs (planned)',
    color: '#16a34a',
    noteAr:
      'نافذة التخطيط المثالية في المصانع: تجميع قطع الغيار وتنسيق الإيقاف مع الإنتاج بهدوء.',
    noteEn:
      'Ideal planning window: stage spares and execute calmly during a coordinated outage.',
    failed: false,
    hot: false,
    vibrate: false,
  },
  {
    id: 'thermography',
    labelAr: 'تصوير حراري',
    labelEn: 'Thermography',
    mult: 10,
    multLabel: '10×',
    leadAr: '3–7 أيام',
    leadEn: '3–7 days',
    shipAr: 'شحن سريع + وقت إضافي',
    shipEn: 'Expedited freight + OT',
    downtimeAr: '6–12 ساعة',
    downtimeEn: '6–12 hrs',
    color: '#d97706',
    noteAr:
      'ارتفاع واضح في الحرارة يشير لاحتكاك متقدم؛ ترتفع التكلفة بسبب استعجال القطع والعمل الإضافي.',
    noteEn:
      'Elevated friction heat forces expedited logistics, weekend overtime, and minor shaft risk.',
    failed: false,
    hot: true,
    vibrate: true,
  },
  {
    id: 'audible',
    labelAr: 'ضجيج مسموع',
    labelEn: 'Audible Noise',
    mult: 25,
    multLabel: '25×',
    leadAr: '12–48 ساعة',
    leadEn: '12–48 hrs',
    shipAr: 'شحن طارئ ومقاول خارجي',
    shipEn: 'Emergency courier + contractor',
    downtimeAr: '24 ساعة غير مخطط',
    downtimeEn: '24 hrs unplanned',
    color: '#ea580c',
    noteAr:
      'الحواس البشرية متأخرة جداً: يتسع التلف لبيت المحمل والعمود وتضيع نافذة التخطيط.',
    noteEn:
      'Human senses arrive far too late: secondary housing/shaft wear multiplies repair expense.',
    failed: false,
    hot: true,
    vibrate: true,
  },
  {
    id: 'pointf',
    labelAr: 'النقطة F (انهيار)',
    labelEn: 'Point F (Seizure)',
    mult: 60,
    multLabel: '40–100×',
    leadAr: '0 ساعة (طارئ)',
    leadEn: '0 hrs (emergency)',
    shipAr: 'شحن جوي طارئ + غرامات',
    shipEn: 'Air-freight + downtime penalties',
    downtimeAr: '48+ ساعة توقف خط',
    downtimeEn: '48+ hrs line halt',
    color: '#dc2626',
    noteAr:
      'توقف مفاجئ مع تلف ثانوي للمحرك أو القارنة وخسائر إنتاجية تفوق ثمن المحمل بعشرات الأضعاف.',
    noteEn:
      'Catastrophic seizure damages coupling/motor and triggers production penalties 40–100× baseline.',
    failed: true,
    hot: true,
    vibrate: false,
  },
];

export default function PfCostEscalationVisual({
  lang = 'ar',
}: PfCostEscalationVisualProps) {
  const [selected, setSelected] = useState<CostStage['id']>('ultrasound');
  const isAr = lang === 'ar';
  const active = STAGES.find((s) => s.id === selected) ?? STAGES[0];

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const skidId = `${uid}-skid`;
  const pedestalId = `${uid}-pedestal`;
  const shaftId = `${uid}-shaft`;
  const glowId = `${uid}-glow`;
  const brassId = `${uid}-brass`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: مقارنة التكلفة النسبية ومهلة التخطيط وحالة المحرك الصناعي من الكشف المبكر (1×) حتى الانهيار عند النقطة F.'
          : 'Learning objective: Compare relative repair cost, lead time, and motor-skid health from early detection (1×) to Point F seizure.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Stage selector pills */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {STAGES.map((st) => {
            const isSel = st.id === selected;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setSelected(st.id)}
                className={`cursor-pointer rounded-md border px-2 py-2 text-center text-xs font-bold transition motion-reduce:transition-none ${
                  isSel
                    ? 'border-transparent text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
                style={isSel ? { backgroundColor: st.color } : undefined}
              >
                <div>{isAr ? st.labelAr : st.labelEn}</div>
                <div
                  dir="ltr"
                  className="mt-0.5 font-mono text-[10px] opacity-90"
                >
                  {st.multLabel}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* 3D Motor + Coupled Bearing Pedestal Skid SVG */}
          <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-6">
            <svg
              viewBox="0 0 380 225"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'حالة المحرك الكهربائي والقارنة وكرسي المحمل عند مرحلة الكشف المختارة'
                  : 'Electric motor, flexible coupling, and bearing pedestal condition at the selected detection stage'
              }
            >
              <defs>
                <pattern
                  id={gridId}
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke="rgba(100,116,139,0.14)"
                    strokeWidth="0.7"
                  />
                </pattern>
                <linearGradient id={skidId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="22%" stopColor="#64748b" />
                  <stop offset="85%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient
                  id={pedestalId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="48%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id={shaftId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="35%" stopColor="#cbd5e1" />
                  <stop offset="70%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id={brassId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fde68a" />
                  <stop offset="50%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#78350f" />
                </linearGradient>
                <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor={active.color}
                    stopOpacity="0.58"
                  />
                  <stop
                    offset="55%"
                    stopColor={active.color}
                    stopOpacity="0.22"
                  />
                  <stop
                    offset="100%"
                    stopColor={active.color}
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>

              <rect width="380" height="225" fill={`url(#${gridId})`} rx="6" />

              {/* Thermal glow across bearing pedestal & coupling at late stages */}
              {active.hot && (
                <ellipse
                  cx="266"
                  cy="132"
                  rx={active.failed ? 88 : 74}
                  ry={active.failed ? 56 : 46}
                  fill={`url(#${glowId})`}
                  className="gf-pulse-heat"
                />
              )}

              {/* Ground shadow & machined steel skid baseplate */}
              <ellipse
                cx="190"
                cy="202"
                rx="168"
                ry="8"
                fill="rgba(15,23,42,0.22)"
              />
              {/* Bottom I-beam skid flange */}
              <rect
                x="24"
                y="194"
                width="332"
                height="5"
                rx="1"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              {/* Main top steel skid deck seated at y=180 */}
              <rect
                x="24"
                y="180"
                width="332"
                height="15"
                rx="2"
                fill={`url(#${skidId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {/* Specular top edge bevel on skid */}
              <line
                x1="28"
                y1="182"
                x2="352"
                y2="182"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="1"
              />
              {/* Anchor bolts with washers */}
              {[42, 130, 224, 330].map((bx) => (
                <g key={bx}>
                  <rect
                    x={bx - 2}
                    y="177.5"
                    width="12"
                    height="2.5"
                    rx="0.6"
                    fill="#94a3b8"
                    stroke="#0f172a"
                    strokeWidth="0.7"
                  />
                  <rect
                    x={bx}
                    y="185"
                    width="8"
                    height="5"
                    rx="0.8"
                    fill="#cbd5e1"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                </g>
              ))}

              {/* Reused approved 3D RibbedMotorUnitSvg: 39 + 168 * (252 / 300) = 180.12 (flush on y=180 deck) */}
              <g className={active.vibrate ? 'gf-wobble' : undefined}>
                <svg
                  x="32"
                  y="39"
                  width="228"
                  height="168"
                  viewBox="0 0 380 300"
                  overflow="visible"
                >
                  <RibbedMotorUnitSvg
                    failed={active.failed}
                    label="Motor M-102"
                    className="h-full w-full"
                  />
                </svg>
              </g>

              {/* Coupled flexible jaw coupling + 3D driven bearing pedestal on right */}
              <g className={active.vibrate ? 'gf-wobble' : undefined}>
                {/* Precision alignment shims under pedestal feet */}
                <rect
                  x="266"
                  y="177"
                  width="64"
                  height="3"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="0.8"
                />

                {/* Cast-iron pedestal base ears flush on shims */}
                <rect
                  x="264"
                  y="167"
                  width="68"
                  height="10"
                  rx="1.5"
                  fill={`url(#${pedestalId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                {/* Pedestal hold-down hex bolts */}
                {[274, 322].map((hx) => (
                  <g key={hx}>
                    <rect
                      x={hx - 4}
                      y="162"
                      width="8"
                      height="5"
                      rx="0.8"
                      fill="#e2e8f0"
                      stroke="#0f172a"
                      strokeWidth="0.9"
                    />
                  </g>
                ))}

                {/* Pedestal A-frame housing rising to shaft centerline y=132.5 */}
                <path
                  d="M 274 167 L 281 124 L 315 124 L 322 167 Z"
                  fill={`url(#${pedestalId})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {/* Horizontal stiffening rib */}
                <line
                  x1="280"
                  y1="149"
                  x2="316"
                  y2="149"
                  stroke="#1e293b"
                  strokeWidth="1.2"
                />

                {/* Driven horizontal steel shaft passing through coupling & pedestal */}
                <rect
                  x="256"
                  y="125"
                  width="86"
                  height="15"
                  rx="2"
                  fill={`url(#${shaftId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                {/* Keyway bevel at driven shaft end */}
                <rect
                  x="324"
                  y="127"
                  width="14"
                  height="3.5"
                  rx="0.8"
                  fill="#0f172a"
                  opacity="0.7"
                />

                {/* Flexible jaw coupling connecting motor hub (230, 132.5) to driven shaft (256, 132.5) */}
                <rect
                  x="236"
                  y="115"
                  width="8"
                  height="35"
                  rx="1.5"
                  fill="#475569"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {/* Elastomer spider insert */}
                <rect
                  x="244"
                  y="117"
                  width="7"
                  height="31"
                  rx="1"
                  fill={active.hot ? '#ea580c' : '#f59e0b'}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <rect
                  x="251"
                  y="115"
                  width="8"
                  height="35"
                  rx="1.5"
                  fill="#64748b"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {/* Coupling safety guard dashed arch */}
                <path
                  d="M 233 111 Q 247 104 261 111"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1.4"
                  strokeDasharray="3 2"
                />

                {/* Bearing housing outer circular cap */}
                <circle
                  cx="298"
                  cy="132.5"
                  r="19"
                  fill={`url(#${pedestalId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                <circle
                  cx="298"
                  cy="132.5"
                  r="13"
                  fill="#1e293b"
                  stroke="#475569"
                  strokeWidth="1.2"
                />
                {/* Inner shaft nose ring */}
                <circle
                  cx="298"
                  cy="132.5"
                  r="7.5"
                  fill={`url(#${shaftId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                {/* Brass grease fitting nipple on top of bearing cap */}
                <rect
                  x="295"
                  y="108"
                  width="6"
                  height="6"
                  rx="1"
                  fill={`url(#${brassId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <rect
                  x="296.5"
                  y="104"
                  width="3"
                  height="4"
                  rx="0.6"
                  fill="#fde68a"
                  stroke="#0f172a"
                  strokeWidth="0.8"
                />

                {/* Live status beacon LED on pedestal shoulder */}
                <circle
                  cx="315"
                  cy="116"
                  r="7"
                  fill={active.color}
                  opacity="0.35"
                  className={
                    active.hot ? 'gf-beacon-ping-alert' : 'gf-beacon-ping'
                  }
                />
                <circle
                  cx="315"
                  cy="116"
                  r="4.2"
                  fill={active.color}
                  stroke="#ffffff"
                  strokeWidth="1.3"
                />
              </g>

              {/* Stage-specific physical cues */}
              {active.id === 'ultrasound' && (
                <g aria-hidden="true">
                  {/* Ultrasound acoustic arcs above bearing cap */}
                  <path
                    d="M 284 96 Q 298 106 312 96"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 277 88 Q 298 102 319 88"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                  {/* Minimal acoustic sensor tip */}
                  <rect
                    x="294"
                    y="66"
                    width="8"
                    height="18"
                    rx="2"
                    fill="#0284c7"
                    stroke="#0f172a"
                    strokeWidth="1.1"
                  />
                  <line
                    x1="298"
                    y1="84"
                    x2="298"
                    y2="103"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                </g>
              )}

              {active.id === 'vibration' && (
                <g aria-hidden="true">
                  {/* Mini FFT sparkline waveform above pedestal */}
                  <path
                    d="M 256 82 L 266 82 L 270 70 L 274 88 L 280 82 L 290 82 L 294 64 L 299 90 L 304 82 L 314 82 L 318 74 L 322 82 L 334 82"
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="266"
                    y="96"
                    width="12"
                    height="8"
                    rx="1.5"
                    fill="#16a34a"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                </g>
              )}

              {(active.id === 'audible' || active.id === 'pointf') && (
                <g aria-hidden="true">
                  {/* Rising smoke plumes from overheated bearing pedestal */}
                  <path
                    d="M 294 102 Q 286 84 296 68 Q 306 54 296 38"
                    fill="none"
                    stroke={active.failed ? '#475569' : '#94a3b8'}
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    className="gf-smoke-rise"
                  />
                  <path
                    d="M 304 106 Q 312 88 302 72 Q 292 58 304 42"
                    fill="none"
                    stroke={active.failed ? '#dc2626' : '#ea580c'}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    className="gf-smoke-rise-delay"
                  />
                  {/* Audible shockwave zigzags */}
                  <path
                    d="M 326 110 L 338 102 L 334 114 L 346 108"
                    fill="none"
                    stroke={active.color}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}

              {active.failed && (
                <g aria-hidden="true">
                  {/* Sparks flying off coupling & pedestal */}
                  <g stroke="#fde047" strokeWidth="1.8" strokeLinecap="round">
                    <line x1="248" y1="114" x2="240" y2="100" />
                    <line x1="252" y1="112" x2="256" y2="96" />
                    <line x1="244" y1="120" x2="232" y2="110" />
                    <line x1="286" y1="116" x2="274" y2="104" />
                  </g>
                  <rect
                    x="270"
                    y="14"
                    width="94"
                    height="22"
                    rx="4"
                    fill="#991b1b"
                    stroke="#fef08a"
                    strokeWidth="1.2"
                  />
                  <text
                    x="317"
                    y="28.5"
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    SEIZED • F
                  </text>
                </g>
              )}

              {/* Top-left compact readout — well clear of terminal box (y=70.4) and cowl (y=101.7) */}
              <rect
                x="14"
                y="10"
                width="112"
                height="36"
                rx="5"
                fill="#0f172a"
                stroke={active.color}
                strokeWidth="1.6"
              />
              <text
                x="70"
                y="23.5"
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
                fill="#94a3b8"
              >
                COST INDEX
              </text>
              <text
                x="70"
                y="38.5"
                textAnchor="middle"
                fontSize="12.5"
                fontFamily="monospace"
                fontWeight="800"
                fill={active.color}
              >
                {active.multLabel}
              </text>

              {/* Assembly tags under skid */}
              <text
                x="130"
                y="216"
                textAnchor="middle"
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="700"
                fill="#475569"
              >
                MOTOR M-102
              </text>
              <text
                x="247"
                y="216"
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
                fontWeight="700"
                fill="#64748b"
              >
                CPLG
              </text>
              <text
                x="298"
                y="216"
                textAnchor="middle"
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="700"
                fill="#475569"
              >
                BEARING 6312
              </text>
            </svg>
          </div>

          {/* Relative Bar Chart + Details */}
          <div className="space-y-3 lg:col-span-6">
            <div className="rounded-lg border border-slate-300 bg-white/85 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="mb-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                {isAr
                  ? 'مقارنة نسبية لتضاعف التكلفة (مقياس تقريبي وفق SMRP / Gulati):'
                  : 'Relative cost escalation (indicative SMRP / Gulati scale):'}
              </div>
              <div className="space-y-2">
                {STAGES.map((st) => {
                  const pct = Math.max(4, Math.min(100, (st.mult / 60) * 100));
                  const isSel = st.id === selected;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelected(st.id)}
                      className="block w-full cursor-pointer text-start"
                    >
                      <div className="mb-0.5 flex items-center justify-between text-[11px] font-bold">
                        <span
                          className={
                            isSel
                              ? 'text-slate-900 dark:text-white'
                              : 'text-slate-600 dark:text-slate-400'
                          }
                        >
                          {isAr ? st.labelAr : st.labelEn}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono"
                          style={{ color: st.color }}
                        >
                          {st.multLabel}
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: st.color,
                            opacity: isSel ? 1 : 0.45,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  label: isAr ? 'مهلة التخطيط' : 'Lead Time',
                  val: isAr ? active.leadAr : active.leadEn,
                },
                {
                  label: isAr ? 'التوقف المتوقع' : 'Downtime',
                  val: isAr ? active.downtimeAr : active.downtimeEn,
                },
                {
                  label: isAr ? 'لوجستيات القطع' : 'Spares Mode',
                  val: isAr ? active.shipAr : active.shipEn,
                },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-lg border border-slate-300 bg-white/90 p-2.5 text-center dark:border-slate-700 dark:bg-slate-800/80"
                >
                  <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    {cell.label}
                  </div>
                  <div className="mt-1 text-[11px] font-bold text-slate-900 dark:text-slate-100">
                    {cell.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-3 text-xs font-semibold leading-relaxed dark:border-slate-700 dark:bg-slate-800/80"
        style={{
          borderInlineStartWidth: 4,
          borderInlineStartColor: active.color,
        }}
      >
        {isAr ? active.noteAr : active.noteEn}
      </div>
    </figure>
  );
}
