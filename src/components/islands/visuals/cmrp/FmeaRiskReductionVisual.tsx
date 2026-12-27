import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface FmeaRiskReductionVisualProps {
  lang?: 'ar' | 'en';
}

type StageKey = 'baseline' | 'redesign' | 'occur' | 'detect';
type RubricDim = 's' | 'o' | 'd';

interface StageData {
  s: number;
  o: number;
  d: number;
  ap: 'H' | 'M' | 'L';
  labelAr: string;
  labelEn: string;
  actionAr: string;
  actionEn: string;
  impactAr: string;
  impactEn: string;
  vibAmp: number;
  leakRate: number;
  hasSensor: boolean;
  hasUpgradedSeal: boolean;
  hasBypass: boolean;
}

const STAGES: Record<StageKey, StageData> = {
  baseline: {
    s: 9,
    o: 7,
    d: 8,
    ap: 'H',
    labelAr: '0. الوضع الأصلي',
    labelEn: '0. Baseline',
    actionAr: 'مانع تسرب أحادي دون حساسات أو مسار تصريف آمن.',
    actionEn: 'Single mechanical seal, no sensors, no safety bypass.',
    impactAr:
      'اهتزاز مرتفع يسرّع تآكل الحلقات ويسرّب سائلاً حاراً قابلاً للاشتعال بلا إنذار مبكر.',
    impactEn:
      'Heavy vibration wears the single seal and leaks hot flammable fluid without early warning.',
    vibAmp: 5.5,
    leakRate: 1,
    hasSensor: false,
    hasUpgradedSeal: false,
    hasBypass: false,
  },
  redesign: {
    s: 3,
    o: 2,
    d: 2,
    ap: 'L',
    labelAr: '1. إعادة التصميم (S)',
    labelEn: '1. Redesign (S)',
    actionAr: 'مانع تسرب مزدوج مضغوط + مسار تصريف مغلق.',
    actionEn: 'Double pressurized seal + closed-loop relief drain.',
    impactAr:
      'أقوى خط دفاع: حتى لو تعطلت الحلقة الداخلية، يحتجزها الحاجز الثاني ويُصرف السائل لخزان آمن فتهبط الشدة 9 ← 3 وAP = L.',
    impactEn:
      'Strongest defense: dual containment isolates failure into a closed drain tank so Severity drops 9 → 3 and AP becomes L.',
    vibAmp: 0.6,
    leakRate: 0,
    hasSensor: true,
    hasUpgradedSeal: true,
    hasBypass: true,
  },
  occur: {
    s: 9,
    o: 2,
    d: 2,
    ap: 'H',
    labelAr: '2. خفض الحدوث (O)',
    labelEn: '2. Occurrence (O)',
    actionAr: 'محاذاة ليزرية + ترقية حلقات SiC + زيت تزييت نظيف.',
    actionEn: 'Laser alignment + SiC seal faces + clean lube flush loop.',
    impactAr:
      'انخفض O من 7 إلى 2 واختفى التآكل المعتاد، لكن أي فشل نادر ما زال يحمل طاقة شدة S = 9.',
    impactEn:
      'Occurrence drops 7 → 2 and routine wear stops, yet any rare rupture still carries Severity S = 9.',
    vibAmp: 1.6,
    leakRate: 0.25,
    hasSensor: true,
    hasUpgradedSeal: true,
    hasBypass: false,
  },
  detect: {
    s: 9,
    o: 7,
    d: 2,
    ap: 'H',
    labelAr: '3. الكشف فقط (CBM)',
    labelEn: '3. Detection (CBM)',
    actionAr: 'تركيب حساس اهتزاز وحرارة متصل بـ SCADA.',
    actionEn: 'Vibration and temperature sensor wired to SCADA.',
    impactAr:
      'انخفض D من 8 إلى 2 فتصلك رسالة الإنذار مبكراً، لكن العطل ما زال يقع والشدة S = 9 لم تنخفض.',
    impactEn:
      'Detection drops 8 → 2 for earlier alarms, yet the pump still leaks just as often with Severity stuck at S = 9.',
    vibAmp: 5.1,
    leakRate: 1,
    hasSensor: true,
    hasUpgradedSeal: false,
    hasBypass: false,
  },
};

const STAGE_ORDER: StageKey[] = ['baseline', 'redesign', 'occur', 'detect'];
const BASE_RPN = 9 * 7 * 8;

const RUBRIC: Record<
  RubricDim,
  {
    titleAr: string;
    titleEn: string;
    rows: { score: string; ar: string; en: string; cls: string }[];
  }
> = {
  s: {
    titleAr: 'معيار الشدة (S) — لا ينخفض إلا بإعادة التصميم',
    titleEn: 'Severity (S) — Lowered Only by Redesign',
    rows: [
      {
        score: '9–10',
        ar: 'خطر قاتل أو كارثة بيئية (10 بلا إنذار، 9 بإنذار)',
        en: 'Fatal injury or environmental catastrophe (10 no warning, 9 with warning)',
        cls: 'bg-rose-50 text-rose-900 border-rose-300 dark:bg-rose-950/40 dark:text-rose-200 dark:border-rose-800',
      },
      {
        score: '7–8',
        ar: 'توقف رئيسي للخط أو تلف جسيم للمعدة',
        en: 'Major line halt or severe equipment damage',
        cls: 'bg-orange-50 text-orange-900 border-orange-300 dark:bg-orange-950/40 dark:text-orange-200 dark:border-orange-800',
      },
      {
        score: '4–6',
        ar: 'توقف جزئي أو هبوط واضح في الأداء',
        en: 'Partial outage or noticeable performance loss',
        cls: 'bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800',
      },
      {
        score: '1–3',
        ar: 'إزعاج بسيط أو أثر غير ملحوظ',
        en: 'Minor nuisance or negligible effect',
        cls: 'bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-800',
      },
    ],
  },
  o: {
    titleAr: 'معيار الحدوث (O) — ينخفض بمنع السبب الجذري',
    titleEn: 'Occurrence (O) — Lowered by Preventing Root Causes',
    rows: [
      {
        score: '9–10',
        ar: 'متكرر شبه حتمي (أسبوعياً أو في كل دورة)',
        en: 'Persistent, near inevitable (weekly / every cycle)',
        cls: 'bg-rose-50 text-rose-900 border-rose-300 dark:bg-rose-950/40 dark:text-rose-200 dark:border-rose-800',
      },
      {
        score: '7–8',
        ar: 'مرتفع (شهرياً إلى عدة مرات بالربع)',
        en: 'High (monthly to several times per quarter)',
        cls: 'bg-orange-50 text-orange-900 border-orange-300 dark:bg-orange-950/40 dark:text-orange-200 dark:border-orange-800',
      },
      {
        score: '4–6',
        ar: 'متوسط (عدة مرات سنوياً)',
        en: 'Moderate (several times per year)',
        cls: 'bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800',
      },
      {
        score: '1–3',
        ar: 'منخفض إلى نادر (مرة كل عدة سنوات)',
        en: 'Low to remote (once every few years or less)',
        cls: 'bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-800',
      },
    ],
  },
  d: {
    titleAr: 'معيار صعوبة الكشف (D) — 1 ممتاز، و10 مخفي تماماً!',
    titleEn: 'Detection Difficulty (D) — 1 Is Best, 10 Is Blind!',
    rows: [
      {
        score: '9–10',
        ar: 'شبه مستحيل / عطل مخفي بلا أي رصد مسبق',
        en: 'Almost impossible — completely hidden prior to failure',
        cls: 'bg-rose-50 text-rose-900 border-rose-300 dark:bg-rose-950/40 dark:text-rose-200 dark:border-rose-800',
      },
      {
        score: '7–8',
        ar: 'ضعيف — فحص بصري عشوائي أو بعد بدء العطل',
        en: 'Poor — random visual checks or post-onset discovery',
        cls: 'bg-orange-50 text-orange-900 border-orange-300 dark:bg-orange-950/40 dark:text-orange-200 dark:border-orange-800',
      },
      {
        score: '4–6',
        ar: 'متوسط — جولات قياس يدوية دورية',
        en: 'Moderate — periodic manual route inspections',
        cls: 'bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800',
      },
      {
        score: '1–3',
        ar: 'ممتاز — حساسات مستمرة أو إنذار تلقائي مبكر',
        en: 'Excellent — continuous sensors or automated early alarm',
        cls: 'bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-800',
      },
    ],
  },
};

export default function FmeaRiskReductionVisual({
  lang = 'ar',
}: FmeaRiskReductionVisualProps) {
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [stage, setStage] = useState<StageKey>('baseline');
  const [rubricDim, setRubricDim] = useState<RubricDim>('s');

  const st = STAGES[stage];
  const rpn = st.s * st.o * st.d;
  const deltaPct = Math.round(((BASE_RPN - rpn) / BASE_RPN) * 100);
  const isHighRisk = st.ap === 'H';
  const isSevereVib = st.vibAmp > 3;

  // Sanitized SVG defs IDs
  const gridId = `${uid}-grid`;
  const skidTopId = `${uid}-skid-top`;
  const skidFrontId = `${uid}-skid-front`;
  const shaftId = `${uid}-shaft`;
  const casingId = `${uid}-casing`;
  const voluteId = `${uid}-volute`;
  const pipeId = `${uid}-pipe`;
  const cavityLeakId = `${uid}-cavity-leak`;
  const cavitySicId = `${uid}-cavity-sic`;
  const cavityDblId = `${uid}-cavity-dbl`;
  const tankFluidId = `${uid}-tank-fluid`;
  const hotGlowId = `${uid}-hot-glow`;

  const rubric = RUBRIC[rubricDim];

  const sealBadgeText = st.hasBypass
    ? 'DOUBLE SEAL'
    : st.hasUpgradedSeal
      ? 'SiC SEAL'
      : 'SINGLE SEAL';
  const sealStroke = st.hasBypass
    ? '#059669'
    : st.hasUpgradedSeal
      ? '#0284c7'
      : '#dc2626';
  const cavityFill = st.hasBypass
    ? `url(#${cavityDblId})`
    : st.hasUpgradedSeal
      ? `url(#${cavitySicId})`
      : `url(#${cavityLeakId})`;

  const voluteBoltAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: مقارنة أثر هرم خفض المخاطر (إعادة التصميم ← خفض الحدوث ← تحسين الكشف) على مجموعة مضخة طرد مركزي حقيقية مع دليل S / O / D.'
          : 'Learning objective: Compare how the risk-reduction hierarchy (Redesign → Occurrence → Detection) transforms a real centrifugal pump skid alongside the S / O / D guide.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Stage selector buttons */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STAGE_ORDER.map((key) => {
            const item = STAGES[key];
            const active = stage === key;
            const activeCls =
              key === 'redesign'
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : key === 'occur'
                  ? 'border-sky-700 bg-sky-700 text-white'
                  : key === 'detect'
                    ? 'border-amber-600 bg-amber-600 text-white'
                    : 'border-rose-700 bg-rose-700 text-white';
            return (
              <button
                key={key}
                type="button"
                onClick={() => setStage(key)}
                className={`cursor-pointer rounded-md border px-2.5 py-2 text-xs font-bold transition motion-reduce:transition-none ${
                  active
                    ? `${activeCls} shadow-sm`
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? item.labelAr : item.labelEn}
              </button>
            );
          })}
        </div>

        {/* Main visual grid: Full Pump Skid SVG + Self-explanatory KPI cards */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* Cutaway Pump Skid SVG Canvas */}
          <div className="overflow-hidden rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-2 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-8">
            <svg
              viewBox="0 0 640 280"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'مقطع توضيحي لمحرك كهربائي متصل عبر قارنة ومانع تسرب ميكانيكي بمضخة طرد مركزي'
                  : 'Cutaway illustration of an electric motor, flexible jaw coupling, mechanical seal chamber, and centrifugal pump mounted on a steel baseplate skid'
              }
            >
              <defs>
                {/* Engineering drafting grid */}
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

                {/* Baseplate steel gradients */}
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

                {/* Brushed steel rotating shaft */}
                <linearGradient id={shaftId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="30%" stopColor="#cbd5e1" />
                  <stop offset="65%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>

                {/* Machined casing steel */}
                <linearGradient id={casingId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="45%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>

                {/* Centrifugal pump volute metallic radial gradient */}
                <radialGradient id={voluteId} cx="40%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#93c5fd" />
                  <stop offset="28%" stopColor="#475569" />
                  <stop offset="72%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </radialGradient>

                {/* Stainless discharge & drain pipe */}
                <linearGradient id={pipeId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="40%" stopColor="#f1f5f9" />
                  <stop offset="75%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>

                {/* Cutaway seal cavity fluid states */}
                <linearGradient
                  id={cavityLeakId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#fecaca" />
                  <stop offset="55%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
                <linearGradient
                  id={cavitySicId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient
                  id={cavityDblId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#d1fae5" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>

                {/* Safe containment tank fluid */}
                <linearGradient
                  id={tankFluidId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>

                {/* Thermal wear glow inside single seal */}
                <radialGradient id={hotGlowId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85" />
                  <stop offset="60%" stopColor="#f97316" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Drafting grid backdrop */}
              <rect
                x="0"
                y="0"
                width="640"
                height="280"
                fill={`url(#${gridId})`}
              />

              {/* Ground ambient shadow under skid */}
              <ellipse
                cx="302"
                cy="226"
                rx="276"
                ry="9"
                fill="rgba(15,23,42,0.18)"
              />

              {/* 3D Chamfered Steel Baseplate Skid */}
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
              {/* Metallic top bevel line */}
              <line
                x1="18"
                y1="205.5"
                x2="570"
                y2="205.5"
                stroke="rgba(255,255,255,0.32)"
                strokeWidth="1.2"
              />
              {/* Skid anchor bolts */}
              {[38, 178, 378, 548].map((bx) => (
                <g key={bx}>
                  <rect
                    x={bx - 5}
                    y={208}
                    width="10"
                    height="7"
                    rx="1.5"
                    fill="#cbd5e1"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  <line
                    x1={bx - 2.5}
                    y1={211.5}
                    x2={bx + 2.5}
                    y2={211.5}
                    stroke="#334155"
                    strokeWidth="1"
                  />
                </g>
              ))}

              {/* 1. 3D Ribbed Electric Motor (reused approved component) */}
              <svg
                x={18}
                y={70}
                width={190}
                height={150}
                viewBox="0 0 380 300"
                overflow="visible"
              >
                <RibbedMotorUnitSvg
                  failed={false}
                  label={isAr ? 'المحرك الكهربائي' : 'Electric Motor'}
                  className="h-full w-full"
                />
              </svg>

              {/* Continuous 3D brushed steel drive shaft */}
              <rect
                x="168"
                y="146.5"
                width="268"
                height="14"
                rx="1.5"
                fill={`url(#${shaftId})`}
                stroke="#0f172a"
                strokeWidth="1.3"
              />

              {/* 2. Flexible Jaw Coupling (bolted flanges + elastomeric spider) */}
              <g>
                {/* Left flange hub */}
                <rect
                  x="174"
                  y="134"
                  width="16"
                  height="39"
                  rx="2.5"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                {/* Elastomeric spider insert */}
                <rect
                  x="190"
                  y="137.5"
                  width="10"
                  height="32"
                  rx="1.5"
                  fill={
                    st.hasUpgradedSeal
                      ? '#10b981'
                      : isSevereVib
                        ? '#f59e0b'
                        : '#eab308'
                  }
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {/* Jaw teeth stripes on spider */}
                {[143, 150, 157, 164].map((jy) => (
                  <line
                    key={jy}
                    x1="190"
                    y1={jy}
                    x2="200"
                    y2={jy}
                    stroke="#0f172a"
                    strokeWidth="1.4"
                    opacity="0.55"
                  />
                ))}
                {/* Right flange hub */}
                <rect
                  x="200"
                  y="134"
                  width="16"
                  height="39"
                  rx="2.5"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                {/* Flange bolt heads */}
                {[141, 166].map((by) => (
                  <g key={by}>
                    <circle cx="182" cy={by} r="2.1" fill="#0f172a" />
                    <circle cx="208" cy={by} r="2.1" fill="#0f172a" />
                  </g>
                ))}

                {/* Green Laser Alignment Beam in occur & redesign */}
                {st.hasUpgradedSeal && (
                  <g aria-hidden="true">
                    <rect
                      x="166"
                      y="124"
                      width="4"
                      height="9"
                      rx="1"
                      fill="#0f172a"
                    />
                    <rect
                      x="220"
                      y="124"
                      width="4"
                      height="9"
                      rx="1"
                      fill="#0f172a"
                    />
                    <line
                      x1="170"
                      y1="128"
                      x2="220"
                      y2="128"
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeLinecap="round"
                      opacity="0.45"
                    />
                    <line
                      x1="170"
                      y1="128"
                      x2="220"
                      y2="128"
                      stroke="#34d399"
                      strokeWidth="1.4"
                    />
                  </g>
                )}
              </g>

              {/* Vibration oscillation indicator arrows above shaft when severe */}
              {isSevereVib && (
                <g aria-hidden="true">
                  <path
                    d="M 222 135 L 226 126 L 230 135 M 226 126 V 139"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 222 172 L 226 181 L 230 172 M 226 181 V 168"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}

              {/* 3. Cutaway Mechanical Seal Chamber */}
              <g>
                {/* Support foot onto baseplate */}
                <rect
                  x="266"
                  y="186"
                  width="32"
                  height="11"
                  rx="1"
                  fill={`url(#${skidFrontId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />

                {/* Outer steel cutaway housing */}
                <rect
                  x="236"
                  y="116"
                  width="92"
                  height="72"
                  rx="6"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                {/* Left bolted gland plate */}
                <rect
                  x="230"
                  y="120"
                  width="9"
                  height="64"
                  rx="2"
                  fill="#94a3b8"
                  stroke="#0f172a"
                  strokeWidth="1.3"
                />
                {[129, 175].map((gy) => (
                  <rect
                    key={gy}
                    x="226"
                    y={gy - 2.5}
                    width="14"
                    height="5"
                    rx="1"
                    fill="#334155"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                ))}

                {/* Internal fluid cavity window */}
                <rect
                  x="244"
                  y="124"
                  width="76"
                  height="56"
                  rx="4"
                  fill={cavityFill}
                  stroke={sealStroke}
                  strokeWidth="2"
                />

                {/* Red-hot thermal wear halo when leaking */}
                {!st.hasUpgradedSeal && (
                  <ellipse
                    cx="282"
                    cy="153.5"
                    rx="22"
                    ry="24"
                    fill={`url(#${hotGlowId})`}
                    className="animate-pulse motion-reduce:animate-none"
                  />
                )}

                {/* Shaft segment passing clearly through cutaway chamber */}
                <rect
                  x="239"
                  y="146.5"
                  width="86"
                  height="14"
                  fill={`url(#${shaftId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />

                {/* Coil spring coils on shaft */}
                {[250, 255, 260, 265].map((sx) => (
                  <g key={sx}>
                    <line
                      x1={sx}
                      y1="140"
                      x2={sx + 3}
                      y2="146"
                      stroke="#1e293b"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <line
                      x1={sx}
                      y1="167"
                      x2={sx + 3}
                      y2="161"
                      stroke="#1e293b"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                {/* Primary mechanical seal faces (rotary + stationary) */}
                <rect
                  x="270"
                  y="131"
                  width="7"
                  height="45"
                  rx="1.5"
                  fill={
                    st.hasBypass
                      ? '#047857'
                      : st.hasUpgradedSeal
                        ? '#0f172a'
                        : '#991b1b'
                  }
                  stroke="#f8fafc"
                  strokeWidth="0.9"
                />
                <rect
                  x="278"
                  y="131"
                  width="7"
                  height="45"
                  rx="1.5"
                  fill={
                    st.hasBypass
                      ? '#059669'
                      : st.hasUpgradedSeal
                        ? '#0284c7'
                        : '#ef4444'
                  }
                  stroke="#f8fafc"
                  strokeWidth="0.9"
                />

                {/* Secondary containment seal faces in double-seal redesign */}
                {st.hasBypass && (
                  <g>
                    <rect
                      x="298"
                      y="131"
                      width="6.5"
                      height="45"
                      rx="1.5"
                      fill="#047857"
                      stroke="#ecfdf5"
                      strokeWidth="0.9"
                    />
                    <rect
                      x="305.5"
                      y="131"
                      width="6.5"
                      height="45"
                      rx="1.5"
                      fill="#059669"
                      stroke="#ecfdf5"
                      strokeWidth="0.9"
                    />
                    {/* Barrier pressure fill indicator */}
                    <rect
                      x="286.5"
                      y="128"
                      width="10"
                      height="16"
                      rx="1"
                      fill="rgba(255,255,255,0.45)"
                    />
                  </g>
                )}

                {/* Clean-oil blue flush loop tube in occur stage */}
                {st.hasUpgradedSeal && !st.hasBypass && (
                  <g>
                    <path
                      d="M 306 116 V 96 H 458 V 106"
                      fill="none"
                      stroke="#0284c7"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 306 116 V 96 H 458 V 106"
                      fill="none"
                      stroke="#bae6fd"
                      strokeWidth="1.5"
                      strokeDasharray="6 5"
                    />
                    {/* Flush port collar */}
                    <rect
                      x="299"
                      y="112"
                      width="14"
                      height="6"
                      rx="1.5"
                      fill="#0369a1"
                      stroke="#0f172a"
                      strokeWidth="1"
                    />
                  </g>
                )}

                {/* Drip & open floor puddle for leaking single seal */}
                {st.leakRate > 0 && (
                  <g>
                    {/* Droplet falling from gland bottom */}
                    <path
                      d={
                        st.leakRate > 0.5
                          ? 'M 278 190 Q 283 198 278 202 Q 273 198 278 190 Z'
                          : 'M 278 190 Q 281 195 278 198 Q 275 195 278 190 Z'
                      }
                      fill={st.leakRate > 0.5 ? '#dc2626' : '#f97316'}
                    />
                    {st.leakRate > 0.5 && (
                      <>
                        <path
                          d="M 278 214 Q 282 221 278 225 Q 274 221 278 214 Z"
                          fill="#ef4444"
                        />
                        {/* Open hazardous puddle on floor */}
                        <ellipse
                          cx="278"
                          cy="236"
                          rx="36"
                          ry="7"
                          fill="#dc2626"
                          opacity="0.82"
                        />
                        <ellipse
                          cx="271"
                          cy="234.5"
                          rx="16"
                          ry="2.6"
                          fill="#fdba74"
                          opacity="0.7"
                        />
                        {/* Subtle rising heat/vapor wisps */}
                        <path
                          d="M 262 228 Q 257 221 263 214"
                          fill="none"
                          stroke="#f97316"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          opacity="0.75"
                        />
                        <path
                          d="M 294 228 Q 299 221 293 214"
                          fill="none"
                          stroke="#f97316"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          opacity="0.75"
                        />
                      </>
                    )}
                  </g>
                )}
              </g>

              {/* Closed Safe Drain Pipe & Containment Tank in redesign */}
              {st.hasBypass && (
                <g>
                  {/* Stainless drain pipe from seal bottom down to containment tank */}
                  <path
                    d="M 282 188 V 242 H 336"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 282 188 V 242 H 336"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 282 188 V 242 H 336"
                    fill="none"
                    stroke="#a7f3d0"
                    strokeWidth="1.8"
                    strokeDasharray="6 5"
                  />
                  {/* Flanged isolation valve on drain line */}
                  <polygon
                    points="302,235 318,249 318,235 302,249"
                    fill="#e2e8f0"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="310"
                    y1="230"
                    x2="310"
                    y2="241"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                  <line
                    x1="304"
                    y1="230"
                    x2="316"
                    y2="230"
                    stroke="#059669"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Safe Containment Drain Tank */}
                  <rect
                    x="336"
                    y="224"
                    width="74"
                    height="36"
                    rx="5"
                    fill="#e2e8f0"
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  {/* Internal safe liquid level */}
                  <rect
                    x="340"
                    y="238"
                    width="66"
                    height="18"
                    rx="3"
                    fill={`url(#${tankFluidId})`}
                  />
                  {/* Sight glass band */}
                  <rect
                    x="394"
                    y="230"
                    width="7"
                    height="24"
                    rx="2"
                    fill="#0f172a"
                    opacity="0.25"
                  />
                  {/* Tank label */}
                  <text
                    x="370"
                    y="235"
                    textAnchor="middle"
                    fontSize="7.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#065f46"
                  >
                    DRAIN TANK
                  </text>
                  {/* Safe vent cap */}
                  <rect
                    x="366"
                    y="218"
                    width="12"
                    height="6"
                    rx="1"
                    fill="#475569"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                </g>
              )}

              {/* 4. Pump Bearing Pedestal Housing */}
              <g>
                {/* Pedestal mounting feet onto skid */}
                <rect
                  x="346"
                  y="184"
                  width="54"
                  height="13"
                  rx="1"
                  fill={`url(#${skidFrontId})`}
                  stroke="#0f172a"
                  strokeWidth="1.3"
                />
                {/* Machined bearing block */}
                <rect
                  x="338"
                  y="124"
                  width="70"
                  height="60"
                  rx="5"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                {/* Cooling ribs on bearing housing */}
                {[136, 152, 168].map((ry) => (
                  <line
                    key={ry}
                    x1="346"
                    y1={ry}
                    x2="400"
                    y2={ry}
                    stroke="#1e293b"
                    strokeWidth="2.4"
                    opacity="0.45"
                  />
                ))}
                {/* Oil level sight glass */}
                <circle
                  cx="373"
                  cy="170"
                  r="7.5"
                  fill="#0f172a"
                  stroke="#e2e8f0"
                  strokeWidth="1.6"
                />
                <path
                  d="M 366.5 170 A 6.5 6.5 0 0 0 379.5 170 Z"
                  fill="#eab308"
                />
              </g>

              {/* 5. 3D Centrifugal Pump Volute Casing */}
              <g>
                {/* Top Vertical Discharge Pipe + Bolted Flange */}
                <rect
                  x="456"
                  y="54"
                  width="32"
                  height="54"
                  fill={`url(#${pipeId})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <rect
                  x="448"
                  y="46"
                  width="48"
                  height="9"
                  rx="2"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {/* Discharge flange bolts */}
                {[455, 489].map((fx) => (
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
                  d="M 465 36 L 472 28 L 479 36 M 472 28 V 41"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Pump support foot onto baseplate */}
                <polygon
                  points="446,184 502,184 510,197 438,197"
                  fill={`url(#${skidFrontId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />

                {/* Outer volute spiral casing */}
                <path
                  d="M 426 153.5 A 48 48 0 1 1 474 201 L 474 198 H 432 Q 422 180 426 153.5 Z"
                  fill={`url(#${voluteId})`}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                {/* Volute collar joining bearing pedestal */}
                <rect
                  x="408"
                  y="112"
                  width="18"
                  height="82"
                  rx="3"
                  fill={`url(#${casingId})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />

                {/* Metallic bolted casing cover ring */}
                <circle
                  cx="474"
                  cy="153.5"
                  r="41"
                  fill={`url(#${voluteId})`}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <circle
                  cx="474"
                  cy="153.5"
                  r="33"
                  fill="none"
                  stroke="rgba(226,232,240,0.45)"
                  strokeWidth="1.4"
                />
                {/* 8 Hex flange bolts around volute perimeter */}
                {voluteBoltAngles.map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const bx = 474 + Math.cos(rad) * 37;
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

                {/* Front Suction Flange Nozzle (horizontal right) */}
                <rect
                  x="500"
                  y="137"
                  width="46"
                  height="33"
                  rx="2"
                  fill={`url(#${pipeId})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <rect
                  x="544"
                  y="129"
                  width="9"
                  height="49"
                  rx="2"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {/* Suction flange bolts */}
                {[136, 171].map((sy) => (
                  <rect
                    key={sy}
                    x="553"
                    y={sy - 2}
                    width="4"
                    height="4"
                    fill="#334155"
                  />
                ))}
                {/* Suction intake flow arrow */}
                <path
                  d="M 578 153.5 H 563 M 569 147.5 L 562 153.5 L 569 159.5"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* 6. Piezoelectric CBM Sensor + Mini SCADA Screen */}
              {st.hasSensor && (
                <g>
                  {/* Shielded sensor coaxial cable to SCADA */}
                  <path
                    d="M 373 102 V 82 H 394 V 66"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Hex mounting stud on top of bearing housing */}
                  <rect
                    x="367"
                    y="117"
                    width="12"
                    height="7"
                    rx="1"
                    fill="#94a3b8"
                    stroke="#0f172a"
                    strokeWidth="1.1"
                  />
                  {/* Piezoelectric accelerometer cylinder */}
                  <rect
                    x="366"
                    y="102"
                    width="14"
                    height="15"
                    rx="2.5"
                    fill="#eab308"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  {/* Status LED dot */}
                  <circle
                    cx="373"
                    cy="109.5"
                    r="2.8"
                    fill={isSevereVib ? '#dc2626' : '#10b981'}
                    className={
                      isSevereVib
                        ? 'animate-pulse motion-reduce:animate-none'
                        : undefined
                    }
                  />

                  {/* Mini Industrial SCADA Display Screen */}
                  <rect
                    x="326"
                    y="18"
                    width="108"
                    height="48"
                    rx="5"
                    fill="#0f172a"
                    stroke={isSevereVib ? '#ef4444' : '#10b981'}
                    strokeWidth="1.8"
                  />
                  <rect
                    x="332"
                    y="23"
                    width="96"
                    height="13"
                    rx="2"
                    fill={isSevereVib ? '#991b1b' : '#065f46'}
                  />
                  <text
                    x="380"
                    y="32.5"
                    textAnchor="middle"
                    fontSize="8"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill={isSevereVib ? '#fef08a' : '#d1fae5'}
                  >
                    {isSevereVib ? 'SCADA: ALERT!' : 'SCADA: NORMAL'}
                  </text>
                  {/* Live waveform line inside SCADA */}
                  <path
                    d={
                      isSevereVib
                        ? 'M 336 52 L 348 42 L 358 59 L 368 40 L 380 60 L 392 43 L 404 58 L 418 52'
                        : 'M 336 51 Q 350 48 364 51 T 392 51 T 418 51'
                    }
                    fill="none"
                    stroke={isSevereVib ? '#f87171' : '#34d399'}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}

              {/* 7. Crisp Leader-Line Callouts (outside metal silhouettes) */}
              {/* MOTOR */}
              <g>
                <line
                  x1="102"
                  y1="46"
                  x2="102"
                  y2="92"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2.5 2"
                />
                <circle cx="102" cy="92" r="2.2" fill="#0f172a" />
                <rect
                  x="72"
                  y="28"
                  width="60"
                  height="18"
                  rx="4"
                  fill="#0f172a"
                />
                <text
                  x="102"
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

              {/* COUPLING */}
              <g>
                <line
                  x1="198"
                  y1="176"
                  x2="198"
                  y2="240"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2.5 2"
                />
                <circle cx="198" cy="176" r="2.2" fill="#0f172a" />
                <rect
                  x="162"
                  y="240"
                  width="72"
                  height="18"
                  rx="4"
                  fill="#0f172a"
                />
                <text
                  x="198"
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

              {/* SEAL CHAMBER */}
              <g>
                <line
                  x1="274"
                  y1="78"
                  x2="274"
                  y2="116"
                  stroke={sealStroke}
                  strokeWidth="1.2"
                  strokeDasharray="2.5 2"
                />
                <circle cx="274" cy="116" r="2.3" fill={sealStroke} />
                <rect
                  x="226"
                  y="60"
                  width="92"
                  height="18"
                  rx="4"
                  fill={sealStroke}
                />
                <text
                  x="272"
                  y="72"
                  textAnchor="middle"
                  fontSize="8"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {sealBadgeText}
                </text>
              </g>

              {/* PUMP */}
              <g>
                <line
                  x1="548"
                  y1="86"
                  x2="508"
                  y2="119"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2.5 2"
                />
                <circle cx="508" cy="119" r="2.2" fill="#0f172a" />
                <rect
                  x="534"
                  y="68"
                  width="54"
                  height="18"
                  rx="4"
                  fill="#0f172a"
                />
                <text
                  x="561"
                  y="80"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#f8fafc"
                >
                  PUMP
                </text>
              </g>

              {/* CBM SENSOR tiny tag when active */}
              {st.hasSensor && (
                <g>
                  <text
                    x="373"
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
              )}

              {/* Flow direction caption near suction */}
              <text
                x="592"
                y="156"
                textAnchor="start"
                fontSize="7.5"
                fontFamily="monospace"
                fontWeight="700"
                fill="#0369a1"
              >
                IN
              </text>
              <text
                x="472"
                y="22"
                textAnchor="middle"
                fontSize="7.5"
                fontFamily="monospace"
                fontWeight="700"
                fill="#0369a1"
              >
                OUT
              </text>

              {/* Bottom caption for safe drain when active */}
              {st.hasBypass && (
                <text
                  x="426"
                  y="251"
                  textAnchor="start"
                  fontSize="7.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#047857"
                >
                  SAFE DRAIN
                </text>
              )}
            </svg>
          </div>

          {/* Right KPI instrument cards + explanation */}
          <div className="space-y-3 lg:col-span-4">
            <div className="grid grid-cols-3 gap-2">
              {/* 1. Before */}
              <div className="flex flex-col items-center justify-center rounded-lg bg-[#0f172a] px-2 py-3 text-center text-white">
                <div className="text-[10px] font-bold text-slate-300">
                  {isAr ? 'قبل' : 'Before'}
                </div>
                <div
                  dir="ltr"
                  className="mt-1 font-mono text-xl font-extrabold leading-none text-slate-100"
                >
                  {BASE_RPN}
                </div>
                <div
                  dir="ltr"
                  className="mt-1 font-mono text-[9px] text-slate-400"
                >
                  RPN
                </div>
              </div>

              {/* 2. After + Δ% pill */}
              <div className="flex flex-col items-center justify-center rounded-lg bg-[#0f172a] px-2 py-3 text-center text-white">
                <div className="text-[10px] font-bold text-slate-300">
                  {isAr ? 'بعد' : 'After'}
                </div>
                <div
                  dir="ltr"
                  className={`mt-1 font-mono text-xl font-extrabold leading-none ${
                    isHighRisk ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  {rpn}
                </div>
                <span
                  dir="ltr"
                  className={`mt-1 rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                    deltaPct === 0
                      ? 'bg-slate-700 text-slate-300'
                      : isHighRisk
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {deltaPct > 0 ? `−${deltaPct}%` : '0%'}
                </span>
              </div>

              {/* 3. AIAG-VDA AP */}
              <div className="flex flex-col items-center justify-center rounded-lg bg-[#0f172a] px-2 py-3 text-center text-white">
                <div className="text-[10px] font-bold text-slate-300">
                  {isAr ? 'أولوية AP' : 'AIAG-VDA AP'}
                </div>
                <div
                  dir="ltr"
                  className={`mt-1 rounded px-2 py-0.5 font-mono text-base font-extrabold leading-tight ${
                    isHighRisk
                      ? 'bg-rose-600/25 text-rose-300 ring-1 ring-rose-500/60'
                      : 'bg-emerald-600/25 text-emerald-300 ring-1 ring-emerald-500/60'
                  }`}
                >
                  {st.ap}
                </div>
                <div
                  className={`mt-1 text-[9px] font-bold leading-tight ${
                    isHighRisk ? 'text-rose-300' : 'text-emerald-300'
                  }`}
                >
                  {isHighRisk
                    ? isAr
                      ? 'مرتفعة — إجراء إلزامي'
                      : 'High — Mandatory'
                    : isAr
                      ? 'منخفضة — مقبولة'
                      : 'Low — Acceptable'}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-300 bg-white p-3.5 text-sm leading-relaxed dark:border-slate-700 dark:bg-slate-800/85">
              <div className="mb-1 text-xs font-extrabold text-slate-900 dark:text-white">
                {isAr ? st.actionAr : st.actionEn}
              </div>
              <p className="!m-0 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                {isAr ? st.impactAr : st.impactEn}
              </p>
              <div
                dir="ltr"
                className="mt-2 font-mono text-[11px] font-bold text-slate-600 dark:text-slate-400"
              >
                S = {st.s} · O = {st.o} · D = {st.d}
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Interactive S-O-D Rating Rubric */}
        <div className="border-t border-slate-300 pt-4 dark:border-slate-700">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              {isAr ? rubric.titleAr : rubric.titleEn}
            </span>
            <div className="flex gap-1.5">
              {(
                [
                  ['s', isAr ? 'الشدة S' : 'Severity S'],
                  ['o', isAr ? 'الحدوث O' : 'Occurrence O'],
                  ['d', isAr ? 'الكشف D' : 'Detection D'],
                ] as const
              ).map(([dim, label]) => (
                <button
                  key={dim}
                  type="button"
                  onClick={() => setRubricDim(dim)}
                  className={`cursor-pointer rounded border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
                    rubricDim === dim
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {rubric.rows.map((row) => (
              <div
                key={row.score}
                className={`rounded-md border p-2.5 text-xs leading-snug ${row.cls}`}
              >
                <div
                  dir="ltr"
                  className="mb-1 font-mono text-sm font-extrabold"
                >
                  {row.score}
                </div>
                <div>{isAr ? row.ar : row.en}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
