import { useId, useState } from 'react';

interface TurbineAvailabilityVisualProps {
  lang?: 'ar' | 'en';
}

function BetaHazardCurveSvg({
  betaCase,
  uid,
}: {
  betaCase: '0.65' | '1.0' | '3.8';
  uid: string;
}) {
  const accent =
    betaCase === '0.65'
      ? '#fb7185'
      : betaCase === '1.0'
        ? '#38bdf8'
        : '#34d399';
  const path =
    betaCase === '0.65'
      ? 'M 32 24 Q 58 84 120 100 Q 178 110 236 112'
      : betaCase === '1.0'
        ? 'M 32 76 L 236 76'
        : 'M 32 108 L 138 106 Q 178 100 202 68 Q 218 42 236 22';
  const areaPath = `${path} L 236 116 L 32 116 Z`;
  const dot =
    betaCase === '0.65'
      ? { x: 48, y: 54 }
      : betaCase === '1.0'
        ? { x: 134, y: 76 }
        : { x: 204, y: 65 };
  const areaGradId = `${uid}-beta-area`;

  return (
    <svg
      viewBox="0 0 260 140"
      className="h-auto w-full max-w-[260px]"
      style={{ direction: 'ltr' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={areaGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect
        x="32"
        y="16"
        width="204"
        height="100"
        fill="#0a0f17"
        stroke="#1e293b"
        strokeWidth="1"
      />
      {[36, 61, 86].map((y) => (
        <line
          key={y}
          x1="32"
          y1={y}
          x2="236"
          y2={y}
          stroke="#475569"
          strokeOpacity="0.3"
          strokeDasharray="3 3"
        />
      ))}
      <path d={areaPath} fill={`url(#${areaGradId})`} />
      <path
        d={path}
        fill="none"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx={dot.x}
        cy={dot.y}
        r="9"
        fill={accent}
        opacity="0.38"
        className="gf-beacon-ping"
      />
      <circle
        cx={dot.x}
        cy={dot.y}
        r="5"
        fill={accent}
        stroke="#ffffff"
        strokeWidth="1.8"
      />
      <line
        x1="32"
        y1="116"
        x2="236"
        y2="116"
        stroke="#64748b"
        strokeWidth="1.4"
      />
      <line
        x1="32"
        y1="16"
        x2="32"
        y2="116"
        stroke="#64748b"
        strokeWidth="1.4"
      />
      <text
        x="36"
        y="12"
        fontSize="9"
        fontWeight="bold"
        fill={accent}
        fontFamily="monospace"
      >
        h(t) HAZARD RATE • β = {betaCase}
      </text>
      <text
        x="236"
        y="132"
        textAnchor="end"
        fontSize="9"
        fill="#94a3b8"
        fontFamily="monospace"
      >
        TIME (t) →
      </text>
    </svg>
  );
}

export default function TurbineAvailabilityVisual({
  lang = 'ar',
}: TurbineAvailabilityVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [tab, setTab] = useState<'turbine' | 'beta'>('turbine');
  const [kitting, setKitting] = useState(true);
  const [betaCase, setBetaCase] = useState<'0.65' | '1.0' | '3.8'>('3.8');
  const isAr = lang === 'ar';

  const mtbf = 2000;
  const mttr = kitting ? 10 : 45;
  const availabilityNum = (mtbf / (mtbf + mttr)) * 100;
  const availability = availabilityNum.toFixed(2);
  const isWorldClass = availabilityNum >= 98;

  // Needle maps 95%..100% -> -110°..+110°
  const clamped = Math.max(95, Math.min(100, availabilityNum));
  const needleAngle = -110 + ((clamped - 95) / 5) * 220;

  const casingId = `${uid}-gt-casing`;
  const steelId = `${uid}-gt-steel`;
  const flameId = `${uid}-gt-flame`;
  const bezelId = `${uid}-gt-bezel`;
  const dialId = `${uid}-gt-dial`;
  const brassId = `${uid}-gt-brass`;
  const statusColor = isWorldClass ? '#22c55e' : '#f59e0b';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              tab === 'turbine'
                ? isWorldClass
                  ? 'bg-emerald-500'
                  : 'bg-amber-500'
                : betaCase === '0.65'
                  ? 'bg-rose-500'
                  : betaCase === '1.0'
                    ? 'bg-sky-500'
                    : 'bg-emerald-500'
            }`}
          />
          <span className="font-mono text-xs font-bold tracking-wider text-slate-800 dark:text-sky-200">
            {isAr
              ? 'GT-01 TELEMETRY // مختبر ويبول والإتاحة الذاتية'
              : 'GT-01 TELEMETRY // WEIBULL & AVAILABILITY LAB'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-300 bg-white/80 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setTab('turbine')}
            className={`cursor-pointer rounded-md px-3 py-1.5 transition-colors motion-reduce:transition-none ${
              tab === 'turbine'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isAr ? '1. التوربينة الغازية (Ai)' : '1. Gas Turbine (Ai)'}
          </button>
          <button
            type="button"
            onClick={() => setTab('beta')}
            className={`cursor-pointer rounded-md px-3 py-1.5 transition-colors motion-reduce:transition-none ${
              tab === 'beta'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isAr ? '2. تكتيكات بيتا (β)' : '2. Beta (β) Tactics'}
          </button>
        </div>
      </div>

      {tab === 'turbine' ? (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr
                  ? 'توربينة غازية (6000 ساعة تشغيل • 3 أعطال): أثر تجهيز حزم العمل (Kitting)'
                  : 'Gas Turbine (6000 Operating Hours • 3 Failures): Impact of Work Kitting'}
              </h4>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {isAr
                  ? 'قارن بين انتظار قطع الغيار أثناء العطل وبين تجهيز حزم العمل مسبقاً لتقليص MTTR.'
                  : 'Compare waiting for spares during a breakdown vs pre-kitting work packages to slash MTTR.'}
              </p>
            </div>

            <div className="flex rounded-lg border border-slate-300 bg-white p-1 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setKitting(false)}
                className={`cursor-pointer rounded-md px-3 py-1.5 transition-colors motion-reduce:transition-none ${
                  !kitting
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? 'بدون تجهيز (MTTR = 45h)' : 'Unplanned (MTTR = 45h)'}
              </button>
              <button
                type="button"
                onClick={() => setKitting(true)}
                className={`cursor-pointer rounded-md px-3 py-1.5 transition-colors motion-reduce:transition-none ${
                  kitting
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? 'حزم مجهزة (MTTR = 10h)' : 'Pre-Kitted (MTTR = 10h)'}
              </button>
            </div>
          </div>

          {/* 3D Cutaway Gas Turbine + Steel-Bezel Ai Dial on warm drafting paper */}
          <div className="mb-5 grid gap-4 rounded-xl border border-slate-300/90 bg-[#F7F5F0] p-4 dark:border-slate-700 dark:bg-slate-950/60 lg:grid-cols-[1fr_200px] lg:items-center">
            <svg
              viewBox="0 0 420 156"
              className="mx-auto h-auto w-full max-w-[420px]"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label="3D Cutaway Gas Turbine GT-01"
            >
              <defs>
                <linearGradient id={casingId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#64748b" />
                  <stop offset="38%" stopColor="#263142" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id={steelId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f1f5f9" />
                  <stop offset="45%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <radialGradient id={flameId} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#f97316" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
                </radialGradient>
              </defs>

              <ellipse
                cx="210"
                cy="140"
                rx="168"
                ry="10"
                fill="rgba(0,0,0,0.5)"
              />

              {/* Support pedestals */}
              <rect
                x="88"
                y="112"
                width="26"
                height="24"
                fill={`url(#${steelId})`}
                stroke="#0f172a"
                strokeWidth="1.6"
              />
              <rect
                x="298"
                y="112"
                width="26"
                height="24"
                fill={`url(#${steelId})`}
                stroke="#0f172a"
                strokeWidth="1.6"
              />

              {/* Air intake bell */}
              <path
                d="M 28 36 L 84 44 L 84 114 L 28 122 Z"
                fill={`url(#${casingId})`}
                stroke="#475569"
                strokeWidth="1.8"
              />
              <rect
                x="20"
                y="32"
                width="10"
                height="94"
                rx="2"
                fill={`url(#${steelId})`}
                stroke="#0f172a"
                strokeWidth="1.6"
              />

              {/* Central turbine barrel casing */}
              <path
                d="M 84 44 L 180 30 L 246 30 L 336 42 L 336 116 L 246 128 L 180 128 L 84 114 Z"
                fill={`url(#${casingId})`}
                stroke="#64748b"
                strokeWidth="1.8"
              />

              {/* Exhaust diffuser */}
              <path
                d="M 336 42 L 392 28 L 392 130 L 336 116 Z"
                fill={`url(#${casingId})`}
                stroke="#475569"
                strokeWidth="1.8"
              />

              {/* Cutaway window showing shaft & blades */}
              <rect
                x="96"
                y="48"
                width="228"
                height="62"
                rx="4"
                fill="#070a10"
                stroke="#334155"
                strokeWidth="1.5"
              />

              {/* Combustion chamber glow */}
              <ellipse
                cx="214"
                cy="79"
                rx="38"
                ry="26"
                fill={`url(#${flameId})`}
                className={isWorldClass ? 'gf-pulse-heat' : undefined}
              />

              {/* Main rotor shaft */}
              <rect
                x="66"
                y="74"
                width="284"
                height="10"
                rx="2"
                fill={`url(#${steelId})`}
                stroke="#0f172a"
                strokeWidth="1"
              />

              {/* Spinning compressor & turbine rotor stages */}
              {[112, 132, 152, 266, 286, 306].map((x) => (
                <g
                  key={x}
                  className={isWorldClass ? 'gf-shaft-scroll' : undefined}
                >
                  <line
                    x1={x}
                    y1={52}
                    x2={x}
                    y2={106}
                    stroke={x > 250 ? '#fbbf24' : '#7dd3fc'}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1={x - 3}
                    y1={64}
                    x2={x + 3}
                    y2={64}
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={x - 3}
                    y1={94}
                    x2={x + 3}
                    y2={94}
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                </g>
              ))}

              {/* Flanged bolts */}
              {[84, 336].map((x) =>
                [46, 68, 90, 112].map((y) => (
                  <circle
                    key={`${x}-${y}`}
                    cx={x}
                    cy={y}
                    r="2.6"
                    fill="#e2e8f0"
                    stroke="#0f172a"
                    strokeWidth="0.8"
                  />
                ))
              )}

              {/* Pulsing telemetry beacon */}
              <circle
                cx="214"
                cy="30"
                r="8"
                fill={statusColor}
                opacity="0.38"
                className={
                  isWorldClass ? 'gf-beacon-ping' : 'gf-beacon-ping-alert'
                }
              />
              <circle
                cx="214"
                cy="30"
                r="4.5"
                fill={statusColor}
                stroke="#ffffff"
                strokeWidth="1.4"
              />

              <rect
                x="116"
                y="4"
                width="196"
                height="18"
                rx="4"
                fill="#0f172a"
              />
              <text
                x="214"
                y="16"
                textAnchor="middle"
                fontSize="9"
                fontWeight="bold"
                fill={statusColor}
                fontFamily="monospace"
              >
                {isWorldClass
                  ? 'GT-01 // PRE-KITTED READY'
                  : 'GT-01 // SPARES DELAY'}
              </text>
            </svg>

            {/* Compact #0f172a Steel-Bezel Ai Dial Readout */}
            <div className="flex flex-col items-center rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-slate-100 shadow-sm">
              <div className="font-mono text-[10px] font-bold text-slate-300">
                Ai GAUGE (95–100%)
              </div>
              <svg
                width="136"
                height="112"
                viewBox="0 0 210 176"
                style={{ direction: 'ltr' }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id={bezelId}
                    x1="12%"
                    y1="8%"
                    x2="88%"
                    y2="92%"
                  >
                    <stop offset="0%" stopColor="#e2e8f0" />
                    <stop offset="40%" stopColor="#64748b" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                  <radialGradient id={dialId} cx="45%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#1e232d" />
                    <stop offset="100%" stopColor="#090b0f" />
                  </radialGradient>
                  <radialGradient id={brassId} cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#fef08a" />
                    <stop offset="55%" stopColor="#eab308" />
                    <stop offset="100%" stopColor="#854d0e" />
                  </radialGradient>
                </defs>
                <circle cx="105" cy="96" r="74" fill={`url(#${bezelId})`} />
                <circle cx="105" cy="96" r="64" fill={`url(#${dialId})`} />
                <path
                  d="M 55 124 A 56 56 0 0 1 118 41"
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="9"
                />
                <path
                  d="M 118 41 A 56 56 0 0 1 155 124"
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
                <circle cx="105" cy="96" r="10" fill={`url(#${brassId})`} />
              </svg>
              <div
                dir="ltr"
                className={`font-mono text-lg font-black ${
                  isWorldClass ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {availability}%
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-4 shadow-sm">
              <div className="font-mono text-[11px] font-semibold text-slate-300">
                MTBF // RELIABILITY
              </div>
              <div
                dir="ltr"
                className="mt-2 font-mono text-2xl font-extrabold text-sky-400"
              >
                2,000 hrs
              </div>
              <p className="mt-1 text-xs text-slate-300">
                <span dir="ltr">6,000 ÷ 3 = 2,000 hrs</span>
              </p>
            </div>

            <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-4 shadow-sm">
              <div className="font-mono text-[11px] font-semibold text-slate-300">
                MTTR // MAINTAINABILITY
              </div>
              <div
                dir="ltr"
                className={`mt-2 font-mono text-2xl font-extrabold ${
                  kitting ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {mttr} hrs
              </div>
              <p className="mt-1 text-xs text-slate-300">
                {kitting
                  ? isAr
                    ? '30 ساعة إصلاح ÷ 3 = 10 ساعات'
                    : '30 repair hrs ÷ 3 = 10 hrs'
                  : isAr
                    ? 'تأخير القطع يرفع MTTR إلى 45 ساعة'
                    : 'Spares delay inflates MTTR to 45 hrs'}
              </p>
            </div>

            <div
              className={`rounded-lg border p-4 shadow-sm ${
                isWorldClass
                  ? 'border-emerald-500/50 bg-[#0f172a]'
                  : 'border-amber-500/50 bg-[#0f172a]'
              }`}
            >
              <div className="font-mono text-[11px] font-semibold text-slate-300">
                Ai // INHERENT AVAILABILITY
              </div>
              <div
                dir="ltr"
                className={`mt-2 font-mono text-2xl font-extrabold ${
                  isWorldClass ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {availability}%
              </div>
              <p className="mt-1 text-xs text-slate-200">
                {isWorldClass
                  ? isAr
                    ? 'مستوى عالمي (> 98% World-Class)'
                    : 'World-Class Benchmark (> 98%)'
                  : isAr
                    ? 'دون المستوى العالمي بسبب طول الإصلاح'
                    : 'Below World-Class due to high MTTR'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'اختر قيمة بيتا (β) لتحديد سلوك العطل والتكتيك الصحيح:'
                : 'Select Beta (β) to Match Failure Behavior & Maintenance Tactic:'}
            </h4>
            <div className="flex rounded-lg border border-slate-300 bg-white p-1 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              {(['0.65', '1.0', '3.8'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBetaCase(b)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 font-mono transition-colors motion-reduce:transition-none ${
                    betaCase === b
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  β = {b}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 rounded-xl border border-slate-300/90 bg-[#F7F5F0] p-5 dark:border-slate-700 dark:bg-slate-950/60 md:grid-cols-[260px_1fr] md:items-center">
            <div className="flex justify-center rounded-lg border border-slate-700 bg-[#0f172a] p-3 shadow-inner">
              <BetaHazardCurveSvg betaCase={betaCase} uid={uid} />
            </div>

            <div>
              {betaCase === '0.65' && (
                <div>
                  <div className="font-mono text-xs font-bold text-rose-700 dark:text-rose-400">
                    β = 0.65 (&lt; 1) // INFANT MORTALITY — HYDRAULIC PUMPS
                  </div>
                  <div className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">
                    {isAr
                      ? 'وفيات الرضع: الصيانة الوقائية بالزمن ضارة هنا!'
                      : 'Infant Mortality: Time-Based PM is Harmful Here!'}
                  </div>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    {isAr
                      ? 'معدل الفشل ينحدر مع الزمن (عيوب تركيب وجودة قطع). التكتيك الصحيح: مراقبة الجودة، التدشين الدقيق، واختبار التشغيل التجريبي.'
                      : 'Failure rate declines over time (installation/quality defects). Tactic: QC, careful commissioning, and run-in testing.'}
                  </p>
                </div>
              )}

              {betaCase === '1.0' && (
                <div>
                  <div className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400">
                    β = 1.0 // RANDOM FAILURE (EXPONENTIAL) — ELECTRONICS
                  </div>
                  <div className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">
                    {isAr
                      ? 'فشل عشوائي: الاستبدال المجدول لا يقلل الاحتمال!'
                      : 'Random Failure: Scheduled Replacement Changes Nothing!'}
                  </div>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    {isAr
                      ? 'معدل فشل ثابت مستقل عن ساعات التشغيل. التكتيك الصحيح: المراقبة المشروطة (CBM) للحرجة، أو التشغيل حتى العطل (RTF) لغير الحرجة.'
                      : 'Constant failure rate independent of age. Tactic: CBM for critical assets, or Run-to-Failure for non-critical ones.'}
                  </p>
                </div>
              )}

              {betaCase === '3.8' && (
                <div>
                  <div className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    β = 3.8 (&gt; 1) // WEAR-OUT — CONVEYOR BRAKE LININGS (η =
                    5000h)
                  </div>
                  <div className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">
                    {isAr
                      ? 'تآكل مرتبط بالعمر: هنا فقط تنجح الصيانة بالزمن (Time-Based PM)!'
                      : 'Age-Related Wear-Out: Only Here Does Time-Based PM Succeed!'}
                  </div>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    {isAr
                      ? 'معدل الفشل يرتفع حتمياً مع العمر (63.2% يفشلون عند العمر المميز η = 5000 ساعة). التكتيك: استبدال مجدول قبل الجرف الحتمي.'
                      : 'Failure rate rises sharply with age (63.2% fail by η = 5000 hrs). Tactic: scheduled replacement before the wear-out cliff.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}
