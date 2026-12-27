import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface RcmContextAndHiddenVisualProps {
  lang?: 'ar' | 'en';
}

const VOLUTE_BOLT_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const IMPELLER_VANE_ANGLES = [0, 60, 120, 180, 240, 300];
const RADIATOR_LOUVERS = [94, 104, 114, 124, 134, 144, 154, 164];
const ALT_VENT_YS = [104, 116, 128, 140, 152, 162];

export default function RcmContextAndHiddenVisual({
  lang = 'ar',
}: RcmContextAndHiddenVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [context, setContext] = useState<'critical' | 'garden'>('critical');
  const [fftEnabled, setFftEnabled] = useState(true);
  const [tab, setTab] = useState<'context' | 'hidden'>('context');
  const isAr = lang === 'ar';

  const isCritical = context === 'critical';

  // Sanitized SVG defs IDs
  const gridId = `${uid}-grid`;
  const gridGenId = `${uid}-grid-gen`;
  const skidTopId = `${uid}-skid-top`;
  const skidFrontId = `${uid}-skid-front`;
  const shaftId = `${uid}-shaft`;
  const casingId = `${uid}-casing`;
  const pipeId = `${uid}-pipe`;
  const voluteCritId = `${uid}-vol-crit`;
  const voluteGardId = `${uid}-vol-gard`;
  const cavityCritId = `${uid}-cav-crit`;
  const cavityGardId = `${uid}-cav-gard`;
  const genBodyId = `${uid}-gen-body`;
  const altBodyId = `${uid}-alt-body`;
  const exhaustId = `${uid}-exhaust`;
  const fuelId = `${uid}-fuel`;
  const panelId = `${uid}-panel`;

  const statusLine = isAr
    ? tab === 'context'
      ? isCritical
        ? 'المضختان P-101A وP-101B نفس الموديل تماماً (KSB-150-315)، لكن هنا P-101A تبرّد خط إنتاج حرجاً بلا بديل جاهز فخسارة التوقف تتجاوز $50,000/ساعة: القرار الهندسي هو مراقبة حالة مستمرة (CBM) مع ازدواجية 1+1.'
        : 'نفس المضخة KSB-150-315 تماماً عند نقلها لري حديقة المصنع (P-101B): لا يوجد خطر سلامة ولا خسارة إنتاج عند توقفها يوماً أو يومين، لذا يكون التشغيل المدروس حتى العطل (RTF) هو القرار الاقتصادي الصحيح.'
      : fftEnabled
        ? 'مولد الطوارئ DG-01 يبقى متوقفاً 99% من وقته، لكن الاختبار الوظيفي الدوري (FFT) يكشف هبوط البطارية أو انسداد فلتر الوقود قبل انقطاع الشبكة فتظل الجاهزية مرتفعة.'
        : 'ترك مولد الطوارئ DG-01 دون اختبار دوري (RTF) يخفي موت البطارية طوال أشهر الهدوء؛ وعند انقطاع الكهرباء يقع فشل مزدوج (Multiple Failure) ويبقى المصنع في الظلام.'
    : tab === 'context'
      ? isCritical
        ? 'P-101A and P-101B are identical KSB-150-315 units. In solo critical cooling duty (no margin, > $50,000/hr outage loss), RCM enforces continuous CBM plus 1+1 redundancy.'
        : 'Move the exact same KSB-150-315 hardware to garden irrigation (P-101B): zero safety hazard and zero output loss mean deliberate Run-to-Failure (RTF) wins economically.'
      : fftEnabled
        ? 'Emergency diesel generator DG-01 sits dormant 99% of the time; periodic FFT proof testing catches weak batteries or fouled fuel filters before a real grid outage.'
        : 'Leaving DG-01 untested (RTF) hides a dead starter battery during normal grid supply; the moment power drops, a catastrophic multiple failure hits.';

  const flowColor = isCritical ? '#ea580c' : '#0d9488';
  const flowAccent = isCritical ? '#fdba74' : '#5eead4';
  const accentStroke = isCritical ? '#dc2626' : '#0d9488';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Single-line learning objective */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: إثبات كيف يقلب سياق التشغيل خطة الصيانة لمعدتين متطابقتين ميكانيكياً، وكيف يحمي الاختبار الدوري (FFT) أنظمة الطوارئ الساكنة.'
          : 'Learning objective: Demonstrate why identical hardware receives opposite plans across operating contexts, and how FFT protects dormant standby assets.'}
      </div>

      {/* Mode tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300/80 bg-[#E8E4DA] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800/50">
        <span className="font-mono text-[11px] font-bold tracking-wider text-slate-700 dark:text-slate-300">
          {isAr
            ? 'SAE JA1011 // مقارنة سياق التشغيل ومولد الطوارئ'
            : 'SAE JA1011 // OPERATING CONTEXT & STANDBY LAB'}
        </span>
        <div className="flex gap-1.5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setTab('context')}
            className={`cursor-pointer rounded-md border px-3 py-1.5 transition motion-reduce:transition-none ${
              tab === 'context'
                ? 'border-sky-700 bg-sky-700 text-white shadow-sm'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isAr ? '1. سياق التشغيل (مضختان)' : '1. Operating Context'}
          </button>
          <button
            type="button"
            onClick={() => setTab('hidden')}
            className={`cursor-pointer rounded-md border px-3 py-1.5 transition motion-reduce:transition-none ${
              tab === 'hidden'
                ? 'border-sky-700 bg-sky-700 text-white shadow-sm'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isAr ? '2. مولد الطوارئ (FFT)' : '2. Standby Genset (FFT)'}
          </button>
        </div>
      </div>

      {tab === 'context' ? (
        <div className="grid gap-4 p-5 lg:grid-cols-12 lg:items-center">
          {/* 3D Cutaway Centrifugal Pump Skid Canvas */}
          <div className="overflow-hidden rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-2 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-8">
            <svg
              viewBox="0 0 640 278"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'مجموعة مضخة طرد مركزي ثلاثية الأبعاد KSB-150-315 في سياقين تشغيليين مختلفين'
                  : '3D cutaway KSB-150-315 centrifugal pump skid comparing critical cooling and garden duty'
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
                <linearGradient
                  id={skidTopId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#64748b" />
                </linearGradient>
                <linearGradient
                  id={skidFrontId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id={shaftId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="30%" stopColor="#cbd5e1" />
                  <stop offset="68%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id={casingId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="45%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id={pipeId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="38%" stopColor="#f1f5f9" />
                  <stop offset="76%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <radialGradient id={voluteCritId} cx="38%" cy="34%" r="68%">
                  <stop offset="0%" stopColor="#fecaca" />
                  <stop offset="28%" stopColor="#b91c1c" />
                  <stop offset="68%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#0f172a" />
                </radialGradient>
                <radialGradient id={voluteGardId} cx="38%" cy="34%" r="68%">
                  <stop offset="0%" stopColor="#99f6e4" />
                  <stop offset="28%" stopColor="#0f766e" />
                  <stop offset="68%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#0f172a" />
                </radialGradient>
                <linearGradient
                  id={cavityCritId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#fed7aa" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
                <linearGradient
                  id={cavityGardId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ccfbf1" />
                  <stop offset="100%" stopColor="#0d9488" />
                </linearGradient>
              </defs>

              <rect width="640" height="278" fill={`url(#${gridId})`} rx="6" />

              {/* Ground ambient shadow under skid */}
              <ellipse
                cx="300"
                cy="226"
                rx="276"
                ry="9"
                fill="rgba(15,23,42,0.18)"
              />

              {/* 3D Chamfered Steel Baseplate Skid (deck y=196) */}
              <polygon
                points="28,196 558,196 572,204 16,204"
                fill={`url(#${skidTopId})`}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <rect
                x="16"
                y="204"
                width="556"
                height="16"
                rx="2"
                fill={`url(#${skidFrontId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <line
                x1="18"
                y1="205.5"
                x2="570"
                y2="205.5"
                stroke="rgba(255,255,255,0.32)"
                strokeWidth="1.2"
              />
              {[38, 178, 378, 548].map((bx) => (
                <g key={bx}>
                  <rect
                    x={bx - 5}
                    y="208"
                    width="10"
                    height="7"
                    rx="1.5"
                    fill="#cbd5e1"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  <line
                    x1={bx - 2.5}
                    y1="211.5"
                    x2={bx + 2.5}
                    y2="211.5"
                    stroke="#334155"
                    strokeWidth="1"
                  />
                </g>
              ))}

              {/* 1. 3D Ribbed Electric Motor (feet flush at y=196, shaft CL y=153.5) */}
              <svg
                x={20}
                y={70}
                width={190}
                height={150}
                viewBox="0 0 380 300"
                overflow="visible"
              >
                <RibbedMotorUnitSvg
                  failed={false}
                  label={isCritical ? 'Motor P-101A' : 'Motor P-101B'}
                  className="h-full w-full"
                />
              </svg>

              {/* Continuous 3D brushed steel drive shaft (CL y=153.5) */}
              <rect
                x="176"
                y="146.5"
                width="260"
                height="14"
                rx="1.5"
                fill={`url(#${shaftId})`}
                stroke="#0f172a"
                strokeWidth="1.3"
              />

              {/* 2. Flexible Jaw Coupling with Elastomeric Spider */}
              <g>
                <rect
                  x="182"
                  y="134"
                  width="16"
                  height="39"
                  rx="2.5"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <rect
                  x="198"
                  y="137.5"
                  width="10"
                  height="32"
                  rx="1.5"
                  fill={isCritical ? '#f59e0b' : '#14b8a6'}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {[143, 150, 157, 164].map((jy) => (
                  <line
                    key={jy}
                    x1="198"
                    y1={jy}
                    x2="208"
                    y2={jy}
                    stroke="#0f172a"
                    strokeWidth="1.4"
                    opacity="0.55"
                  />
                ))}
                <rect
                  x="208"
                  y="134"
                  width="16"
                  height="39"
                  rx="2.5"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                {[141, 166].map((by) => (
                  <g key={by}>
                    <circle cx="190" cy={by} r="2.1" fill="#0f172a" />
                    <circle cx="216" cy={by} r="2.1" fill="#0f172a" />
                  </g>
                ))}
              </g>

              {/* 3. Cutaway Mechanical Seal Gland Chamber */}
              <g>
                {/* Support foot flush at y=196 */}
                <rect
                  x="260"
                  y="186"
                  width="32"
                  height="10"
                  rx="1"
                  fill={`url(#${skidFrontId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <rect
                  x="240"
                  y="120"
                  width="74"
                  height="66"
                  rx="5"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                {/* Bolted gland plate */}
                <rect
                  x="234"
                  y="124"
                  width="9"
                  height="58"
                  rx="2"
                  fill="#94a3b8"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {[132, 174].map((gy) => (
                  <rect
                    key={gy}
                    x="230"
                    y={gy - 2.5}
                    width="14"
                    height="5"
                    rx="1"
                    fill="#334155"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                ))}
                {/* Cutaway window */}
                <rect
                  x="248"
                  y="128"
                  width="58"
                  height="50"
                  rx="3"
                  fill={
                    isCritical
                      ? `url(#${cavityCritId})`
                      : `url(#${cavityGardId})`
                  }
                  stroke={accentStroke}
                  strokeWidth="1.8"
                />
                {/* Shaft segment inside seal chamber */}
                <rect
                  x="243"
                  y="146.5"
                  width="68"
                  height="14"
                  fill={`url(#${shaftId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                {/* Helical spring coils */}
                {[253, 258, 263, 268].map((sx) => (
                  <g key={sx}>
                    <line
                      x1={sx}
                      y1="140"
                      x2={sx + 2.8}
                      y2="146"
                      stroke="#1e293b"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                    <line
                      x1={sx}
                      y1="167"
                      x2={sx + 2.8}
                      y2="161"
                      stroke="#1e293b"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
                {/* Rotary + stationary seal faces */}
                <rect
                  x="275"
                  y="133"
                  width="6.5"
                  height="41"
                  rx="1.2"
                  fill="#0f172a"
                  stroke="#f8fafc"
                  strokeWidth="0.9"
                />
                <rect
                  x="282.5"
                  y="133"
                  width="6.5"
                  height="41"
                  rx="1.2"
                  fill={accentStroke}
                  stroke="#f8fafc"
                  strokeWidth="0.9"
                />
              </g>

              {/* 4. Ribbed Bearing Pedestal Housing with Oil Sight Glass */}
              <g>
                {/* Support foot flush at y=196 */}
                <rect
                  x="334"
                  y="184"
                  width="54"
                  height="12"
                  rx="1"
                  fill={`url(#${skidFrontId})`}
                  stroke="#0f172a"
                  strokeWidth="1.3"
                />
                <rect
                  x="326"
                  y="124"
                  width="70"
                  height="60"
                  rx="5"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                {[136, 152, 168].map((ry) => (
                  <line
                    key={ry}
                    x1="334"
                    y1={ry}
                    x2="388"
                    y2={ry}
                    stroke="#1e293b"
                    strokeWidth="2.4"
                    opacity="0.45"
                  />
                ))}
                {/* Oil level sight glass */}
                <circle
                  cx="361"
                  cy="170"
                  r="7.5"
                  fill="#0f172a"
                  stroke="#e2e8f0"
                  strokeWidth="1.6"
                />
                <path
                  d="M 354.5 170 A 6.5 6.5 0 0 0 367.5 170 Z"
                  fill="#eab308"
                />
              </g>

              {/* 5. 3D Spiral Centrifugal Pump Volute (center 462, 153.5) */}
              <g>
                {/* Top Vertical Flanged Discharge Riser */}
                <rect
                  x="444"
                  y="54"
                  width="32"
                  height="54"
                  fill={`url(#${pipeId})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {/* Process fluid stream inside discharge */}
                <rect
                  x="453"
                  y="55"
                  width="14"
                  height="52"
                  fill={flowColor}
                  opacity={isCritical ? '0.62' : '0.45'}
                />
                <line
                  x1="460"
                  y1="102"
                  x2="460"
                  y2="58"
                  stroke={flowAccent}
                  strokeWidth="2.2"
                  strokeDasharray="6 6"
                  className={isCritical ? 'gf-shaft-scroll' : undefined}
                />
                <rect
                  x="436"
                  y="46"
                  width="48"
                  height="9"
                  rx="2"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {[443, 477].map((fx) => (
                  <rect
                    key={fx}
                    x={fx - 2}
                    y="42"
                    width="4"
                    height="5"
                    fill="#334155"
                  />
                ))}
                {/* Upward discharge flow chevron */}
                <path
                  d="M 453 36 L 460 28 L 467 36 M 460 28 V 41"
                  fill="none"
                  stroke={flowColor}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Pump support foot flush at y=196 */}
                <polygon
                  points="434,184 490,184 498,196 426,196"
                  fill={`url(#${skidFrontId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />

                {/* Volute collar joining bearing pedestal */}
                <rect
                  x="396"
                  y="112"
                  width="18"
                  height="82"
                  rx="3"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />

                {/* Outer spiral volute casing */}
                <path
                  d="M 414 153.5 A 48 48 0 1 1 462 201 L 462 198 H 420 Q 410 180 414 153.5 Z"
                  fill={
                    isCritical
                      ? `url(#${voluteCritId})`
                      : `url(#${voluteGardId})`
                  }
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />

                {/* Metallic bolted casing cover ring */}
                <circle
                  cx="462"
                  cy="153.5"
                  r="41"
                  fill={
                    isCritical
                      ? `url(#${voluteCritId})`
                      : `url(#${voluteGardId})`
                  }
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <circle
                  cx="462"
                  cy="153.5"
                  r="33"
                  fill="none"
                  stroke="rgba(226,232,240,0.45)"
                  strokeWidth="1.4"
                />

                {/* 8 Hex flange bolts around volute perimeter */}
                {VOLUTE_BOLT_ANGLES.map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const bx = 462 + Math.cos(rad) * 37;
                  const by = 153.5 + Math.sin(rad) * 37;
                  return (
                    <circle
                      key={deg}
                      cx={bx}
                      cy={by}
                      r="2.4"
                      fill="#e2e8f0"
                      stroke="#0f172a"
                      strokeWidth="0.9"
                    />
                  );
                })}

                {/* Cutaway Suction Eye with 6 Curved Backward-Swept Impeller Vanes */}
                <circle
                  cx="462"
                  cy="153.5"
                  r="23"
                  fill="#0f172a"
                  stroke="#94a3b8"
                  strokeWidth="1.3"
                />
                <g className="gf-spin-fast">
                  <circle cx="462" cy="153.5" r="21" fill="none" />
                  {IMPELLER_VANE_ANGLES.map((deg) => (
                    <path
                      key={deg}
                      d="M 462 153.5 Q 469 144 477 137"
                      transform={`rotate(${deg} 462 153.5)`}
                      fill="none"
                      stroke={flowAccent}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      opacity="0.9"
                    />
                  ))}
                </g>
                <circle
                  cx="462"
                  cy="153.5"
                  r="5.5"
                  fill="#e2e8f0"
                  stroke="#0f172a"
                  strokeWidth="1.3"
                />

                {/* Horizontal Flanged Suction Nozzle (right side — mechanically accurate!) */}
                <rect
                  x="498"
                  y="137"
                  width="46"
                  height="33"
                  rx="2"
                  fill={`url(#${pipeId})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <rect
                  x="499"
                  y="147"
                  width="44"
                  height="13"
                  fill={flowColor}
                  opacity={isCritical ? '0.62' : '0.45'}
                />
                <rect
                  x="542"
                  y="129"
                  width="9"
                  height="49"
                  rx="2"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {[136, 171].map((sy) => (
                  <rect
                    key={sy}
                    x="551"
                    y={sy - 2}
                    width="4"
                    height="4"
                    fill="#334155"
                  />
                ))}
                {/* Suction intake flow arrow */}
                <path
                  d="M 580 153.5 H 563 M 569 147.5 L 562 153.5 L 569 159.5"
                  fill="none"
                  stroke={flowColor}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* 6. Context-Specific Sensor & SCADA Monitor vs Deliberate RTF Badge */}
              {isCritical ? (
                <g>
                  {/* Shielded coaxial sensor cable to SCADA */}
                  <path
                    d="M 361 102 V 82 H 370 V 66"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Hex mounting stud on bearing housing */}
                  <rect
                    x="355"
                    y="117"
                    width="12"
                    height="7"
                    rx="1"
                    fill="#94a3b8"
                    stroke="#0f172a"
                    strokeWidth="1.1"
                  />
                  {/* Piezoelectric accelerometer body */}
                  <rect
                    x="354"
                    y="102"
                    width="14"
                    height="15"
                    rx="2.5"
                    fill="#eab308"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="361"
                    cy="109.5"
                    r="2.8"
                    fill="#10b981"
                    className="animate-pulse motion-reduce:animate-none"
                  />
                  {/* Mini SCADA Monitor */}
                  <rect
                    x="298"
                    y="18"
                    width="124"
                    height="48"
                    rx="5"
                    fill="#0f172a"
                    stroke="#dc2626"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="304"
                    y="23"
                    width="112"
                    height="13"
                    rx="2"
                    fill="#991b1b"
                  />
                  <text
                    x="360"
                    y="32.5"
                    textAnchor="middle"
                    fontSize="8"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#fef08a"
                  >
                    P-101A • 1+1 + CBM
                  </text>
                  <path
                    d="M 308 53 Q 320 44 332 53 T 356 53 T 380 53 T 408 53"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <text
                    x="361"
                    y="193"
                    textAnchor="middle"
                    fontSize="6.8"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#f8fafc"
                  >
                    CBM
                  </text>
                </g>
              ) : (
                <g>
                  {/* Blank tapped sensor plug (no CBM cost on garden pump) */}
                  <rect
                    x="355"
                    y="119"
                    width="12"
                    height="5"
                    rx="1"
                    fill="#64748b"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  {/* Crisp DELIBERATE RTF badge */}
                  <rect
                    x="298"
                    y="20"
                    width="124"
                    height="46"
                    rx="5"
                    fill="#0f172a"
                    stroke="#0d9488"
                    strokeWidth="1.8"
                  />
                  <text
                    x="360"
                    y="37"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#99f6e4"
                  >
                    P-101B GARDEN
                  </text>
                  <text
                    x="360"
                    y="54"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#f8fafc"
                  >
                    DELIBERATE RTF
                  </text>
                </g>
              )}

              {/* 7. Crisp Leader-Line Callouts outside metal silhouettes */}
              <g>
                <line
                  x1="104"
                  y1="46"
                  x2="104"
                  y2="92"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2.5 2"
                />
                <circle cx="104" cy="92" r="2.2" fill="#0f172a" />
                <rect
                  x="74"
                  y="28"
                  width="60"
                  height="18"
                  rx="4"
                  fill="#0f172a"
                />
                <text
                  x="104"
                  y="40"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#f8fafc"
                >
                  MOTOR
                </text>
              </g>

              <g>
                <line
                  x1="204"
                  y1="176"
                  x2="204"
                  y2="240"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2.5 2"
                />
                <circle cx="204" cy="176" r="2.2" fill="#0f172a" />
                <rect
                  x="168"
                  y="240"
                  width="72"
                  height="18"
                  rx="4"
                  fill="#0f172a"
                />
                <text
                  x="204"
                  y="252"
                  textAnchor="middle"
                  fontSize="8"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#f8fafc"
                >
                  COUPLING
                </text>
              </g>

              <g>
                <line
                  x1="260"
                  y1="86"
                  x2="276"
                  y2="120"
                  stroke={accentStroke}
                  strokeWidth="1.2"
                  strokeDasharray="2.5 2"
                />
                <circle cx="276" cy="120" r="2.2" fill={accentStroke} />
                <rect
                  x="232"
                  y="68"
                  width="56"
                  height="18"
                  rx="4"
                  fill={accentStroke}
                />
                <text
                  x="260"
                  y="80"
                  textAnchor="middle"
                  fontSize="8"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  SEAL
                </text>
              </g>

              <g>
                <line
                  x1="540"
                  y1="84"
                  x2="496"
                  y2="119"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2.5 2"
                />
                <circle cx="496" cy="119" r="2.2" fill="#0f172a" />
                <rect
                  x="522"
                  y="66"
                  width="56"
                  height="18"
                  rx="4"
                  fill="#0f172a"
                />
                <text
                  x="550"
                  y="78"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#f8fafc"
                >
                  VOLUTE
                </text>
              </g>

              <text
                x="592"
                y="156"
                textAnchor="start"
                fontSize="8"
                fontFamily="monospace"
                fontWeight="800"
                fill={flowColor}
              >
                IN
              </text>
              <text
                x="460"
                y="21"
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
                fontWeight="800"
                fill={flowColor}
              >
                OUT
              </text>
              <text
                x="418"
                y="253"
                textAnchor="middle"
                fill="#475569"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="700"
              >
                KSB-150-315 • IDENTICAL HARDWARE • OPPOSITE STRATEGY
              </text>
            </svg>
          </div>

          {/* Right Controls & Comparison */}
          <div className="space-y-3.5 lg:col-span-4">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <button
                type="button"
                onClick={() => setContext('critical')}
                className={`cursor-pointer rounded-md border px-3 py-2 text-xs font-bold transition motion-reduce:transition-none ${
                  isCritical
                    ? 'border-rose-700 bg-rose-700 text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? 'تبريد حرج (P-101A)' : 'Critical Loop (P-101A)'}
              </button>
              <button
                type="button"
                onClick={() => setContext('garden')}
                className={`cursor-pointer rounded-md border px-3 py-2 text-xs font-bold transition motion-reduce:transition-none ${
                  !isCritical
                    ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? 'ري الحديقة (P-101B)' : 'Garden Duty (P-101B)'}
              </button>
            </div>

            <div className="rounded-lg border border-slate-300 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="font-mono text-[10.5px] font-bold uppercase text-slate-500 dark:text-slate-400">
                {isAr ? 'العواقب وتكلفة التوقف' : 'CONSEQUENCES & DOWNTIME'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                {isCritical
                  ? isAr
                    ? 'خطر سلامة قصوى + أكثر من $50,000/ساعة'
                    : 'High Safety Risk + over $50,000/hr'
                  : isAr
                    ? 'صفر خطر سلامة + صفر خسارة إنتاج'
                    : 'Zero Safety + Zero Output Loss'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {isCritical
                  ? isAr
                    ? 'التشغيل مستمر 24/7؛ أي توقف غير مخطط يفرض إيقافاً طارئاً للوحدة.'
                    : 'Continuous 24/7 duty; any unplanned stop forces an emergency unit shutdown.'
                  : isAr
                    ? 'تعمل 4 ساعات يومياً؛ إصلاحها خلال يومين لا يربك أي خط إنتاج.'
                    : 'Runs 4 hr/day; a 1–2 day repair window never disrupts production.'}
              </p>
            </div>

            <div
              className={`rounded-lg border p-3.5 ${
                isCritical
                  ? 'border-rose-400 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/35'
                  : 'border-teal-400 bg-teal-50 dark:border-teal-700 dark:bg-teal-950/35'
              }`}
            >
              <div className="font-mono text-[10.5px] font-bold uppercase text-slate-600 dark:text-slate-300">
                {isAr ? 'قرار RCM المعتمد' : 'ADOPTED RCM TACTIC'}
              </div>
              <div
                className={`mt-1 text-sm font-extrabold ${
                  isCritical
                    ? 'text-rose-900 dark:text-rose-200'
                    : 'text-teal-900 dark:text-teal-200'
                }`}
              >
                {isCritical
                  ? isAr
                    ? 'مراقبة حالة مستمرة (CBM) + ازدواجية 1+1'
                    : 'Continuous CBM + 1+1 Redundancy'
                  : isAr
                    ? 'تشغيل مدروس حتى العطل (Deliberate RTF)'
                    : 'Deliberate Run-to-Failure (RTF)'}
              </div>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                {isCritical
                  ? isAr
                    ? 'تكلفة الحساسات (~$4,500/سنة) ضئيلة أمام حماية الأرواح والخط.'
                    : 'Monitoring cost (~$4,500/yr) is tiny compared to outage exposure.'
                  : isAr
                    ? 'تكلفة المراقبة السنوية قد تعادل ثمن المضخة نفسها بلا عائد.'
                    : 'Annual monitoring costs nearly as much as replacing the whole pump.'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 p-5 lg:grid-cols-12 lg:items-center">
          {/* 3D Cutaway Industrial Standby Diesel Generator (DG-01) */}
          <div className="overflow-hidden rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-2 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-8">
            <svg
              viewBox="0 0 640 278"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'مولد الديزل الاحتياطي DG-01 بمقطع ثلاثي الأبعاد مع مؤشر اختبار FFT'
                  : '3D cutaway industrial standby diesel generator DG-01 with FFT proof test indicator'
              }
            >
              <defs>
                <pattern
                  id={gridGenId}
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
                <linearGradient
                  id={genBodyId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="28%" stopColor="#eab308" />
                  <stop offset="76%" stopColor="#a16207" />
                  <stop offset="100%" stopColor="#422006" />
                </linearGradient>
                <linearGradient
                  id={altBodyId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="32%" stopColor="#64748b" />
                  <stop offset="78%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient
                  id={exhaustId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#e2e8f0" />
                  <stop offset="45%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id={fuelId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#b45309" />
                </linearGradient>
                <linearGradient id={panelId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="50%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
              </defs>

              <rect
                width="640"
                height="278"
                fill={`url(#${gridGenId})`}
                rx="6"
              />

              {/* Ground ambient shadow */}
              <ellipse
                cx="320"
                cy="228"
                rx="282"
                ry="9"
                fill="rgba(15,23,42,0.18)"
              />

              {/* 1. Fuel Belly Tank Skid (deck y=180) */}
              <polygon
                points="52,180 584,180 598,188 38,188"
                fill="#94a3b8"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <rect
                x="38"
                y="188"
                width="560"
                height="32"
                rx="2.5"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <line
                x1="40"
                y1="190"
                x2="596"
                y2="190"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.2"
              />
              {/* Fuel belly tank sight gauge */}
              <rect
                x="62"
                y="196"
                width="148"
                height="16"
                rx="3"
                fill="#0f172a"
                stroke="#64748b"
                strokeWidth="1.2"
              />
              <rect
                x="65"
                y="199"
                width={fftEnabled ? '118' : '46'}
                height="10"
                rx="1.5"
                fill={`url(#${fuelId})`}
              />
              <text
                x="222"
                y="208"
                fill="#cbd5e1"
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                {fftEnabled ? 'FUEL 82% • CLEAN' : 'FUEL 31% • WATER'}
              </text>
              {/* Anchor bolts */}
              {[50, 204, 398, 586].map((bx) => (
                <rect
                  key={bx}
                  x={bx - 4}
                  y="213"
                  width="8"
                  height="5"
                  rx="1"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
              ))}

              {/* 2. Bolted Exhaust Muffler & Vertical Stack with Rain Cap */}
              <g>
                {/* Manifold riser from engine head */}
                <rect
                  x="176"
                  y="62"
                  width="18"
                  height="26"
                  fill={`url(#${exhaustId})`}
                  stroke="#0f172a"
                  strokeWidth="1.3"
                />
                <rect
                  x="172"
                  y="81"
                  width="26"
                  height="5"
                  rx="1"
                  fill="#64748b"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                {/* Horizontal muffler drum */}
                <rect
                  x="138"
                  y="40"
                  width="148"
                  height="25"
                  rx="12"
                  fill={`url(#${exhaustId})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {/* Bolted mounting straps */}
                {[168, 250].map((sx) => (
                  <rect
                    key={sx}
                    x={sx}
                    y="38"
                    width="6"
                    height="29"
                    rx="1"
                    fill="#334155"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                ))}
                {/* Vertical flanged stack */}
                <rect
                  x="256"
                  y="16"
                  width="18"
                  height="26"
                  fill={`url(#${exhaustId})`}
                  stroke="#0f172a"
                  strokeWidth="1.3"
                />
                {/* Angled rain flapper cap */}
                <line
                  x1="252"
                  y1="15"
                  x2="278"
                  y2="12"
                  stroke="#0f172a"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </g>

              {/* 3. Front Radiator Cooling Shroud & Grille Louvers */}
              <g>
                <rect
                  x="74"
                  y="84"
                  width="50"
                  height="96"
                  rx="3"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1.7"
                />
                {/* Radiator filler cap */}
                <rect
                  x="91"
                  y="78"
                  width="16"
                  height="6"
                  rx="1.5"
                  fill="#94a3b8"
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <rect
                  x="81"
                  y="90"
                  width="36"
                  height="82"
                  rx="2"
                  fill="#0f172a"
                />
                {RADIATOR_LOUVERS.map((ly) => (
                  <line
                    key={ly}
                    x1="83"
                    y1={ly}
                    x2="115"
                    y2={ly}
                    stroke="#64748b"
                    strokeWidth="2.8"
                  />
                ))}
              </g>

              {/* 4. 3D Industrial Diesel Engine Block */}
              <g>
                {/* Steel mounts flush at y=180 */}
                <rect
                  x="146"
                  y="168"
                  width="32"
                  height="12"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <rect
                  x="284"
                  y="168"
                  width="32"
                  height="12"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {/* Main yellow-gold cast engine block */}
                <rect
                  x="124"
                  y="86"
                  width="210"
                  height="84"
                  rx="5"
                  fill={`url(#${genBodyId})`}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <line
                  x1="132"
                  y1="91"
                  x2="326"
                  y2="91"
                  stroke="rgba(255,255,255,0.42)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Valve cover segments across top */}
                {[136, 174, 212, 250, 288].map((vx) => (
                  <rect
                    key={vx}
                    x={vx}
                    y="79"
                    width="30"
                    height="9"
                    rx="2"
                    fill="#475569"
                    stroke="#0f172a"
                    strokeWidth="1.1"
                  />
                ))}
                {/* Oil & fuel spin-on filter canisters */}
                <rect
                  x="296"
                  y="112"
                  width="14"
                  height="28"
                  rx="3"
                  fill="#f8fafc"
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <rect
                  x="314"
                  y="118"
                  width="12"
                  height="22"
                  rx="2.5"
                  fill="#38bdf8"
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                {/* Cutaway starter battery health bay */}
                <rect
                  x="138"
                  y="108"
                  width="142"
                  height="52"
                  rx="5"
                  fill="#0f172a"
                  stroke={fftEnabled ? '#10b981' : '#ef4444'}
                  strokeWidth="1.8"
                />
                <text
                  x="148"
                  y="124"
                  fill="#94a3b8"
                  fontSize="7.5"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  24V STARTER BATTERY
                </text>
                <text
                  x="270"
                  y="124"
                  textAnchor="end"
                  fill={fftEnabled ? '#6ee7b7' : '#fca5a5'}
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="800"
                >
                  {fftEnabled ? '24.6 V' : '11.2 V'}
                </text>
                {/* Health bar track */}
                <rect
                  x="148"
                  y="131"
                  width="122"
                  height="11"
                  rx="2.5"
                  fill="#1e293b"
                />
                <rect
                  x="149"
                  y="132"
                  width={fftEnabled ? '114' : '32'}
                  height="9"
                  rx="2"
                  fill={fftEnabled ? '#10b981' : '#ef4444'}
                  className={
                    fftEnabled
                      ? undefined
                      : 'animate-pulse motion-reduce:animate-none'
                  }
                />
                <text
                  x="209"
                  y="153"
                  textAnchor="middle"
                  fill={fftEnabled ? '#6ee7b7' : '#fca5a5'}
                  fontSize="7.5"
                  fontFamily="monospace"
                  fontWeight="800"
                >
                  {fftEnabled ? 'FFT PASS • CRANK READY' : 'DEAD • NO ALARM'}
                </text>
              </g>

              {/* 5. Flywheel Bellhousing & Coupling Flange */}
              <g>
                <rect
                  x="334"
                  y="94"
                  width="24"
                  height="86"
                  rx="2.5"
                  fill="#475569"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {[106, 136, 166].map((by) => (
                  <circle key={by} cx="346" cy={by} r="2.2" fill="#e2e8f0" />
                ))}
              </g>

              {/* 6. Cylindrical 3D Alternator Housing with Cooling Vents */}
              <g>
                {/* Feet flush at y=180 */}
                <rect
                  x="374"
                  y="168"
                  width="28"
                  height="12"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <rect
                  x="442"
                  y="168"
                  width="28"
                  height="12"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {/* Main alternator stator body */}
                <rect
                  x="358"
                  y="90"
                  width="126"
                  height="80"
                  rx="10"
                  fill={`url(#${altBodyId})`}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <line
                  x1="368"
                  y1="96"
                  x2="474"
                  y2="96"
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Top AVR terminal box */}
                <rect
                  x="394"
                  y="68"
                  width="54"
                  height="23"
                  rx="3"
                  fill="#64748b"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {/* Curved cooling vents */}
                {ALT_VENT_YS.map((vy) => (
                  <line
                    key={vy}
                    x1="376"
                    y1={vy}
                    x2="466"
                    y2={vy}
                    stroke="rgba(15,23,42,0.55)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                ))}
              </g>

              {/* 7. Glowing Control Panel & Pulsing Status Beacon */}
              <g>
                <rect
                  x="498"
                  y="86"
                  width="78"
                  height="94"
                  rx="4"
                  fill={`url(#${panelId})`}
                  stroke="#0f172a"
                  strokeWidth="1.7"
                />
                {/* Glowing HMI screen */}
                <rect
                  x="506"
                  y="96"
                  width="62"
                  height="42"
                  rx="3"
                  fill="#0f172a"
                  stroke={fftEnabled ? '#10b981' : '#ef4444'}
                  strokeWidth="1.6"
                />
                <text
                  x="537"
                  y="112"
                  textAnchor="middle"
                  fill={fftEnabled ? '#6ee7b7' : '#fca5a5'}
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="800"
                >
                  {fftEnabled ? 'AUTO READY' : 'FAULT HIDDEN'}
                </text>
                <text
                  x="537"
                  y="128"
                  textAnchor="middle"
                  fill="#cbd5e1"
                  fontSize="7.5"
                  fontFamily="monospace"
                >
                  {fftEnabled ? 'START: 10s' : 'NO CRANK'}
                </text>
                {/* Indicator LEDs + E-Stop button */}
                <circle cx="516" cy="154" r="3.5" fill="#10b981" />
                <circle
                  cx="530"
                  cy="154"
                  r="3.5"
                  fill={fftEnabled ? '#334155' : '#ef4444'}
                />
                <circle
                  cx="556"
                  cy="156"
                  r="6"
                  fill="#dc2626"
                  stroke="#fef08a"
                  strokeWidth="1.3"
                />

                {/* Beacon mast & pulsing status dome */}
                <rect
                  x="534"
                  y="68"
                  width="6"
                  height="18"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <circle
                  cx="537"
                  cy="62"
                  r="13"
                  fill={fftEnabled ? '#10b981' : '#ef4444'}
                  opacity="0.32"
                  className={
                    fftEnabled ? 'gf-beacon-ping' : 'gf-beacon-ping-alert'
                  }
                />
                <circle
                  cx="537"
                  cy="62"
                  r="8"
                  fill={fftEnabled ? '#10b981' : '#ef4444'}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
              </g>

              {/* Leader callouts */}
              <g>
                <rect
                  x="64"
                  y="44"
                  width="62"
                  height="16"
                  rx="3.5"
                  fill="#0f172a"
                />
                <text
                  x="95"
                  y="55"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#f8fafc"
                >
                  RADIATOR
                </text>
                <line
                  x1="95"
                  y1="60"
                  x2="95"
                  y2="82"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2.5 2"
                />
              </g>
              <g>
                <rect
                  x="384"
                  y="36"
                  width="74"
                  height="16"
                  rx="3.5"
                  fill="#0f172a"
                />
                <text
                  x="421"
                  y="47"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#f8fafc"
                >
                  ALTERNATOR
                </text>
                <line
                  x1="421"
                  y1="52"
                  x2="421"
                  y2="68"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2.5 2"
                />
              </g>
              <text
                x="320"
                y="253"
                textAnchor="middle"
                fill="#475569"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="700"
              >
                EMERGENCY GENSET DG-01 • 99% DORMANT (HIDDEN FUNCTION)
              </text>
            </svg>
          </div>

          <div className="space-y-3.5 lg:col-span-4">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <button
                type="button"
                onClick={() => setFftEnabled(false)}
                className={`cursor-pointer rounded-md border px-3 py-2 text-xs font-bold transition motion-reduce:transition-none ${
                  !fftEnabled
                    ? 'border-rose-700 bg-rose-700 text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? 'بدون اختبار (RTF)' : 'Untested (RTF)'}
              </button>
              <button
                type="button"
                onClick={() => setFftEnabled(true)}
                className={`cursor-pointer rounded-md border px-3 py-2 text-xs font-bold transition motion-reduce:transition-none ${
                  fftEnabled
                    ? 'border-emerald-700 bg-emerald-700 text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? 'اختبار شهري (FFT)' : 'Monthly FFT Test'}
              </button>
            </div>

            <div className="rounded-lg border border-slate-300 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="font-mono text-[10.5px] font-bold uppercase text-slate-500 dark:text-slate-400">
                {isAr ? 'تصنيف الوظيفة' : 'FUNCTION CLASS'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-amber-700 dark:text-amber-300">
                {isAr ? 'وظيفة مخفية (Hidden)' : 'Hidden Function'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {isAr
                  ? 'لا يرى المشغل هبوط البطارية أو جفاف الوقود أثناء توفر كهرباء الشبكة.'
                  : 'Operators cannot detect a dead starter battery while utility power is normal.'}
              </p>
            </div>

            <div
              className={`rounded-lg border p-3.5 ${
                fftEnabled
                  ? 'border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/35'
                  : 'border-rose-400 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/35'
              }`}
            >
              <div className="font-mono text-[10.5px] font-bold uppercase text-slate-600 dark:text-slate-300">
                {isAr ? 'النتيجة عند انقطاع الكهرباء' : 'RESULT ON BLACKOUT'}
              </div>
              <div
                className={`mt-1 text-sm font-extrabold ${
                  fftEnabled
                    ? 'text-emerald-900 dark:text-emerald-200'
                    : 'text-rose-900 dark:text-rose-200'
                }`}
              >
                {fftEnabled
                  ? isAr
                    ? 'إقلاع فوري خلال 10 ثوانٍ'
                    : 'Starts cleanly in 10 seconds'
                  : isAr
                    ? 'فشل مزدوج وانقطاع كامل!'
                    : 'Multiple failure — total blackout!'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live status footer */}
      <figcaption
        className={`border-t px-5 py-3 text-xs font-semibold leading-relaxed ${
          tab === 'hidden' && !fftEnabled
            ? 'border-rose-300 bg-rose-100/80 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : 'border-slate-300 bg-[#E6E2D8] text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'
        }`}
      >
        {statusLine}
      </figcaption>
    </figure>
  );
}
