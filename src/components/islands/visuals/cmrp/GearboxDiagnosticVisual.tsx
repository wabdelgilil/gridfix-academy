import { useId, useState } from 'react';

interface GearboxDiagnosticVisualProps {
  lang?: 'ar' | 'en';
}

type DiagMode = 'ultrasound' | 'oil' | 'vibration' | 'thermography';

function createGearPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  teeth: number
) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.48;
    const a3 = a0 + step * 0.68;
    pts.push(
      `${i === 0 ? 'M' : 'L'} ${(cx + Math.cos(a0) * innerR).toFixed(1)} ${(cy + Math.sin(a0) * innerR).toFixed(1)}`
    );
    pts.push(
      `L ${(cx + Math.cos(a1) * outerR).toFixed(1)} ${(cy + Math.sin(a1) * outerR).toFixed(1)}`
    );
    pts.push(
      `L ${(cx + Math.cos(a2) * outerR).toFixed(1)} ${(cy + Math.sin(a2) * outerR).toFixed(1)}`
    );
    pts.push(
      `L ${(cx + Math.cos(a3) * innerR).toFixed(1)} ${(cy + Math.sin(a3) * innerR).toFixed(1)}`
    );
  }
  return pts.join(' ') + ' Z';
}

const BIG_GEAR = createGearPath(0, 0, 74, 60, 16);
const SMALL_GEAR = createGearPath(0, 0, 48, 36, 10);
const BIG_HOLES = [0, 60, 120, 180, 240, 300];
const SMALL_HOLES = [0, 90, 180, 270];
const COVER_BOLTS: [number, number][] = [
  [104, 40],
  [168, 40],
  [236, 40],
  [304, 40],
  [364, 40],
  [104, 218],
  [168, 218],
  [236, 218],
  [304, 218],
  [364, 218],
];

interface ModeMeta {
  labelAr: string;
  labelEn: string;
  metricTitle: string;
  metricVal: string;
  leadAr: string;
  leadEn: string;
  costAr: string;
  costEn: string;
  symptomAr: string;
  symptomEn: string;
  takeawayAr: string;
  takeawayEn: string;
  accent: string;
  stageBadgeAr: string;
  stageBadgeEn: string;
}

const MODES: Record<DiagMode, ModeMeta> = {
  ultrasound: {
    labelAr: '1. الموجات فوق الصوتية',
    labelEn: '1. Ultrasound',
    metricTitle: 'EMISSION',
    metricVal: '38 dBµV',
    leadAr: 'شهور إلى أسابيع',
    leadEn: 'Months to weeks',
    costAr: '1× (تزييت دقيق)',
    costEn: '1× (precision lube)',
    symptomAr:
      'احتكاك ميكروسكوبي عند نقطة تلامس الأسنان وكراسي المحامل قبل أي اهتزاز.',
    symptomEn:
      'Microscopic friction at gear mesh and bearing races before vibration rises.',
    takeawayAr:
      'أول إنذار عند النقطة P: يلتقط نقص التزييت وعيوب الاحتكاك بدقة قبل تشوّه سطح الترس.',
    takeawayEn:
      'Earliest Point P trigger: flags lubrication starvation before tooth geometry wears.',
    accent: '#0284c7',
    stageBadgeAr: 'الأكثر تبكيراً — عند P',
    stageBadgeEn: 'Earliest — At Point P',
  },
  oil: {
    labelAr: '2. تحليل الزيت والبرادة',
    labelEn: '2. Oil Analysis',
    metricTitle: 'IRON DEBRIS',
    metricVal: 'Fe 18 ppm',
    leadAr: 'أسابيع إلى أشهر',
    leadEn: 'Weeks to months',
    costAr: '2×–5× (فحص وتخطيط)',
    costEn: '2×–5× (planned swap)',
    symptomAr: 'انفصال رقائق حديدية دقيقة من سطح الأسنان داخل حوض الزيت.',
    symptomEn:
      'Fine iron wear flakes shed from tooth flanks into the oil sump.',
    takeawayAr:
      'في صناديق التروس الكبيرة، يسبق تحليل برادة الزيت الاهتزاز لأن التآكل يظهر مجهرياً قبل اهتزاز الهيكل.',
    takeawayEn:
      'In heavy gearboxes, wear debris analysis beats vibration because microscopic flakes detach before casing vibration rises.',
    accent: '#059669',
    stageBadgeAr: 'مبكر جداً في التروس',
    stageBadgeEn: 'Very Early for Gears',
  },
  vibration: {
    labelAr: '3. تحليل الاهتزازات',
    labelEn: '3. Vibration',
    metricTitle: 'GMF PEAK',
    metricVal: '4.6 mm/s',
    leadAr: 'أسابيع',
    leadEn: 'Weeks',
    costAr: '3× (توقف مخطط)',
    costEn: '3× (planned outage)',
    symptomAr:
      'ظهور تردد تعشيق التروس (GMF) وجوانب تعديل بسبب نقر الأسنان أو عدم المحاذاة.',
    symptomEn:
      'Elevated gear mesh frequency (GMF) sidebands from tooth pitting or misalignment.',
    takeawayAr:
      'يرصد تشوه الحركة الديناميكية وتآكل المحامل بدقة عالية، ويكمّل نتائج تحليل الزيت.',
    takeawayEn:
      'Pinpoints dynamic tooth impacts, shaft misalignment, and bearing defects accurately.',
    accent: '#1482DB',
    stageBadgeAr: 'منتصف النافذة — آمن',
    stageBadgeEn: 'Mid Window — Safe',
  },
  thermography: {
    labelAr: '4. التصوير الحراري',
    labelEn: '4. Thermography',
    metricTitle: 'MAX SPOT',
    metricVal: '104.2 °C',
    leadAr: 'أيام إلى ساعات',
    leadEn: 'Days to hours',
    costAr: '10×–30× (إصلاح عاجل)',
    costEn: '10×–30× (urgent fix)',
    symptomAr:
      'نقطة ساخنة شديدة عند منطقة التعشيق والمحمل الخلفي بسبب الاحتكاك المتقدم.',
    symptomEn:
      'Intense hot spot at mesh interface and bearing cap from advanced sliding friction.',
    takeawayAr:
      'كشف متأخر على منحنى P-F: يثبت وجود مشكلة حرارية وشيكة لكنه يترك مهلة تخطيط قصيرة جداً.',
    takeawayEn:
      'Late P-F warning: confirms severe friction heat, leaving a very short planning window.',
    accent: '#dc2626',
    stageBadgeAr: 'متأخر — قرب F',
    stageBadgeEn: 'Late — Near Point F',
  },
};

const MODE_ORDER: DiagMode[] = [
  'ultrasound',
  'oil',
  'vibration',
  'thermography',
];

export default function GearboxDiagnosticVisual({
  lang = 'ar',
}: GearboxDiagnosticVisualProps) {
  const [mode, setMode] = useState<DiagMode>('ultrasound');
  const isAr = lang === 'ar';
  const m = MODES[mode];

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const casingId = `${uid}-casing`;
  const steelId = `${uid}-steel`;
  const shaftId = `${uid}-shaft`;
  const oilId = `${uid}-oil`;
  const brassId = `${uid}-brass`;
  const flirId = `${uid}-flir`;
  const ironbowId = `${uid}-ironbow`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: رؤية كيف ترصد كل تقنية CBM عرضاً فيزيائياً مختلفاً داخل صندوق التروس الصناعي GBX-201.'
          : 'Learning objective: See how each CBM technique detects a distinct physical symptom inside industrial gearbox GBX-201.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Technique tabs */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {MODE_ORDER.map((k) => {
            const item = MODES[k];
            const active = mode === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setMode(k)}
                className={`cursor-pointer rounded-md border px-2.5 py-2 text-xs font-bold transition motion-reduce:transition-none ${
                  active
                    ? 'border-transparent text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
                style={active ? { backgroundColor: item.accent } : undefined}
              >
                {isAr ? item.labelAr : item.labelEn}
              </button>
            );
          })}
        </div>

        {/* Main grid */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* 3D Cutaway Gearbox Canvas */}
          <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-2.5 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-8">
            <svg
              viewBox="0 0 580 264"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'مقطع ثلاثي الأبعاد لصندوق تروس صناعي GBX-201 مع نقاط القياس التنبؤية'
                  : '3D cutaway industrial gearbox GBX-201 showing CBM diagnostic sensor locations'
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
                <linearGradient id={casingId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="30%" stopColor="#64748b" />
                  <stop offset="85%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient
                  id={steelId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#f1f5f9" />
                  <stop offset="42%" stopColor="#94a3b8" />
                  <stop offset="78%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id={shaftId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="35%" stopColor="#cbd5e1" />
                  <stop offset="70%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id={oilId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.68" />
                  <stop offset="28%" stopColor="#f59e0b" stopOpacity="0.78" />
                  <stop offset="100%" stopColor="#92400e" stopOpacity="0.94" />
                </linearGradient>
                <linearGradient id={brassId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fde68a" />
                  <stop offset="55%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#78350f" />
                </linearGradient>
                <radialGradient id={flirId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fcfdbf" stopOpacity="0.92" />
                  <stop offset="35%" stopColor="#fe9f6d" stopOpacity="0.72" />
                  <stop offset="68%" stopColor="#de4968" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#1b0c41" stopOpacity="0" />
                </radialGradient>
                <linearGradient
                  id={ironbowId}
                  x1="0%"
                  y1="100%"
                  x2="0%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#1b0c41" />
                  <stop offset="35%" stopColor="#721f81" />
                  <stop offset="70%" stopColor="#f1605d" />
                  <stop offset="100%" stopColor="#fcfdbf" />
                </linearGradient>
              </defs>

              <rect width="580" height="264" fill={`url(#${gridId})`} rx="6" />

              {/* Ground shadow & beveled steel skid baseplate */}
              <ellipse
                cx="236"
                cy="244"
                rx="192"
                ry="8"
                fill="rgba(15,23,42,0.22)"
              />
              <rect
                x="52"
                y="224"
                width="368"
                height="15"
                rx="2"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <line
                x1="56"
                y1="226.5"
                x2="416"
                y2="226.5"
                stroke="rgba(255,255,255,0.36)"
                strokeWidth="1"
              />
              {[72, 174, 296, 396].map((bx) => (
                <rect
                  key={bx}
                  x={bx}
                  y="229"
                  width="10"
                  height="6"
                  rx="1"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
              ))}

              {/* Input / Output rotating shafts (output stops cleanly at x=416, 12px from card) */}
              <rect
                x="28"
                y="122"
                width="74"
                height="14"
                rx="2"
                fill={`url(#${shaftId})`}
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              <rect
                x="368"
                y="122"
                width="48"
                height="14"
                rx="2"
                fill={`url(#${shaftId})`}
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              {/* Shaft keyway cue */}
              <rect
                x="34"
                y="124"
                width="26"
                height="3"
                rx="0.8"
                fill="#0f172a"
                opacity="0.65"
              />
              <rect
                x="392"
                y="124"
                width="18"
                height="3"
                rx="0.8"
                fill="#0f172a"
                opacity="0.65"
              />

              {/* Cast-iron gearbox outer housing shell with stiffening ribs */}
              <rect
                x="96"
                y="34"
                width="278"
                height="190"
                rx="10"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              {/* Top specular chamfer lip */}
              <line
                x1="106"
                y1="37"
                x2="364"
                y2="37"
                stroke="rgba(255,255,255,0.42)"
                strokeWidth="1.2"
              />

              {/* Input / Output bearing caps & dark nitrile lip seals */}
              <rect
                x="84"
                y="108"
                width="14"
                height="42"
                rx="2"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <rect
                x="79"
                y="118"
                width="5"
                height="22"
                rx="1"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="1"
              />
              <rect
                x="372"
                y="108"
                width="14"
                height="42"
                rx="2"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <rect
                x="386"
                y="118"
                width="5"
                height="22"
                rx="1"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="1"
              />

              {/* Cutaway window cavity */}
              <rect
                x="108"
                y="46"
                width="254"
                height="166"
                rx="6"
                fill="#0f172a"
                stroke="#475569"
                strokeWidth="1.4"
              />

              {/* Perimeter hex cover bolts */}
              {COVER_BOLTS.map(([bx, by]) => (
                <g key={`${bx}-${by}`}>
                  <circle
                    cx={bx}
                    cy={by}
                    r="3.2"
                    fill="#e2e8f0"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                  <circle cx={bx} cy={by} r="1.1" fill="#475569" />
                </g>
              ))}

              {/* Oil sump bath with translucent amber gradient & curved meniscus */}
              <rect
                x="110"
                y="168"
                width="250"
                height="42"
                rx="3"
                fill={`url(#${oilId})`}
              />
              <path
                d="M 110 168 Q 172 164 235 168 T 360 168"
                fill="none"
                stroke="#fef08a"
                strokeWidth="1.4"
                opacity="0.7"
              />

              {/* Oil sight-glass gauge on right housing wall */}
              <rect
                x="363"
                y="156"
                width="8"
                height="24"
                rx="2"
                fill="#1e293b"
                stroke="#cbd5e1"
                strokeWidth="0.9"
              />
              <rect
                x="364.5"
                y="168"
                width="5"
                height="10.5"
                rx="1"
                fill="#f59e0b"
              />

              {/* Magnetic drain plug on bottom-left corner */}
              <rect
                x="116"
                y="214"
                width="16"
                height="8"
                rx="1.2"
                fill={mode === 'oil' ? '#059669' : '#64748b'}
                stroke="#0f172a"
                strokeWidth="1.1"
              />

              {/* Metal wear debris flakes visible in oil analysis mode */}
              {mode === 'oil' && (
                <g fill="#fef08a">
                  {[
                    [138, 184],
                    [156, 194],
                    [198, 186],
                    [224, 196],
                    [246, 180],
                    [268, 192],
                    [292, 185],
                    [318, 196],
                    [336, 182],
                    [126, 204],
                  ].map(([fx, fy]) => (
                    <circle key={`${fx}-${fy}`} cx={fx} cy={fy} r="2.2" />
                  ))}
                </g>
              )}

              {/* Counter-rotating machined spur gears with lightening holes */}
              <g transform="translate(194, 129)">
                <g
                  style={{
                    transformBox: 'view-box',
                    transformOrigin: '0px 0px',
                    animation: 'spin 12s linear infinite',
                  }}
                >
                  <path
                    d={BIG_GEAR}
                    fill={`url(#${steelId})`}
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="44"
                    fill="#1e293b"
                    stroke="#94a3b8"
                    strokeWidth="1.3"
                  />
                  {BIG_HOLES.map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <circle
                        key={`bh-${deg}`}
                        cx={Math.cos(rad) * 29}
                        cy={Math.sin(rad) * 29}
                        r="7"
                        fill="#0f172a"
                        stroke="#475569"
                        strokeWidth="1.1"
                      />
                    );
                  })}
                  <circle
                    cx="0"
                    cy="0"
                    r="15"
                    fill="#334155"
                    stroke="#e2e8f0"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="-3"
                    y="-17"
                    width="6"
                    height="5"
                    rx="0.8"
                    fill="#0f172a"
                  />
                </g>
              </g>

              <g transform="translate(301, 129)">
                <g
                  style={{
                    transformBox: 'view-box',
                    transformOrigin: '0px 0px',
                    animation: 'spin 7.5s linear infinite reverse',
                  }}
                >
                  <path
                    d={SMALL_GEAR}
                    fill={`url(#${steelId})`}
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="23"
                    fill="#1e293b"
                    stroke="#94a3b8"
                    strokeWidth="1.3"
                  />
                  {SMALL_HOLES.map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <circle
                        key={`sh-${deg}`}
                        cx={Math.cos(rad) * 14.5}
                        cy={Math.sin(rad) * 14.5}
                        r="3.8"
                        fill="#0f172a"
                        stroke="#475569"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <circle
                    cx="0"
                    cy="0"
                    r="9.5"
                    fill="#334155"
                    stroke="#e2e8f0"
                    strokeWidth="1.3"
                  />
                </g>
              </g>

              {/* Brass oil sampling valve on bottom right */}
              <rect
                x="374"
                y="186"
                width="20"
                height="9"
                rx="1.5"
                fill={`url(#${brassId})`}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <rect
                x="390"
                y="179"
                width="5.5"
                height="18"
                rx="1"
                fill={mode === 'oil' ? '#059669' : '#334155'}
                stroke="#0f172a"
                strokeWidth="1.2"
              />

              {/* Mode-specific 3D sensor probes */}
              {mode === 'ultrasound' && (
                <g>
                  <circle
                    cx="256"
                    cy="129"
                    r="18"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx="256"
                    cy="129"
                    r="30"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                    opacity="0.85"
                  />
                  {/* Tapered waveguide steel probe tip */}
                  <polygon
                    points="253,34 259,34 257,108 255,108"
                    fill="#cbd5e1"
                    stroke="#0284c7"
                    strokeWidth="1"
                  />
                  <rect
                    x="247"
                    y="12"
                    width="18"
                    height="22"
                    rx="3"
                    fill="#0284c7"
                    stroke="#0f172a"
                    strokeWidth="1.3"
                  />
                  <rect
                    x="251"
                    y="16"
                    width="10"
                    height="5"
                    rx="1"
                    fill="#bae6fd"
                  />
                </g>
              )}

              {mode === 'oil' && (
                <g>
                  {/* Golden sample stream from brass valve into glass bottle */}
                  <path
                    d="M 393 197 L 399 205"
                    stroke="#fbbf24"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  {/* Clear glass bottle with cap collar & settling iron flakes */}
                  <rect
                    x="394"
                    y="200"
                    width="16"
                    height="4"
                    rx="1"
                    fill="#059669"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  <rect
                    x="391"
                    y="204"
                    width="22"
                    height="26"
                    rx="3"
                    fill="#f8fafc"
                    fillOpacity="0.45"
                    stroke="#059669"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="392.5"
                    y="212"
                    width="19"
                    height="16.5"
                    rx="2"
                    fill="#f59e0b"
                    fillOpacity="0.82"
                  />
                  <circle cx="399" cy="222" r="1.6" fill="#fef08a" />
                  <circle cx="406" cy="225" r="1.4" fill="#fef08a" />
                </g>
              )}

              {mode === 'vibration' && (
                <g>
                  {/* Hex piezoelectric accelerometer stud on bearing cap */}
                  <rect
                    x="84"
                    y="94"
                    width="14"
                    height="14"
                    rx="2"
                    fill="#1482DB"
                    stroke="#0f172a"
                    strokeWidth="1.3"
                  />
                  {/* Shielded coaxial cable arc leading to FFT badge */}
                  <path
                    d="M 91 94 Q 91 66 116 64"
                    fill="none"
                    stroke="#1482DB"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <rect
                    x="116"
                    y="48"
                    width="96"
                    height="30"
                    rx="4"
                    fill="#0f172a"
                    stroke="#1482DB"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M 122 70 L 132 70 L 136 58 L 141 70 L 156 70 L 161 52 L 166 70 L 180 70 L 184 61 L 189 70 L 204 70"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}

              {mode === 'thermography' && (
                <g>
                  {/* IR camera dashed scan cone */}
                  <polygon
                    points="38,54 218,74 224,186"
                    fill="#f97316"
                    fillOpacity="0.08"
                    stroke="#dc2626"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />
                  {/* Ironbow heatmap over gear mesh interface */}
                  <circle cx="256" cy="129" r="76" fill={`url(#${flirId})`} />
                  {/* Vertical Ironbow legend scale */}
                  <rect
                    x="394"
                    y="46"
                    width="13"
                    height="118"
                    rx="2"
                    fill={`url(#${ironbowId})`}
                    stroke="#475569"
                    strokeWidth="1"
                  />
                  <text
                    x="400.5"
                    y="40"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="monospace"
                    fill="#334155"
                    fontWeight="700"
                  >
                    115°
                  </text>
                  <text
                    x="400.5"
                    y="175"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="monospace"
                    fill="#334155"
                    fontWeight="700"
                  >
                    30°
                  </text>
                </g>
              )}

              {/* Label tags */}
              <text
                x="102"
                y="24"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
                fill="#334155"
              >
                GBX-201 • 1.6:1 RATIO
              </text>

              {/* Right compact dark readout */}
              <g transform="translate(428, 42)">
                <rect
                  x="0"
                  y="0"
                  width="136"
                  height="168"
                  rx="8"
                  fill="#0f172a"
                  stroke={m.accent}
                  strokeWidth="2"
                />
                <text
                  x="68"
                  y="24"
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill="#94a3b8"
                >
                  {m.metricTitle}
                </text>
                <text
                  x="68"
                  y="54"
                  textAnchor="middle"
                  fontSize="17"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill={m.accent}
                >
                  {m.metricVal}
                </text>
                <line
                  x1="14"
                  y1="68"
                  x2="122"
                  y2="68"
                  stroke="#334155"
                  strokeWidth="1"
                />
                <text
                  x="68"
                  y="90"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fill="#94a3b8"
                >
                  ACTIVE SENSOR
                </text>
                <text
                  x="68"
                  y="108"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill="#e2e8f0"
                >
                  {mode.toUpperCase()}
                </text>
                <rect
                  x="12"
                  y="128"
                  width="112"
                  height="26"
                  rx="4"
                  fill={m.accent}
                />
                <text
                  x="68"
                  y="145"
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {mode === 'thermography'
                    ? 'LATE WARNING'
                    : mode === 'vibration'
                      ? 'SAFE WINDOW'
                      : 'EARLY POINT P'}
                </text>
              </g>
            </svg>
          </div>

          {/* Diagnostic explanation cards */}
          <div className="space-y-3 lg:col-span-4">
            <div
              className="rounded-lg border-s-4 bg-white/90 p-4 dark:bg-slate-800/80"
              style={{ borderInlineStartColor: m.accent }}
            >
              <span
                className="inline-block rounded px-2 py-0.5 text-[10px] font-bold text-white"
                style={{ backgroundColor: m.accent }}
              >
                {isAr ? m.stageBadgeAr : m.stageBadgeEn}
              </span>
              <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                {isAr ? m.labelAr : m.labelEn}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {isAr ? m.symptomAr : m.symptomEn}
              </p>
              <p className="mt-2 border-t border-slate-200 pt-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200">
                {isAr ? m.takeawayAr : m.takeawayEn}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-slate-300 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-800/70">
                <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  {isAr ? 'مهلة التخطيط' : 'Lead Time'}
                </div>
                <div className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? m.leadAr : m.leadEn}
                </div>
              </div>
              <div className="rounded-lg border border-slate-300 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-800/70">
                <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  {isAr ? 'مضاعف التكلفة' : 'Cost Level'}
                </div>
                <div
                  className="mt-1 text-xs font-bold"
                  style={{ color: m.accent }}
                >
                  {isAr ? m.costAr : m.costEn}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
