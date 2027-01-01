import { useId, useState } from 'react';

interface OeeSixLossesMatrixVisualProps {
  lang?: 'ar' | 'en';
}

type LossFactor = 'availability' | 'performance' | 'quality';
type FilterOption = 'all' | LossFactor;

interface LossItem {
  id:
    | 'breakdowns'
    | 'setup'
    | 'minor-stops'
    | 'reduced-speed'
    | 'startup-rejects'
    | 'production-rejects';
  num: number;
  factor: LossFactor;
  factorAr: string;
  factorEn: string;
  titleAr: string;
  titleEn: string;
  severity: number; // 1-5 typical hidden waste intensity
  triggerCode: string;
  ownerAr: string;
  ownerEn: string;
  symptomAr: string;
  symptomEn: string;
  remedyAr: string;
  remedyEn: string;
  bucketAr: string;
  bucketEn: string;
}

const SIX_LOSSES: LossItem[] = [
  {
    id: 'breakdowns',
    num: 1,
    factor: 'availability',
    factorAr: 'الإتاحة (A)',
    factorEn: 'Availability (A)',
    titleAr: 'الأعطال المفاجئة',
    titleEn: 'Breakdowns',
    severity: 5,
    triggerCode: '> 5 min',
    ownerAr: 'الصيانة + الموثوقية',
    ownerEn: 'Maintenance & Reliability',
    symptomAr:
      'كسر عمود دوران، احتراق محرك، أو تلف محمل يوقف الخط أكثر من 5 دقائق.',
    symptomEn:
      'Broken shaft, burned stator, or seized bearing halting the line over 5 minutes.',
    remedyAr:
      'المراقبة المشروطة (CBM)، الصيانة المرتكزة على الموثوقية (RCM)، والتحليل الجذري (RCA).',
    remedyEn:
      'Condition-Based Maintenance (CBM), RCM tactics, and formal Root Cause Analysis (RCA).',
    bucketAr: 'وقت التوقف غير المخطط',
    bucketEn: 'Unplanned Downtime',
  },
  {
    id: 'setup',
    num: 2,
    factor: 'availability',
    factorAr: 'الإتاحة (A)',
    factorEn: 'Availability (A)',
    titleAr: 'أزمنة الضبط والتبديل',
    titleEn: 'Setup & Adjustments',
    severity: 4,
    triggerCode: 'SMED',
    ownerAr: 'الإنتاج + الصيانة (مشترك)',
    ownerEn: 'Operations + Maintenance',
    symptomAr:
      'تغيير قوالب الحقن، تبديل مقاسات التعبئة، أو تنظيف وتطهير بين الدفعات.',
    symptomEn:
      'Mold swaps, package size changeovers, or sanitization cycles between product runs.',
    remedyAr:
      'تطبيق تقنية SMED لتحويل الخطوات الداخلية إلى خارجية قبل إيقاف الماكينة.',
    remedyEn:
      'Apply SMED to shift internal setup tasks to external preparation before stopping.',
    bucketAr: 'وقت التوقف المخطط للتجهيز',
    bucketEn: 'Changeover Downtime',
  },
  {
    id: 'minor-stops',
    num: 3,
    factor: 'performance',
    factorAr: 'الأداء (P)',
    factorEn: 'Performance (P)',
    titleAr: 'التوقفات الدقيقة',
    titleEn: 'Idling & Minor Stops',
    severity: 5,
    triggerCode: '< 5 min',
    ownerAr: 'التشغيل (الصيانة الذاتية)',
    ownerEn: 'Operations (Autonomous TPM)',
    symptomAr:
      'انحشار كرتون 20 ثانية أو توقف حساس عابر يزيله المشغّل دون تدوينه.',
    symptomEn:
      '20-second carton jams or tripped photo-eyes cleared by hand and never logged.',
    remedyAr:
      'رصد آلي عبر PLC/SCADA، تنظيف دوري، وضبط أدلة الانزلاق ومنع التلوث.',
    remedyEn:
      'Automated PLC/SCADA event logging, cleaning, guide-rail alignment, and contamination control.',
    bucketAr: 'فقدان السرعة اللحظي',
    bucketEn: 'Micro-stop Loss',
  },
  {
    id: 'reduced-speed',
    num: 4,
    factor: 'performance',
    factorAr: 'الأداء (P)',
    factorEn: 'Performance (P)',
    titleAr: 'انخفاض السرعة',
    titleEn: 'Reduced Speed',
    severity: 4,
    triggerCode: '1.6 / 2.0',
    ownerAr: 'الإنتاج + الهندسة',
    ownerEn: 'Operations & Engineering',
    symptomAr: 'تخفيض سرعة السير من 2.0 إلى 1.6 قطعة/دقيقة خوفاً من حدوث أعطال.',
    symptomEn:
      'Throttling conveyor speed from 2.0 to 1.6 parts/min to avoid nuisance trips.',
    remedyAr:
      'تثبيت نقطة التشغيل القياسية (Centerlining) ومعالجة السبب الميكانيكي للاهتزاز.',
    remedyEn:
      'Centerlining standard speed parameters and fixing the underlying mechanical constraint.',
    bucketAr: 'زمن الدورة البطيء',
    bucketEn: 'Slow Cycle Loss',
  },
  {
    id: 'startup-rejects',
    num: 5,
    factor: 'quality',
    factorAr: 'الجودة (Q)',
    factorEn: 'Quality (Q)',
    titleAr: 'خردة بدء التشغيل',
    titleEn: 'Startup Rejects',
    severity: 3,
    triggerCode: 'Warm-up',
    ownerAr: 'الجودة + الإنتاج',
    ownerEn: 'Quality & Operations',
    symptomAr:
      'عبوات غير ملحومة أو قطع مشوهة تُنتج قبل وصول السخان لدرجة الاستقرار.',
    symptomEn:
      'Unsealed packs or warped parts produced before heater zones reach thermal equilibrium.',
    remedyAr:
      'توحيد إجراءات بدء التشغيل، التسخين المسبق الآلي، ونقاط تحقق قبل الإطلاق.',
    remedyEn:
      'Standardized startup SOPs, automated pre-heating, and first-piece verification gates.',
    bucketAr: 'خسائر الإحماء والتحويل',
    bucketEn: 'Startup Yield Loss',
  },
  {
    id: 'production-rejects',
    num: 6,
    factor: 'quality',
    factorAr: 'الجودة (Q)',
    factorEn: 'Quality (Q)',
    titleAr: 'عيوب الإنتاج',
    titleEn: 'Production Rejects',
    severity: 4,
    triggerCode: 'SPC / FPY',
    ownerAr: 'الجودة + الصيانة',
    ownerEn: 'Quality & Maintenance',
    symptomAr:
      'تلف مستمر أو إعادة تشغيل (Rework) بسبب قالب متآكل أو حساس وزن غير معايَر.',
    symptomEn:
      'Ongoing scrap or rework from worn tooling, drifting sensors, or loose sealing jaws.',
    remedyAr:
      'الضبط الإحصائي للجودة (SPC)، منع الخطأ (Poka-Yoke)، ومعايرة وقائية للمعدات.',
    remedyEn:
      'Statistical Process Control (SPC), Poka-Yoke error-proofing, and scheduled calibration.',
    bucketAr: 'خسائر المعيب وإعادة التشغيل',
    bucketEn: 'Defect & Rework Loss',
  },
];

const FACTOR_META: Record<
  LossFactor,
  {
    barBg: string;
    activeRing: string;
    badge: string;
    filterActive: string;
    accentHex: string;
    labelAr: string;
    labelEn: string;
    shortAr: string;
    shortEn: string;
  }
> = {
  availability: {
    barBg: 'bg-sky-600',
    activeRing:
      'ring-2 ring-sky-600 border-sky-600 bg-sky-50/90 dark:bg-sky-950/40',
    badge: 'bg-sky-100 text-sky-900 dark:bg-sky-900/70 dark:text-sky-200',
    filterActive: 'bg-sky-600 text-white border-sky-600 shadow-sm',
    accentHex: '#0284c7',
    labelAr: 'الإتاحة A',
    labelEn: 'Availability A',
    shortAr: 'A',
    shortEn: 'A',
  },
  performance: {
    barBg: 'bg-amber-600',
    activeRing:
      'ring-2 ring-amber-600 border-amber-600 bg-amber-50/90 dark:bg-amber-950/40',
    badge:
      'bg-amber-100 text-amber-900 dark:bg-amber-900/70 dark:text-amber-200',
    filterActive: 'bg-amber-600 text-white border-amber-600 shadow-sm',
    accentHex: '#d97706',
    labelAr: 'الأداء P',
    labelEn: 'Performance P',
    shortAr: 'P',
    shortEn: 'P',
  },
  quality: {
    barBg: 'bg-rose-600',
    activeRing:
      'ring-2 ring-rose-600 border-rose-600 bg-rose-50/90 dark:bg-rose-950/40',
    badge: 'bg-rose-100 text-rose-900 dark:bg-rose-900/70 dark:text-rose-200',
    filterActive: 'bg-rose-600 text-white border-rose-600 shadow-sm',
    accentHex: '#e11d48',
    labelAr: 'الجودة Q',
    labelEn: 'Quality Q',
    shortAr: 'Q',
    shortEn: 'Q',
  },
};

function LossSceneSvg({
  id,
  uid,
  isActive,
}: {
  id: LossItem['id'];
  uid: string;
  isActive: boolean;
}) {
  const steelV = `${uid}-steelV`;
  const steelH = `${uid}-steelH`;
  const motorGrad = `${uid}-motor`;
  const sceneBg = `${uid}-bg`;
  const redGrad = `${uid}-red`;
  const amberGrad = `${uid}-amber`;
  const emeraldGrad = `${uid}-emerald`;
  const chuteGrad = `${uid}-chute`;
  const cartonGrad = `${uid}-carton`;
  const rampGrad = `${uid}-ramp`;

  return (
    <svg
      viewBox="0 0 120 66"
      className={`h-16 w-full rounded-md border transition-colors motion-reduce:transition-none ${
        isActive
          ? 'border-slate-300 dark:border-slate-600'
          : 'border-slate-200 dark:border-slate-700/80'
      }`}
      style={{ direction: 'ltr' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={sceneBg} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id={steelV} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="32%" stopColor="#94a3b8" />
          <stop offset="68%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id={steelH} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="42%" stopColor="#e2e8f0" />
          <stop offset="78%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={motorGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="28%" stopColor="#64748b" />
          <stop offset="72%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={redGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <linearGradient id={amberGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fcd34d" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id={emeraldGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={chuteGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbcfe8" />
          <stop offset="100%" stopColor="#f472b6" />
        </linearGradient>
        <linearGradient id={cartonGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="55%" stopColor="#d9a05b" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
        <linearGradient id={rampGrad} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="42%" stopColor="#f59e0b" />
          <stop offset="68%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      {/* Subtle blueprint card background */}
      <rect x="0" y="0" width="120" height="66" fill={`url(#${sceneBg})`} />
      <g stroke="#cbd5e1" strokeWidth="0.5" opacity="0.55">
        <line x1="0" y1="16" x2="120" y2="16" />
        <line x1="0" y1="32" x2="120" y2="32" />
        <line x1="0" y1="48" x2="120" y2="48" />
        <line x1="30" y1="0" x2="30" y2="66" />
        <line x1="60" y1="0" x2="60" y2="66" />
        <line x1="90" y1="0" x2="90" y2="66" />
      </g>

      {id === 'breakdowns' && (
        <g>
          {/* Steel skid base */}
          <rect
            x="10"
            y="50"
            width="100"
            height="6"
            rx="1"
            fill="#334155"
            stroke="#1e293b"
            strokeWidth="0.7"
          />
          <rect x="16" y="46" width="8" height="4" fill="#475569" />
          <rect x="44" y="46" width="8" height="4" fill="#475569" />
          <rect x="92" y="44" width="10" height="6" fill="#475569" />

          {/* Ribbed motor body */}
          <rect
            x="12"
            y="22"
            width="42"
            height="24"
            rx="2.5"
            fill={`url(#${motorGrad})`}
            stroke="#0f172a"
            strokeWidth="0.8"
          />
          <path
            d="M12,24 C8,24 7,28 7,34 C7,40 8,44 12,44 Z"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="0.7"
          />
          {[26, 30, 34, 38, 42].map((y) => (
            <line
              key={y}
              x1="15"
              y1={y}
              x2="51"
              y2={y}
              stroke="#94a3b8"
              strokeWidth="0.7"
              opacity="0.55"
            />
          ))}
          {/* Terminal box + red fault LED */}
          <rect
            x="24"
            y="16"
            width="16"
            height="6"
            rx="1"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="0.6"
          />
          <circle cx="32" cy="19" r="1.8" fill="#ef4444" />

          {/* Drive shaft left half */}
          <rect
            x="54"
            y="30.5"
            width="18"
            height="7"
            fill={`url(#${steelV})`}
            stroke="#334155"
            strokeWidth="0.6"
          />
          {/* Jagged fracture end on left shaft */}
          <polygon
            points="72,30.5 75,32 72.5,34 74.5,36 72,37.5"
            fill="#1e293b"
          />

          {/* Drive shaft right half slightly drooped */}
          <g transform="rotate(8 90 34)">
            <rect
              x="76"
              y="30.5"
              width="14"
              height="7"
              fill={`url(#${steelV})`}
              stroke="#334155"
              strokeWidth="0.6"
            />
            <polygon
              points="76,30.5 74,32.2 76.5,34 74.5,35.8 76,37.5"
              fill="#b91c1c"
            />
          </g>

          {/* Coupling flange on right */}
          <rect
            x="90"
            y="25"
            width="12"
            height="19"
            rx="1.2"
            fill={`url(#${steelH})`}
            stroke="#334155"
            strokeWidth="0.7"
          />
          <circle cx="96" cy="29" r="1.1" fill="#0f172a" />
          <circle cx="96" cy="40" r="1.1" fill="#0f172a" />

          {/* Red lightning warning spark above shaft crack */}
          <path
            d="M74,8 L68,20 L74,20 L70,30 L82,17 L76,17 L80,8 Z"
            fill={`url(#${redGrad})`}
            stroke="#7f1d1d"
            strokeWidth="0.6"
          />
          {/* Small radial sparks */}
          <line
            x1="65"
            y1="26"
            x2="69"
            y2="29"
            stroke="#dc2626"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <line
            x1="84"
            y1="25"
            x2="80"
            y2="28"
            stroke="#dc2626"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Status badge */}
          <rect x="82" y="5" width="34" height="14.5" rx="2" fill="#991b1b" />
          <text
            x="99"
            y="15.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="#ffffff"
          >
            STOP
          </text>
        </g>
      )}

      {id === 'setup' && (
        <g>
          {/* Press bed base */}
          <rect
            x="10"
            y="49"
            width="60"
            height="7"
            rx="1"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="0.7"
          />
          {/* Guide pillars */}
          <rect
            x="14"
            y="14"
            width="4"
            height="35"
            fill={`url(#${steelH})`}
            stroke="#334155"
            strokeWidth="0.6"
          />
          <rect
            x="62"
            y="14"
            width="4"
            height="35"
            fill={`url(#${steelH})`}
            stroke="#334155"
            strokeWidth="0.6"
          />
          {/* Lower mold die */}
          <rect
            x="21"
            y="40"
            width="38"
            height="9"
            rx="1"
            fill={`url(#${steelV})`}
            stroke="#334155"
            strokeWidth="0.7"
          />
          <rect x="29" y="40" width="22" height="3.5" fill="#475569" />

          {/* Lifted upper mold plate */}
          <rect
            x="21"
            y="18"
            width="38"
            height="9"
            rx="1"
            fill={`url(#${steelV})`}
            stroke="#0284c7"
            strokeWidth="1"
          />
          <rect x="31" y="27" width="18" height="2.8" fill="#64748b" />
          {/* Upward lift arrow */}
          <line
            x1="40"
            y1="38"
            x2="40"
            y2="31"
            stroke="#0284c7"
            strokeWidth="1.4"
            strokeDasharray="2 1.5"
          />
          <polygon points="37,33 40,29 43,33" fill="#0284c7" />

          {/* Angled metallic wrench */}
          <g transform="rotate(-32 54 14)">
            <rect
              x="44"
              y="12"
              width="20"
              height="4"
              rx="1.5"
              fill={`url(#${steelV})`}
              stroke="#334155"
              strokeWidth="0.6"
            />
            <path
              d="M44,10.5 A4,4 0 1,0 44,17.5 L47,16 L45.2,14 L47,12 Z"
              fill="#cbd5e1"
              stroke="#334155"
              strokeWidth="0.6"
            />
          </g>

          {/* Stopwatch dial on right */}
          <rect x="92" y="9" width="6" height="4" rx="1" fill="#334155" />
          <line
            x1="95"
            y1="13"
            x2="95"
            y2="16"
            stroke="#334155"
            strokeWidth="2"
          />
          <circle
            cx="95"
            cy="33"
            r="17"
            fill="#0f172a"
            stroke="#64748b"
            strokeWidth="2"
          />
          <circle cx="95" cy="33" r="14" fill="#1e293b" />
          {/* Stopwatch elapsed arc */}
          <path
            d="M95,21 A12,12 0 0,1 106,38"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Hand */}
          <line
            x1="95"
            y1="33"
            x2="103"
            y2="26"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="95" cy="33" r="1.8" fill="#ffffff" />
          <rect x="76" y="51" width="38" height="13.5" rx="2" fill="#0369a1" />
          <text
            x="95"
            y="61"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="#e0f2fe"
          >
            SMED
          </text>
        </g>
      )}

      {id === 'minor-stops' && (
        <g>
          {/* Conveyor frame */}
          <rect
            x="8"
            y="45"
            width="104"
            height="7"
            rx="1.5"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="0.7"
          />
          {[16, 29, 42, 55, 68, 81, 94, 106].map((cx) => (
            <circle
              key={cx}
              cx={cx}
              cy="48.5"
              r="2.2"
              fill="#cbd5e1"
              stroke="#475569"
              strokeWidth="0.6"
            />
          ))}
          {/* Support legs */}
          <rect x="16" y="52" width="4" height="7" fill="#475569" />
          <rect x="100" y="52" width="4" height="7" fill="#475569" />

          {/* Photo-eye sensor emitter left */}
          <rect x="8" y="16" width="3" height="29" fill="#475569" />
          <rect
            x="10"
            y="22"
            width="9"
            height="8"
            rx="1.2"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="0.6"
          />
          <circle cx="17" cy="26" r="1.6" fill="#f59e0b" />

          {/* Photo-eye receiver right */}
          <rect x="109" y="16" width="3" height="29" fill="#475569" />
          <rect
            x="101"
            y="22"
            width="9"
            height="8"
            rx="1.2"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="0.6"
          />
          <circle cx="103" cy="26" r="1.6" fill="#ef4444" />

          {/* Sensor beam blocked by jammed box */}
          <line
            x1="19"
            y1="26"
            x2="51"
            y2="26"
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeDasharray="3 1.5"
          />
          <line
            x1="78"
            y1="26"
            x2="101"
            y2="26"
            stroke="#ef4444"
            strokeWidth="1"
            strokeDasharray="1.5 2.5"
            opacity="0.55"
          />

          {/* Normal carton trailing behind */}
          <rect
            x="24"
            y="30"
            width="18"
            height="15"
            rx="1"
            fill={`url(#${cartonGrad})`}
            stroke="#78350f"
            strokeWidth="0.7"
          />
          <line
            x1="24"
            y1="34"
            x2="42"
            y2="34"
            stroke="#92400e"
            strokeWidth="0.6"
          />

          {/* Jammed tilted carton breaking photo-eye beam */}
          <g transform="rotate(-12 62 34)">
            <rect
              x="51"
              y="22"
              width="21"
              height="21"
              rx="1"
              fill={`url(#${cartonGrad})`}
              stroke="#b45309"
              strokeWidth="1"
            />
            <line
              x1="51"
              y1="27"
              x2="72"
              y2="27"
              stroke="#92400e"
              strokeWidth="0.7"
            />
            <line
              x1="61.5"
              y1="22"
              x2="61.5"
              y2="27"
              stroke="#fef3c7"
              strokeWidth="1.5"
            />
          </g>

          {/* Guide stop bar */}
          <rect
            x="76"
            y="20"
            width="3"
            height="25"
            rx="0.5"
            fill="#64748b"
            stroke="#334155"
            strokeWidth="0.5"
          />

          {/* Beam break X mark */}
          <circle cx="80" cy="14" r="5" fill="#dc2626" />
          <path
            d="M78,12 L82,16 M82,12 L78,16"
            stroke="#ffffff"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      )}

      {id === 'reduced-speed' && (
        <g>
          {/* Outer metallic dial bezel */}
          <path
            d="M22,50 A38,38 0 0,1 98,50 Z"
            fill="#0f172a"
            stroke="#64748b"
            strokeWidth="2.5"
          />
          <path d="M26,50 A34,34 0 0,1 94,50 Z" fill="#1e293b" />

          {/* Lagging zone (amber) */}
          <path
            d="M31,48 A29,29 0 0,1 46,24"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="5"
          />
          {/* Sub-optimal mid zone (sky) */}
          <path
            d="M46,24 A29,29 0 0,1 74,24"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="5"
            opacity="0.55"
          />
          {/* Green rated target zone */}
          <path
            d="M74,24 A29,29 0 0,1 89,48"
            fill="none"
            stroke="#10b981"
            strokeWidth="5"
          />

          {/* Dashed speed loss gap indicator between needle and rated target */}
          <path
            d="M54,28 A22,22 0 0,1 80,41"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="1.2"
            strokeDasharray="2 1.8"
          />

          {/* Rated target pin triangle */}
          <polygon points="84,32 90,27 89,36" fill="#34d399" />

          {/* Minor tick marks */}
          {[
            [31, 48, 35, 48],
            [35, 34, 39, 36],
            [46, 24, 48, 28],
            [60, 20, 60, 24],
            [74, 24, 72, 28],
            [85, 34, 81, 36],
            [89, 48, 85, 48],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          ))}

          {/* Needle lagging well below rated green zone */}
          <line
            x1="60"
            y1="50"
            x2="45"
            y2="29"
            stroke="#f59e0b"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle
            cx="60"
            cy="50"
            r="4.2"
            fill="#cbd5e1"
            stroke="#0f172a"
            strokeWidth="1"
          />
          <circle cx="60" cy="50" r="1.5" fill="#0f172a" />

          {/* Bottom readout pills */}
          <rect x="6" y="51.5" width="30" height="13.5" rx="2" fill="#b45309" />
          <text
            x="21"
            y="61.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="#ffffff"
          >
            80%
          </text>
          <rect
            x="80"
            y="51.5"
            width="34"
            height="13.5"
            rx="2"
            fill="#047857"
          />
          <text
            x="97"
            y="61.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="#ffffff"
          >
            100%
          </text>
        </g>
      )}

      {id === 'startup-rejects' && (
        <g>
          {/* Equilibrium divider */}
          <line
            x1="67"
            y1="8"
            x2="67"
            y2="56"
            stroke="#64748b"
            strokeWidth="0.9"
            strokeDasharray="2.5 2"
          />
          {/* Target temperature setpoint line */}
          <line
            x1="10"
            y1="17"
            x2="112"
            y2="17"
            stroke="#10b981"
            strokeWidth="0.9"
            strokeDasharray="3 2"
          />

          {/* Baseline floor */}
          <line
            x1="8"
            y1="54"
            x2="112"
            y2="54"
            stroke="#475569"
            strokeWidth="1.2"
          />

          {/* Cool-to-hot ramp wave */}
          <path
            d="M10,49 C26,49 34,36 46,27 C56,19 64,17 74,17 L110,17"
            fill="none"
            stroke={`url(#${rampGrad})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* First 3 startup reject bottles (red X) */}
          {[19, 36, 53].map((x) => (
            <g key={x}>
              <rect
                x={x - 1.8}
                y="34"
                width="3.6"
                height="4"
                rx="0.5"
                fill="#991b1b"
              />
              <path
                d={`M${x - 4},38 L${x + 4},38 L${x + 5},41 L${x + 5},54 L${x - 5},54 L${x - 5},41 Z`}
                fill={`url(#${redGrad})`}
                stroke="#7f1d1d"
                strokeWidth="0.6"
              />
              <path
                d={`M${x - 2.4},43.5 L${x + 2.4},48.5 M${x + 2.4},43.5 L${x - 2.4},48.5`}
                stroke="#ffffff"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Good steady-state bottles (emerald check) */}
          {[78, 97].map((x) => (
            <g key={x}>
              <rect
                x={x - 1.8}
                y="34"
                width="3.6"
                height="4"
                rx="0.5"
                fill="#065f46"
              />
              <path
                d={`M${x - 4},38 L${x + 4},38 L${x + 5},41 L${x + 5},54 L${x - 5},54 L${x - 5},41 Z`}
                fill={`url(#${emeraldGrad})`}
                stroke="#064e3b"
                strokeWidth="0.6"
              />
              <path
                d={`M${x - 2.6},46.5 L${x - 0.5},48.7 L${x + 3},43.8`}
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}

          <rect x="70" y="2" width="46" height="13.5" rx="2" fill="#047857" />
          <text
            x="93"
            y="12"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="#ffffff"
          >
            STABLE
          </text>
        </g>
      )}

      {id === 'production-rejects' && (
        <g>
          {/* Overhead inspection gantry */}
          <rect x="8" y="6" width="104" height="3.5" fill="#475569" />
          {/* Vision inspection camera */}
          <rect
            x="44"
            y="9.5"
            width="16"
            height="10"
            rx="1.5"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="0.7"
          />
          <rect x="49" y="19.5" width="6" height="3" fill="#64748b" />
          <circle cx="56" cy="13.5" r="1.5" fill="#ef4444" />

          {/* Inspection scan beam cone */}
          <polygon
            points="49,22.5 55,22.5 64,37 40,37"
            fill="#f43f5e"
            opacity="0.18"
          />
          <line
            x1="49"
            y1="22.5"
            x2="40"
            y2="37"
            stroke="#e11d48"
            strokeWidth="0.7"
            strokeDasharray="2 1.5"
          />
          <line
            x1="55"
            y1="22.5"
            x2="64"
            y2="37"
            stroke="#e11d48"
            strokeWidth="0.7"
            strokeDasharray="2 1.5"
          />

          {/* Main conveyor line */}
          <rect
            x="8"
            y="37"
            width="62"
            height="5.5"
            rx="1"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="0.7"
          />
          {[14, 27, 40, 53, 64].map((cx) => (
            <circle key={cx} cx={cx} cy="39.8" r="1.5" fill="#cbd5e1" />
          ))}

          {/* Good part on conveyor */}
          <rect
            x="16"
            y="29"
            width="11"
            height="8"
            rx="1"
            fill={`url(#${emeraldGrad})`}
            stroke="#064e3b"
            strokeWidth="0.6"
          />

          {/* Deformed cracked part under camera */}
          <g transform="rotate(8 52 33)">
            <path
              d="M46,29 L57,29 L58,37 L46,37 Z"
              fill={`url(#${redGrad})`}
              stroke="#881337"
              strokeWidth="0.7"
            />
            <path
              d="M52,29 L50.5,33 L53,34.5 L51.5,37"
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.9"
            />
          </g>

          {/* Pink scrap chute */}
          <polygon
            points="66,39 98,55 98,59 63,42"
            fill={`url(#${chuteGrad})`}
            stroke="#be185d"
            strokeWidth="0.7"
          />

          {/* Scrap bin */}
          <path
            d="M84,48 L112,48 L109,60 L87,60 Z"
            fill="#fce7f3"
            stroke="#be185d"
            strokeWidth="1"
          />
          <rect x="82" y="46" width="32" height="2.8" rx="0.8" fill="#db2777" />

          {/* Falling & binned deformed parts */}
          <g transform="rotate(28 77 42)">
            <rect
              x="73"
              y="39"
              width="8"
              height="6"
              rx="0.8"
              fill="#e11d48"
              stroke="#881337"
              strokeWidth="0.5"
            />
            <line
              x1="77"
              y1="39"
              x2="76"
              y2="45"
              stroke="#fff"
              strokeWidth="0.8"
            />
          </g>
          <g transform="rotate(-18 98 54)">
            <rect
              x="93"
              y="51"
              width="9"
              height="6"
              rx="0.8"
              fill="#be123c"
              stroke="#881337"
              strokeWidth="0.5"
            />
          </g>
          <rect
            x="76"
            y="16"
            width="40"
            height="13.5"
            rx="2"
            fill="#fce7f3"
            stroke="#be185d"
            strokeWidth="0.7"
          />
          <text
            x="96"
            y="26"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            fill="#9d174d"
          >
            SCRAP
          </text>
        </g>
      )}
    </svg>
  );
}

export default function OeeSixLossesMatrixVisual({
  lang = 'ar',
}: OeeSixLossesMatrixVisualProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');

  const [filter, setFilter] = useState<FilterOption>('all');
  const [selectedId, setSelectedId] = useState<LossItem['id']>('minor-stops');
  const isAr = lang === 'ar';

  const visibleLosses =
    filter === 'all'
      ? SIX_LOSSES
      : SIX_LOSSES.filter((item) => item.factor === filter);

  const active =
    visibleLosses.find((item) => item.id === selectedId) ?? visibleLosses[0];
  const activeMeta = FACTOR_META[active.factor];

  const handleFilterChange = (next: FilterOption) => {
    setFilter(next);
    if (next !== 'all') {
      const currentMatches = SIX_LOSSES.some(
        (item) => item.id === selectedId && item.factor === next
      );
      if (!currentMatches) {
        const firstMatch = SIX_LOSSES.find((item) => item.factor === next);
        if (firstMatch) setSelectedId(firstMatch.id);
      }
    }
  };

  const filterButtons: {
    key: FilterOption;
    labelAr: string;
    labelEn: string;
    count: number;
    activeClass: string;
  }[] = [
    {
      key: 'all',
      labelAr: 'الكل',
      labelEn: 'All',
      count: SIX_LOSSES.length,
      activeClass: 'bg-slate-800 text-white border-slate-800 shadow-sm',
    },
    {
      key: 'availability',
      labelAr: FACTOR_META.availability.labelAr,
      labelEn: FACTOR_META.availability.labelEn,
      count: 2,
      activeClass: FACTOR_META.availability.filterActive,
    },
    {
      key: 'performance',
      labelAr: FACTOR_META.performance.labelAr,
      labelEn: FACTOR_META.performance.labelEn,
      count: 2,
      activeClass: FACTOR_META.performance.filterActive,
    },
    {
      key: 'quality',
      labelAr: FACTOR_META.quality.labelAr,
      labelEn: FACTOR_META.quality.labelEn,
      count: 2,
      activeClass: FACTOR_META.quality.filterActive,
    },
  ];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Objective Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'مصفوفة الخسائر الست الكبرى — الربط بعامل OEE والمشهد التشغيلي والعلاج'
            : 'Six Big Losses Matrix — Equipment Scenes, OEE Factor & TPM Remedy'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] text-slate-700 dark:text-slate-300"
        >
          Nakajima TPM
        </span>
      </div>

      <div className="bg-[#F7F5F0] p-4 dark:bg-slate-950/60 sm:p-5">
        {/* Interactive Factor Filter Bar */}
        <div
          className="mb-4 flex flex-wrap items-center gap-2"
          role="group"
          aria-label={
            isAr ? 'تصفية حسب عامل OEE' : 'Filter losses by OEE factor'
          }
        >
          {filterButtons.map((btn) => {
            const isSelected = filter === btn.key;
            return (
              <button
                key={btn.key}
                type="button"
                onClick={() => handleFilterChange(btn.key)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-bold transition-all motion-reduce:transition-none ${
                  isSelected
                    ? btn.activeClass
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500'
                }`}
              >
                <span>{isAr ? btn.labelAr : btn.labelEn}</span>
                <span
                  dir="ltr"
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {btn.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Visual Equipment-Scene Cards Grid */}
        <div
          className={`grid gap-3 ${
            visibleLosses.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
          }`}
        >
          {visibleLosses.map((loss) => {
            const meta = FACTOR_META[loss.factor];
            const isActive = loss.id === active.id;
            return (
              <button
                key={loss.id}
                type="button"
                onClick={() => setSelectedId(loss.id)}
                className={`group flex cursor-pointer flex-col rounded-lg border p-2.5 text-start transition-all motion-reduce:transition-none ${
                  isActive
                    ? meta.activeRing
                    : 'border-slate-300 bg-white hover:border-slate-400 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-500'
                }`}
              >
                {/* Custom SVG Equipment Scene */}
                <LossSceneSvg
                  id={loss.id}
                  uid={`${uid}-${loss.id}`}
                  isActive={isActive}
                />

                {/* Card Meta Row */}
                <div className="mt-2.5 flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      dir="ltr"
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none ${meta.badge}`}
                    >
                      #{loss.num}
                    </span>
                    <span
                      dir="ltr"
                      className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {loss.triggerCode}
                    </span>
                  </div>
                  <div
                    className="flex gap-0.5"
                    aria-label={`Severity ${loss.severity} of 5`}
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <span
                        key={i}
                        className={`h-2 w-2 rounded-sm ${
                          i < loss.severity
                            ? meta.barBg
                            : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Title & Bucket */}
                <div className="mt-2 text-xs font-extrabold text-slate-900 dark:text-slate-100">
                  {isAr ? loss.titleAr : loss.titleEn}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  {isAr ? loss.bucketAr : loss.bucketEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* High-Contrast Diagnostic Detail Panel */}
        <div className="mt-4 overflow-hidden rounded-lg border border-slate-700 bg-[#0f172a] text-slate-100">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                dir="ltr"
                className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold text-white ${activeMeta.barBg}`}
              >
                #{active.num}
              </span>
              <span className="text-sm font-extrabold text-white">
                {isAr ? active.titleAr : active.titleEn}
              </span>
            </div>
            <span
              dir="ltr"
              className="rounded border border-slate-600 bg-slate-800 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-200"
            >
              {active.triggerCode}
            </span>
          </div>

          {/* High-Contrast KPI Badge Row */}
          <div className="grid gap-2.5 border-b border-slate-700/80 bg-slate-900/70 px-4 py-3 sm:grid-cols-3">
            <div className="rounded-md border border-slate-700 bg-[#0f172a] px-3 py-2">
              <div className="text-[10px] font-bold text-slate-300">
                {isAr ? 'العامل المتأثر' : 'Affected Factor'}
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-sm ${activeMeta.barBg}`}
                />
                <span className="text-xs font-extrabold text-white">
                  {isAr ? active.factorAr : active.factorEn}
                </span>
              </div>
            </div>

            <div className="rounded-md border border-slate-700 bg-[#0f172a] px-3 py-2">
              <div className="text-[10px] font-bold text-slate-300">
                {isAr ? 'الجهة المسؤولة' : 'Accountable Owner'}
              </div>
              <div className="mt-1 text-xs font-extrabold text-white">
                {isAr ? active.ownerAr : active.ownerEn}
              </div>
            </div>

            <div className="rounded-md border border-slate-700 bg-[#0f172a] px-3 py-2">
              <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-slate-300">
                <span>{isAr ? 'درجة الفقد' : 'Loss Intensity'}</span>
                <span dir="ltr" className="font-mono text-xs text-white">
                  {active.severity}/5
                </span>
              </div>
              <div
                className="mt-1.5 grid grid-cols-5 gap-1"
                dir="ltr"
                aria-label={`Loss intensity ${active.severity} of 5`}
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 rounded-sm ${
                      i < active.severity ? activeMeta.barBg : 'bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Symptom & Engineering Remedy */}
          <div className="grid gap-3 px-4 py-3.5 sm:grid-cols-2">
            <div className="rounded-md border border-slate-700/80 bg-slate-800/50 p-3">
              <div className="text-[11px] font-bold text-slate-200">
                {isAr ? 'مثال واقعي في أرض المصنع' : 'Shop-Floor Example'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-100">
                {isAr ? active.symptomAr : active.symptomEn}
              </p>
            </div>
            <div className="rounded-md border border-emerald-700/60 bg-emerald-950/35 p-3">
              <div className="text-[11px] font-bold text-emerald-300">
                {isAr ? 'العلاج الهندسي / TPM' : 'Engineering / TPM Remedy'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-100">
                {isAr ? active.remedyAr : active.remedyEn}
              </p>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
