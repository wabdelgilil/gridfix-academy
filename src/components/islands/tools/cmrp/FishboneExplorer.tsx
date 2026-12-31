import { useId, useState, type ReactNode } from 'react';

interface FishboneExplorerProps {
  lang?: 'ar' | 'en';
}

type CauseKind = 'physical' | 'human' | 'latent';

interface CauseItem {
  text: string;
  textEn: string;
  kind: CauseKind;
}

interface CategoryItem {
  id: string;
  pin: number;
  name: string;
  nameEn: string;
  shortEn: string;
  top: boolean;
  xEnd: number;
  xJoin: number;
  accent: string;
  accentSoft: string;
  causes: CauseItem[];
}

const CAUSE_LEVEL_META: Record<
  CauseKind,
  {
    color: string;
    dotCls: string;
    labelAr: string;
    labelEn: string;
    badgeAr: string;
    badgeEn: string;
    badgeCls: string;
  }
> = {
  physical: {
    color: '#e11d48',
    dotCls: 'bg-rose-600 ring-rose-200 dark:ring-rose-900',
    labelAr: 'مادي',
    labelEn: 'Physical',
    badgeAr: 'سبب مادي',
    badgeEn: 'Physical Cause',
    badgeCls:
      'border border-rose-300/80 bg-rose-100 text-rose-900 dark:border-rose-800/80 dark:bg-rose-950/70 dark:text-rose-200',
  },
  human: {
    color: '#d97706',
    dotCls: 'bg-amber-500 ring-amber-200 dark:ring-amber-900',
    labelAr: 'بشري',
    labelEn: 'Human',
    badgeAr: 'سبب بشري',
    badgeEn: 'Human Cause',
    badgeCls:
      'border border-amber-300/80 bg-amber-100 text-amber-900 dark:border-amber-800/80 dark:bg-amber-950/70 dark:text-amber-200',
  },
  latent: {
    color: '#0284c7',
    dotCls: 'bg-sky-600 ring-sky-200 dark:ring-sky-900',
    labelAr: 'كامن مؤسسي',
    labelEn: 'Latent',
    badgeAr: 'سبب كامن مؤسسي',
    badgeEn: 'Latent System',
    badgeCls:
      'border border-sky-300/80 bg-sky-100 text-sky-900 dark:border-sky-800/80 dark:bg-sky-950/70 dark:text-sky-200',
  },
};

const CATEGORIES: CategoryItem[] = [
  {
    id: 'machine',
    pin: 1,
    name: 'الآلة (Machine)',
    nameEn: 'Machine',
    shortEn: '1. MACHINE',
    top: true,
    xEnd: 122,
    xJoin: 196,
    accent: '#0284c7',
    accentSoft: '#38bdf8',
    causes: [
      {
        text: 'عدم محاذاة العمودين (Misalignment)',
        textEn: 'Angular/parallel shaft misalignment',
        kind: 'physical',
      },
      {
        text: 'تآكل ونقر كرات المحمل الميكانيكي',
        textEn: 'Spalled rolling-element bearing race',
        kind: 'physical',
      },
      {
        text: 'تراخي مسامير التثبيت بالقاعدة الخرسانية',
        textEn: 'Loose anchor bolts causing soft foot',
        kind: 'physical',
      },
    ],
  },
  {
    id: 'man',
    pin: 2,
    name: 'الإنسان (Man)',
    nameEn: 'Man (People)',
    shortEn: '2. MAN',
    top: true,
    xEnd: 266,
    xJoin: 340,
    accent: '#d97706',
    accentSoft: '#fbbf24',
    causes: [
      {
        text: 'استخدام مفتاح عادي دون ضبط العزم المطلوب',
        textEn: 'Open wrench used instead of torque wrench',
        kind: 'human',
      },
      {
        text: 'قلة خبرة الفني الجديد بأجهزة المحاذاة بالليزر',
        textEn: 'New technician unfamiliar with laser kit',
        kind: 'human',
      },
      {
        text: 'إجهاد العمل الإضافي في الوردية الليلية',
        textEn: 'Fatigue during extended night-shift outage',
        kind: 'human',
      },
    ],
  },
  {
    id: 'material',
    pin: 3,
    name: 'المادة (Material)',
    nameEn: 'Material',
    shortEn: '3. MATERIAL',
    top: true,
    xEnd: 410,
    xJoin: 484,
    accent: '#7c3aed',
    accentSoft: '#a78bfa',
    causes: [
      {
        text: 'استخدام شحم غير مطابق لمواصفات الصانع',
        textEn: 'Incompatible grease grade injected',
        kind: 'physical',
      },
      {
        text: 'تلوث زيت التزييت بالرطوبة في المستودع',
        textEn: 'Moisture-contaminated oil from storage drum',
        kind: 'physical',
      },
      {
        text: 'جوان غير أصلي من مورد رديء',
        textEn: 'Non-OEM elastomer gasket from lowest bidder',
        kind: 'physical',
      },
    ],
  },
  {
    id: 'method',
    pin: 4,
    name: 'الطريقة (Method)',
    nameEn: 'Method',
    shortEn: '4. METHOD',
    top: false,
    xEnd: 122,
    xJoin: 196,
    accent: '#0d9488',
    accentSoft: '#2dd4bf',
    causes: [
      {
        text: 'غياب إجراءات عمل قياسية مكتوبة (SOPs)',
        textEn: 'Missing written SOP for bearing install',
        kind: 'latent',
      },
      {
        text: 'لا قائمة تحقق إلزامية قبل تسليم الأصل للتشغيل',
        textEn: 'No mandatory pre-start handover checklist',
        kind: 'latent',
      },
      {
        text: 'خطة صيانة وقائية غير محدثة منذ سنوات',
        textEn: 'Outdated CMMS PM job plan never reviewed',
        kind: 'latent',
      },
    ],
  },
  {
    id: 'measurement',
    pin: 5,
    name: 'القياس (Measurement)',
    nameEn: 'Measurement',
    shortEn: '5. MEASURE',
    top: false,
    xEnd: 266,
    xJoin: 340,
    accent: '#4f46e5',
    accentSoft: '#818cf8',
    causes: [
      {
        text: 'جهاز قياس الاهتزازات منتهي المعايرة',
        textEn: 'Vibration analyzer past calibration date',
        kind: 'latent',
      },
      {
        text: 'غياب مجسات حرارة دائمة على المحامل',
        textEn: 'No permanent RTD sensors on critical bearings',
        kind: 'latent',
      },
      {
        text: 'مانومتر تالف يعطي قراءة ضغط خادعة',
        textEn: 'Drifting pressure gauge masking cavitation',
        kind: 'latent',
      },
    ],
  },
  {
    id: 'milieu',
    pin: 6,
    name: 'البيئة (Milieu)',
    nameEn: 'Milieu (Environment)',
    shortEn: '6. MILIEU',
    top: false,
    xEnd: 410,
    xJoin: 484,
    accent: '#059669',
    accentSoft: '#34d399',
    causes: [
      {
        text: 'ارتفاع حرارة الجو المحيط فوق 48°C',
        textEn: 'Ambient room heat exceeding 48°C',
        kind: 'physical',
      },
      {
        text: 'تسرب مياه ورطوبة عالية في غرفة المعدات',
        textEn: 'High humidity and washdown water ingress',
        kind: 'physical',
      },
      {
        text: 'تراكم الغبار على زعانف تبريد المحرك',
        textEn: 'Heavy dust fouling motor cooling fins',
        kind: 'physical',
      },
    ],
  },
];

const SPINE_Y = 116;
const TOP_RIB_Y = 42;
const BOTTOM_RIB_Y = 190;
const PILL_W = 112;
const PILL_H = 28;
const SUB_BONE_LEN = 34;

/** Keeps numeric values with units (e.g. 48°C, 2.5 mm) strictly LTR inside RTL Arabic copy. */
function renderWithLtrUnits(text: string): ReactNode {
  const unitRegex =
    /(\d+(?:\.\d+)?(?:\s*(?:°C|°F|mm|cm|m\/s|bar|psi|Hz|rpm|kW|hrs?)))/g;
  const parts = text.split(unitRegex);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <span
        key={`${part}-${idx}`}
        dir="ltr"
        className="inline-block font-mono font-semibold text-slate-950 dark:text-slate-100"
      >
        {part}
      </span>
    ) : (
      part
    )
  );
}

/** Crisp 14×14 monochrome engineering icons centered around (0, 0). */
function CategoryIcon({ id, color }: { id: string; color: string }) {
  switch (id) {
    case 'machine':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="0" cy="0" r="3.2" />
          <path d="M0-6.2V-4.6M0 4.6V6.2M-6.2 0H-4.6M4.6 0H6.2M-4.4-4.4L-3.2-3.2M3.2 3.2L4.4 4.4M4.4-4.4L3.2-3.2M-3.2 3.2L-4.4 4.4" />
        </g>
      );
    case 'man':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-4.6-0.5A4.6 4.6 0 0 1 4.6-0.5" />
          <line x1="-5.8" y1="-0.5" x2="5.8" y2="-0.5" />
          <line x1="0" y1="-5.1" x2="0" y2="-2.2" />
          <path d="M-3.4 2.2A3.6 3.6 0 0 0 3.4 2.2" />
          <path d="M-5.2 6C-4.4 4.2 -2.4 3.6 0 3.6C2.4 3.6 4.4 4.2 5.2 6" />
        </g>
      );
    case 'material':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="0,-5.8 5.2,-2.9 5.2,2.9 0,5.8 -5.2,2.9 -5.2,-2.9" />
          <polyline points="-5.2,-2.9 0,0 5.2,-2.9" />
          <line x1="0" y1="0" x2="0" y2="5.8" />
        </g>
      );
    case 'method':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="-4.4" y="-5" width="8.8" height="10.4" rx="1.2" />
          <line x1="-2.2" y1="-2" x2="2.6" y2="-2" />
          <line x1="-2.2" y1="0.8" x2="2.6" y2="0.8" />
          <line x1="-2.2" y1="3.4" x2="1.2" y2="3.4" />
          <path d="M-1.8-6H1.8" strokeWidth="1.6" />
        </g>
      );
    case 'measurement':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="0" cy="0.4" r="5.3" />
          <path d="M-3.5 0.4A3.5 3.5 0 0 1 3.5 0.4" strokeOpacity="0.55" />
          <line x1="0" y1="0.8" x2="2.8" y2="-2.2" />
          <circle cx="0" cy="0.8" r="1" fill={color} stroke="none" />
        </g>
      );
    default:
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-2.2-5A1.6 1.6 0 0 1 1-5V1.2A2.8 2.8 0 1 1 -2.2 1.2Z" />
          <line x1="-0.6" y1="-3" x2="-0.6" y2="1.8" />
          <path d="M4.2-2.2C5.6-0.4 5.6 1.2 4.2 1.2C2.8 1.2 2.8-0.4 4.2-2.2Z" />
        </g>
      );
  }
}

export default function FishboneExplorer({
  lang = 'ar',
}: FishboneExplorerProps) {
  const [selected, setSelected] = useState('machine');
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const isAr = lang === 'ar';
  const active = CATEGORIES.find((c) => c.id === selected) ?? CATEGORIES[0];

  const handleBranchKeyDown = (
    e: React.KeyboardEvent<SVGGElement>,
    id: string
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelected(id);
    }
  };

  const spineGradId = `${uid}-spine-grad`;
  const tailGradId = `${uid}-tail-grad`;
  const headOuterId = `${uid}-head-outer`;
  const headInnerId = `${uid}-head-inner`;
  const shaftGradId = `${uid}-shaft-grad`;
  const gridPatternId = `${uid}-grid-pat`;
  const glowFilterId = `${uid}-glow`;

  const activeYEnd = active.top ? TOP_RIB_Y : BOTTOM_RIB_Y;
  const activeFlowPath = `M ${active.xEnd} ${activeYEnd} L ${active.xJoin} ${SPINE_Y} L 520 ${SPINE_Y}`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'مستكشف عظمة السمكة التفاعلي (Ishikawa 6Ms) — تشخيص كسر عمود مضخة التبريد'
          : 'Interactive Fishbone Explorer (Ishikawa 6Ms) — Cooling Pump Shaft Failure'}
      </div>

      <div className="space-y-3.5 bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* Editorial Engineering Ishikawa SVG Diagram */}
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 shadow-inner dark:border-slate-700 dark:bg-slate-900/90">
          <svg
            viewBox="0 0 680 232"
            className="h-auto w-full select-none"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مخطط إيشيكاوا التفاعلي بعظامه الست المرقمة من 1 إلى 6 ونقاط مستوى السبب الجذري'
                : 'Interactive Ishikawa fishbone diagram with six numbered category bones and root-cause level indicators'
            }
          >
            <defs>
              <pattern
                id={gridPatternId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="0.45"
                  strokeOpacity="0.22"
                />
              </pattern>

              <linearGradient id={spineGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="28%" stopColor="#cbd5e1" />
                <stop offset="58%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              <linearGradient id={tailGradId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="48%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              <linearGradient id={headOuterId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>

              <linearGradient id={headInnerId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#090f1d" />
              </linearGradient>

              <linearGradient id={shaftGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="35%" stopColor="#94a3b8" />
                <stop offset="72%" stopColor="#475569" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>

              <filter
                id={glowFilterId}
                x="-30%"
                y="-30%"
                width="160%"
                height="160%"
              >
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Drafting Paper Grid Backdrop */}
            <rect
              x="0"
              y="0"
              width="680"
              height="232"
              fill={`url(#${gridPatternId})`}
            />

            {/* Sculpted Metallic Tail Fin */}
            <g>
              <path
                d="M16 74 L48 104 L58 116 L48 128 L16 158 L26 116 Z"
                fill={`url(#${tailGradId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M22 84 L48 108 L54 116 L28 116 Z"
                fill="#e2e8f0"
                fillOpacity="0.22"
              />
              <line
                x1="28"
                y1="116"
                x2="56"
                y2="116"
                stroke="#cbd5e1"
                strokeWidth="1.1"
                strokeOpacity="0.7"
              />
              <circle
                cx="42"
                cy="116"
                r="2.1"
                fill="#e2e8f0"
                stroke="#0f172a"
                strokeWidth="0.9"
              />
            </g>

            {/* Central Brushed-Steel Spine */}
            <g>
              <rect
                x="52"
                y="112.5"
                width="464"
                height="8.5"
                rx="3"
                fill="#0f172a"
                fillOpacity="0.16"
              />
              <rect
                x="52"
                y="111.5"
                width="464"
                height="9"
                rx="3"
                fill={`url(#${spineGradId})`}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <line
                x1="56"
                y1="113.8"
                x2="512"
                y2="113.8"
                stroke="#f8fafc"
                strokeWidth="0.9"
                strokeOpacity="0.6"
              />
              {/* Machined Collar Arrow into Fish-Head Badge */}
              <polygon
                points="514,104 534,116 514,128"
                fill={active.accent}
                stroke="#0f172a"
                strokeWidth="1.3"
                strokeLinejoin="round"
                className="transition-colors duration-200 motion-reduce:transition-none"
              />
              <line
                x1="517"
                y1="108.5"
                x2="528"
                y2="115"
                stroke="#ffffff"
                strokeWidth="0.9"
                strokeOpacity="0.55"
              />
            </g>

            {/* 6 Interactive Category Ribs + Sub-Bones + Evidence Dots + Sculpted Pills */}
            {CATEGORIES.map((cat) => {
              const isSelected = cat.id === selected;
              const yEnd = cat.top ? TOP_RIB_Y : BOTTOM_RIB_Y;
              const pillY = cat.top ? 14 : 190;
              const pillX = cat.xEnd - PILL_W / 2;

              return (
                <g
                  key={cat.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={isAr ? cat.name : cat.nameEn}
                  className="cursor-pointer focus:outline-none"
                  onClick={() => setSelected(cat.id)}
                  onKeyDown={(e) => handleBranchKeyDown(e, cat.id)}
                >
                  {/* Soft Glowing Halo for Active Rib */}
                  {isSelected && (
                    <line
                      x1={cat.xEnd}
                      y1={yEnd}
                      x2={cat.xJoin}
                      y2={SPINE_Y}
                      stroke={cat.accentSoft}
                      strokeWidth="9.5"
                      strokeLinecap="round"
                      strokeOpacity="0.38"
                      filter={`url(#${glowFilterId})`}
                    />
                  )}

                  {/* Main Diagonal Rib */}
                  <line
                    x1={cat.xEnd}
                    y1={yEnd}
                    x2={cat.xJoin}
                    y2={SPINE_Y}
                    stroke={isSelected ? cat.accent : '#64748b'}
                    strokeWidth={isSelected ? '4.2' : '2.5'}
                    strokeLinecap="round"
                    className="transition-all duration-200 motion-reduce:transition-none"
                  />
                  {/* Metallic Specular Line on Active Rib */}
                  {isSelected && (
                    <line
                      x1={cat.xEnd}
                      y1={yEnd}
                      x2={cat.xJoin}
                      y2={SPINE_Y}
                      stroke="#f8fafc"
                      strokeWidth="0.95"
                      strokeOpacity="0.72"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Spine Weld Joint Dot */}
                  <circle
                    cx={cat.xJoin}
                    cy={SPINE_Y}
                    r={isSelected ? '4.8' : '3.2'}
                    fill={isSelected ? cat.accent : '#e2e8f0'}
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />

                  {/* 3 Sub-Bones with Root-Cause Evidence Dots */}
                  {cat.causes.map((cause, idx) => {
                    const t = 0.24 + idx * 0.26;
                    const rx = cat.xEnd + (cat.xJoin - cat.xEnd) * t;
                    const ry = yEnd + (SPINE_Y - yEnd) * t;
                    const tipX = rx - SUB_BONE_LEN;
                    const dotColor = CAUSE_LEVEL_META[cause.kind].color;
                    return (
                      <g key={`${cat.id}-sub-${idx}`}>
                        <line
                          x1={tipX}
                          y1={ry}
                          x2={rx}
                          y2={ry}
                          stroke={isSelected ? cat.accent : '#94a3b8'}
                          strokeWidth={isSelected ? '2.1' : '1.4'}
                          strokeLinecap="round"
                          strokeOpacity={isSelected ? 0.95 : 0.72}
                        />
                        {isSelected && (
                          <circle
                            cx={tipX}
                            cy={ry}
                            r="6.2"
                            fill={dotColor}
                            fillOpacity="0.22"
                          />
                        )}
                        <circle
                          cx={tipX}
                          cy={ry}
                          r={isSelected ? '4.2' : '3.6'}
                          fill={dotColor}
                          stroke="#ffffff"
                          strokeWidth="1.2"
                        />
                      </g>
                    );
                  })}

                  {/* Sculpted Category Pill with Vector Icon */}
                  <g>
                    <rect
                      x={pillX}
                      y={pillY + 1.5}
                      width={PILL_W}
                      height={PILL_H}
                      rx="7"
                      fill="#0f172a"
                      fillOpacity={isSelected ? '0.28' : '0.1'}
                    />
                    <rect
                      x={pillX}
                      y={pillY}
                      width={PILL_W}
                      height={PILL_H}
                      rx="7"
                      fill={isSelected ? '#0f172a' : '#EFECE4'}
                      stroke={isSelected ? cat.accent : '#64748b'}
                      strokeWidth={isSelected ? '2' : '1.3'}
                      className="transition-colors duration-200 motion-reduce:transition-none"
                    />
                    {/* Color-Coded Side Accent Bar */}
                    <rect
                      x={pillX + 2}
                      y={pillY + 4}
                      width="3.5"
                      height={PILL_H - 8}
                      rx="1.75"
                      fill={cat.accent}
                    />
                    {/* Mini Vector Icon */}
                    <g
                      transform={`translate(${pillX + 17}, ${pillY + PILL_H / 2})`}
                    >
                      <CategoryIcon
                        id={cat.id}
                        color={isSelected ? cat.accentSoft : cat.accent}
                      />
                    </g>
                    <text
                      x={pillX + 67}
                      y={pillY + 17.5}
                      textAnchor="middle"
                      fill={isSelected ? '#f1f5f9' : '#0f172a'}
                      fontSize="9.3"
                      fontWeight="800"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {cat.shortEn}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Animated Signal Flow Dot along Selected Branch to Shaft Failure */}
            <g className="motion-reduce:hidden">
              <circle
                r="4.2"
                fill={active.accentSoft}
                stroke="#ffffff"
                strokeWidth="1.2"
                filter={`url(#${glowFilterId})`}
              >
                <animateMotion
                  dur="2.4s"
                  repeatCount="indefinite"
                  path={activeFlowPath}
                />
              </circle>
            </g>

            {/* Sleek 3D Beveled Fish-Head Failure Badge */}
            <g>
              {/* Soft Shadow */}
              <rect
                x="534"
                y="77"
                width="128"
                height="84"
                rx="12"
                fill="#0f172a"
                fillOpacity="0.22"
              />
              {/* Outer Beveled Chassis */}
              <rect
                x="532"
                y="74"
                width="130"
                height="84"
                rx="12"
                fill={`url(#${headOuterId})`}
                stroke="#475569"
                strokeWidth="1.5"
              />
              {/* Inner Recessed Screen */}
              <rect
                x="537"
                y="79"
                width="120"
                height="74"
                rx="8"
                fill={`url(#${headInnerId})`}
                stroke="#e11d48"
                strokeOpacity="0.65"
                strokeWidth="1.2"
              />
              {/* Corner Rivets */}
              <circle cx="543" cy="85" r="1.4" fill="#64748b" />
              <circle cx="651" cy="85" r="1.4" fill="#64748b" />
              <circle cx="543" cy="147" r="1.4" fill="#64748b" />
              <circle cx="651" cy="147" r="1.4" fill="#64748b" />

              {/* Cracked-Shaft Cutaway Vector Icon */}
              <g transform="translate(597, 108)">
                {/* Left Flange & Shaft Half */}
                <rect
                  x="-38"
                  y="-11"
                  width="6"
                  height="22"
                  rx="1.5"
                  fill={`url(#${shaftGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <path
                  d="M-32,-7 L-4,-7 L-1,-3 L-5,1 L-1,4 L-4,7 L-32,7 Z"
                  fill={`url(#${shaftGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />
                {/* Right Shaft Half & Flange (slightly offset to show fracture) */}
                <path
                  d="M3,-6 L32,-6 L32,8 L3,8 L6,4 L2,1 L6,-3 Z"
                  fill={`url(#${shaftGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />
                <rect
                  x="32"
                  y="-10"
                  width="6"
                  height="22"
                  rx="1.5"
                  fill={`url(#${shaftGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                {/* Jagged Crimson Fracture Bolt */}
                <polyline
                  points="0,-13 -3,-4 3,0 -2,5 1,14"
                  fill="none"
                  stroke="#fb7185"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter={`url(#${glowFilterId})`}
                />
              </g>

              {/* Clean Failure Label */}
              <text
                x="597"
                y="134"
                textAnchor="middle"
                fill="#fecdd3"
                fontSize="8.8"
                fontWeight="800"
                letterSpacing="0.8"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                SHAFT FAILURE
              </text>
              <text
                x="597"
                y="145"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="7.2"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {active.causes.length} / 18 LEADS
              </text>
            </g>
          </svg>
        </div>

        {/* Compact Root-Level Legend Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 rounded-lg border border-slate-300/90 bg-[#EFECE4]/80 px-4 py-1.5 text-[11px] font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
          {(['physical', 'human', 'latent'] as CauseKind[]).map((kind) => {
            const meta = CAUSE_LEVEL_META[kind];
            return (
              <span key={kind} className="inline-flex items-center gap-1.5">
                <span
                  className={`h-2.5 w-2.5 rounded-full ring-2 ${meta.dotCls}`}
                  aria-hidden="true"
                />
                <span>
                  {isAr ? (
                    <>
                      {meta.labelAr}{' '}
                      <span
                        dir="ltr"
                        className="font-mono text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                      >
                        ({meta.labelEn})
                      </span>
                    </>
                  ) : (
                    meta.labelEn
                  )}
                </span>
              </span>
            );
          })}
        </div>

        {/* 6 Clickable Category Cards with Cause-Level Count Dots */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const isSelected = cat.id === selected;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelected(cat.id)}
                className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-bold transition motion-reduce:transition-none ${
                  isSelected
                    ? 'border-slate-900 bg-[#0f172a] text-slate-100 ring-2 ring-sky-500 ring-offset-1 dark:border-sky-500/70 dark:ring-offset-slate-950'
                    : 'border-slate-300 bg-[#FBF9F4] text-slate-800 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate">
                    <span
                      dir="ltr"
                      className={`inline-block font-mono ${
                        isSelected
                          ? 'text-sky-300'
                          : 'text-sky-700 dark:text-sky-400'
                      }`}
                    >
                      {cat.pin}.
                    </span>{' '}
                    {isAr ? cat.name : cat.nameEn}
                  </span>
                  <span
                    className="inline-flex shrink-0 items-center gap-1"
                    aria-hidden="true"
                  >
                    {cat.causes.map((c, idx) => (
                      <span
                        key={`${cat.id}-dot-${idx}`}
                        className="h-2 w-2 rounded-full ring-1 ring-white/80 dark:ring-slate-900"
                        style={{
                          backgroundColor: CAUSE_LEVEL_META[c.kind].color,
                        }}
                      />
                    ))}
                  </span>
                </div>
                <span
                  className={`mt-1 block text-[10px] font-normal ${
                    isSelected
                      ? 'text-slate-300'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {isAr
                    ? `${cat.causes.length} أسباب محتملة`
                    : `${cat.causes.length} candidate causes`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Detail Cards */}
        <div className="rounded-lg border border-slate-300 bg-[#FBF9F4] p-4 dark:border-slate-700 dark:bg-slate-900/90">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              {isAr
                ? `الأسباب المحتملة تحت فئة: ${active.name}`
                : `Candidate causes under: ${active.nameEn}`}
            </p>
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-[#EFECE4] px-2.5 py-0.5 text-[10px] font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              dir="ltr"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: active.accent }}
              />
              {active.shortEn}
            </span>
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {active.causes.map((cause) => {
              const meta = CAUSE_LEVEL_META[cause.kind];
              return (
                <div
                  key={cause.text}
                  className="rounded-lg border border-slate-300 bg-[#EFECE4]/70 p-3 dark:border-slate-700 dark:bg-slate-800/70"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${meta.badgeCls}`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: meta.color }}
                      aria-hidden="true"
                    />
                    {isAr ? meta.badgeAr : meta.badgeEn}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {isAr ? renderWithLtrUnits(cause.text) : cause.textEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'الهدف الحقيقي للتحقيق هو السبب الكامن المؤسسي — معالجته تحمي كل المعدات المماثلة لا هذه المضخة وحدها.'
          : 'The real target of RCA is the latent organizational cause — fixing it protects every sister asset plant-wide.'}
      </figcaption>
    </figure>
  );
}
