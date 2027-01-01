import { useId, useState } from 'react';

interface CbmTechMatrixVisualProps {
  lang?: 'ar' | 'en';
}

interface TechEntry {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  earliness: number; // 0 (Point P) -> 100 (Point F)
  leadAr: string;
  leadEn: string;
  costAr: string;
  costEn: string;
  color: string;
  bestForAr: string;
  bestForEn: string;
  assetsAr: string;
  assetsEn: string;
  trapAr: string;
  trapEn: string;
}

const TECHS: TechEntry[] = [
  {
    id: 'ultrasound',
    code: 'UT',
    nameAr: 'الموجات فوق الصوتية',
    nameEn: 'Ultrasound',
    earliness: 12,
    leadAr: 'شهور إلى أسابيع',
    leadEn: 'Months to weeks',
    costAr: 'منخفض (1×)',
    costEn: 'Low (1×)',
    color: '#0284c7',
    bestForAr:
      'احتكاك المحامل المبكر، نقص التزييت، تسرب الهواء والغاز، تفريغ كهربائي جزئي (Corona).',
    bestForEn:
      'Early bearing friction, lubrication starvation, air/steam leaks, electrical corona.',
    assetsAr: 'محامل 6312، صمامات، مصائد بخار، قواطع كهربائية',
    assetsEn: 'Bearings 6312, valves, steam traps, switchgear',
    trapAr:
      'لا يعطي تشخيصاً طيفياً لترددات التروس مثل تحليل الاهتزازات، لذا يتكاملان معاً.',
    trapEn:
      'Does not replace FFT frequency spectra for diagnosing exact gear/shaft fault types.',
  },
  {
    id: 'oil',
    code: 'OA',
    nameAr: 'تحليل الزيوت والبرادة',
    nameEn: 'Oil Analysis / Tribology',
    earliness: 26,
    leadAr: 'شهور إلى أسابيع',
    leadEn: 'Months to weeks',
    costAr: 'منخفض–متوسط (2–5×)',
    costEn: 'Low–Mid (2–5×)',
    color: '#059669',
    bestForAr:
      'تآكل التروس الدقيق (Fe/Cu)، تدهور اللزوجة، تلوث الزيت بالماء أو الغبار.',
    bestForEn:
      'Fine gear wear debris (Fe/Cu), viscosity breakdown, water/dust contamination.',
    assetsAr: 'صناديق التروس، الأنظمة الهيدروليكية، التوربينات، الضواغط',
    assetsEn: 'Gearboxes, hydraulic systems, turbines, compressors',
    trapAr:
      'أخذ العينة من قاع الخزان الراكد يضلل التحليل؛ يجب السحب من مسار سريان نشط.',
    trapEn:
      'Sampling stagnant bottom sludge skews results; always pull from an active flow line.',
  },
  {
    id: 'vibration',
    code: 'VA',
    nameAr: 'تحليل الاهتزازات',
    nameEn: 'Vibration Analysis',
    earliness: 36,
    leadAr: 'أسابيع إلى شهور',
    leadEn: 'Weeks to months',
    costAr: 'متوسط (2–3×)',
    costEn: 'Medium (2–3×)',
    color: '#1482DB',
    bestForAr:
      'عدم الاتزان، عدم المحاذاة، التراخي الميكانيكي، عيوب المحامل والتروس (FFT).',
    bestForEn:
      'Unbalance, misalignment, looseness, bearing/gear mesh defects (FFT).',
    assetsAr: 'مضخات، مراوح، محركات، ضواغط دوّارة',
    assetsEn: 'Pumps, fans, motors, rotating compressors',
    trapAr:
      'يحتاج إلى تثبيت نقاط قياس مرجعية موحدة ومقارنة القراءات بخط أساس (Baseline).',
    trapEn:
      'Requires repeatable marked sensor pads and baseline trend comparisons.',
  },
  {
    id: 'mcsa',
    code: 'MCSA',
    nameAr: 'تحليل تيار المحرك',
    nameEn: 'Motor Current (MCSA)',
    earliness: 44,
    leadAr: 'أسابيع',
    leadEn: 'Weeks',
    costAr: 'متوسط (3–5×)',
    costEn: 'Medium (3–5×)',
    color: '#7c3aed',
    bestForAr:
      'كسر قضبان العضو الدوّار (Rotor Bars)، عدم تماثل الفجوة الهوائية، مشاكل الحمل الكهربائي.',
    bestForEn:
      'Broken rotor bars, air-gap eccentricity, stator/load electrical faults.',
    assetsAr: 'محركات الجهد المتوسط والغاطسة والمناطق المغلقة',
    assetsEn: 'MV motors, submersible pumps, inaccessible drives',
    trapAr:
      'ممتاز للأعطال الكهربائية الداخلية لكنه أقل حساسية لعيوب الشحم المبكرة من Ultrasound.',
    trapEn:
      'Excels at internal rotor/stator faults, less sensitive to early bearing lubrication.',
  },
  {
    id: 'thermography',
    code: 'IR',
    nameAr: 'التصوير الحراري',
    nameEn: 'IR Thermography',
    earliness: 68,
    leadAr: 'أيام إلى ساعات',
    leadEn: 'Days to hours',
    costAr: 'مرتفع (10×)',
    costEn: 'Late / High (10×)',
    color: '#d97706',
    bestForAr:
      'وصلات كهربائية مرتخية، نقاط ساخنة بالمحامل، تلف عزل حراري للأفران والمواسير.',
    bestForEn:
      'Loose electrical lugs, hot bearing housings, refractory/insulation breakdown.',
    assetsAr: 'لوحات التوزيع، المحولات، المحامل، الأفران',
    assetsEn: 'Switchgear, transformers, bearings, furnaces',
    trapAr:
      'في الأجزاء الميكانيكية يظهر الخلل حرارياً متأخراً مقارنة بالصوت والاهتزاز.',
    trapEn:
      'For rotating bearings, visible heat appears much later than ultrasound or vibration.',
  },
  {
    id: 'human',
    code: 'HS',
    nameAr: 'الحواس البشرية',
    nameEn: 'Human Senses',
    earliness: 92,
    leadAr: 'ساعات إلى دقائق',
    leadEn: 'Hours to minutes',
    costAr: 'باهظ جداً (25–40×)',
    costEn: 'Very High (25–40×)',
    color: '#dc2626',
    bestForAr:
      'ضوضاء طحن عالية، رائحة احتراق، تسرب واضح، دخان أو سخونة ملموسة.',
    bestForEn:
      'Loud grinding noise, burnt odor, visible leaks, smoke, hot casing.',
    assetsAr: 'آخر خط إنذار قبل النقطة F لكل المعدات',
    assetsEn: 'Last warning line before Point F on all assets',
    trapAr:
      'الاعتماد عليها كخطة صيانة أساسية يعني إدارة المصنع بنمط الطوارئ المكلف.',
    trapEn:
      'Relying on senses as primary CBM guarantees reactive firefighting and high cost.',
  },
];

const CURVE_X_START = 72;
const CURVE_X_END = 690;
const CURVE_Y_START = 32;
const CURVE_Y_END = 118;

function getPfPoint(earliness: number) {
  const t = earliness / 100;
  return {
    x: CURVE_X_START + t * (CURVE_X_END - CURVE_X_START),
    y: CURVE_Y_START + (CURVE_Y_END - CURVE_Y_START) * Math.pow(t, 2.05),
  };
}

const PF_CURVE_PATH = Array.from({ length: 51 }, (_, i) => {
  const p = getPfPoint(i * 2);
  return `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
}).join(' ');

const PF_AREA_PATH = `${PF_CURVE_PATH} L ${CURVE_X_END} ${CURVE_Y_END} L ${CURVE_X_START} ${CURVE_Y_END} Z`;

function TechVectorIcon({
  id,
  stroke = '#ffffff',
}: {
  id: string;
  stroke?: string;
}) {
  switch (id) {
    case 'ultrasound':
      return (
        <g fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round">
          <circle cx="-4" cy="0" r="1.4" fill={stroke} stroke="none" />
          <path d="M -0.5 -3 A 4.2 4.2 0 0 1 -0.5 3" />
          <path d="M 2.5 -5.2 A 7.2 7.2 0 0 1 2.5 5.2" />
        </g>
      );
    case 'oil':
      return (
        <path
          d="M 0 -6 C 3.8 -1.2 4.8 1.5 4.8 3.2 A 4.8 4.8 0 0 1 -4.8 3.2 C -4.8 1.5 -3.8 -1.2 0 -6 Z"
          fill={stroke}
        />
      );
    case 'vibration':
      return (
        <polyline
          points="-6.5,0 -4,0 -2.4,-4.5 -0.2,4.5 1.8,-3.5 3.6,2.5 5,0 6.5,0"
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case 'mcsa':
      return (
        <polygon
          points="1.2,-6.2 -4,0.8 -0.4,0.8 -1.6,6.2 4,-1 0.4,-1"
          fill={stroke}
        />
      );
    case 'thermography':
      return (
        <g fill="none" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round">
          <path d="M 0 -5.6 L 5 4.8 L -5 4.8 Z" />
          <circle cx="0" cy="1.8" r="1.6" fill={stroke} stroke="none" />
        </g>
      );
    default:
      return (
        <g fill="none" stroke={stroke} strokeWidth="1.4">
          <path d="M -6.2 0 Q 0 -4.8 6.2 0 Q 0 4.8 -6.2 0 Z" />
          <circle cx="0" cy="0" r="1.9" fill={stroke} stroke="none" />
        </g>
      );
  }
}

export default function CbmTechMatrixVisual({
  lang = 'ar',
}: CbmTechMatrixVisualProps) {
  const [activeId, setActiveId] = useState<string>('ultrasound');
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const isAr = lang === 'ar';
  const active = TECHS.find((t) => t.id === activeId) ?? TECHS[0];
  const activePt = getPfPoint(active.earliness);

  const curveGradId = `${uid}-curve-grad`;
  const arrowId = `${uid}-arrow`;
  const gridId = `${uid}-pf-grid`;
  const clipRightId = `${uid}-clip-window`;

  const windowWidth = Math.max(0, CURVE_X_END - activePt.x);
  const windowMidX = (activePt.x + CURVE_X_END) / 2;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: اختيار تقنية الكشف المناسبة وفق موقعها على منحنى P-F ونوع العطل المستهدف.'
          : 'Learning objective: Select the right CBM/PdM technology by matching its P-F earliness with the target failure mode.'}
      </div>

      {/* Compact P-F Curve SVG strip synced to active technology */}
      <div className="border-b border-slate-300 bg-[#F7F5F0] px-4 py-3 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300/90 bg-white dark:border-slate-700 dark:bg-slate-900">
          <svg
            viewBox="0 0 760 155"
            className="block h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? `منحنى P-F يعرض موقع تقنية ${active.nameAr} ونافذة التخطيط المتبقية حتى النقطة F`
                : `P-F curve showing ${active.nameEn} detection pin and remaining planning window to Point F`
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
                  stroke="#e2e8f0"
                  strokeWidth="0.6"
                  opacity="0.7"
                />
              </pattern>

              <linearGradient
                id={curveGradId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="35%" stopColor="#059669" />
                <stop offset="68%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>

              <marker
                id={arrowId}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={active.color} />
              </marker>

              <clipPath id={clipRightId}>
                <rect
                  x={activePt.x}
                  y={CURVE_Y_START - 4}
                  width={windowWidth + 2}
                  height={CURVE_Y_END - CURVE_Y_START + 8}
                />
              </clipPath>
            </defs>

            <rect width="760" height="155" fill={`url(#${gridId})`} />

            {/* Axes */}
            <line
              x1="56"
              y1="22"
              x2="56"
              y2={CURVE_Y_END}
              stroke="#64748b"
              strokeWidth="1.4"
            />
            <line
              x1="56"
              y1={CURVE_Y_END}
              x2="718"
              y2={CURVE_Y_END}
              stroke="#64748b"
              strokeWidth="1.4"
            />

            {/* Highlighted planning window area under curve from active pin to Point F */}
            <path
              d={PF_AREA_PATH}
              fill={active.color}
              fillOpacity="0.14"
              clipPath={`url(#${clipRightId})`}
            />

            {/* Dashed vertical drop line from active pin to X-axis */}
            <line
              x1={activePt.x}
              y1={activePt.y}
              x2={activePt.x}
              y2={CURVE_Y_END}
              stroke={active.color}
              strokeWidth="1.4"
              strokeDasharray="3.5 3"
            />

            {/* P-F decaying curve */}
            <path
              d={PF_CURVE_PATH}
              fill="none"
              stroke={`url(#${curveGradId})`}
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Point P & Point F markers */}
            <circle
              cx={CURVE_X_START}
              cy={CURVE_Y_START}
              r="4.5"
              fill="#0284c7"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text
              x={CURVE_X_START - 12}
              y={CURVE_Y_START + 4}
              textAnchor="end"
              fill="#0369a1"
              fontSize="11"
              fontWeight="900"
              fontFamily="monospace"
            >
              P
            </text>

            <circle
              cx={CURVE_X_END}
              cy={CURVE_Y_END}
              r="5"
              fill="#dc2626"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text
              x={CURVE_X_END + 10}
              y={CURVE_Y_END + 4}
              textAnchor="start"
              fill="#b91c1c"
              fontSize="11"
              fontWeight="900"
              fontFamily="monospace"
            >
              F
            </text>

            {/* All 6 technology pins (clickable) */}
            {TECHS.map((t) => {
              const pt = getPfPoint(t.earliness);
              const isSel = t.id === activeId;
              return (
                <g
                  key={t.id}
                  onClick={() => setActiveId(t.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={isAr ? t.nameAr : t.nameEn}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(t.id);
                    }
                  }}
                >
                  {isSel ? (
                    <>
                      {/* Outer halo */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="18"
                        fill={t.color}
                        fillOpacity="0.16"
                      />
                      {/* Elevated icon badge */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="12"
                        fill={t.color}
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      <g transform={`translate(${pt.x}, ${pt.y})`}>
                        <TechVectorIcon id={t.id} stroke="#ffffff" />
                      </g>
                    </>
                  ) : (
                    <>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="7"
                        fill="#ffffff"
                        stroke={t.color}
                        strokeWidth="2"
                      />
                      <circle cx={pt.x} cy={pt.y} r="2.8" fill={t.color} />
                    </>
                  )}
                  {/* Compact code label */}
                  <text
                    x={pt.x}
                    y={isSel ? Math.max(15, pt.y - 16) : pt.y + 18}
                    textAnchor="middle"
                    fill={isSel ? t.color : '#475569'}
                    fontSize={isSel ? '10' : '8.5'}
                    fontWeight={isSel ? '900' : '700'}
                    fontFamily="monospace"
                  >
                    {t.code}
                  </text>
                </g>
              );
            })}

            {/* Planning-window horizontal double arrow from active pin to Point F */}
            <line
              x1={activePt.x + 4}
              y1="138"
              x2={CURVE_X_END - 4}
              y2="138"
              stroke={active.color}
              strokeWidth="2"
              markerStart={`url(#${arrowId})`}
              markerEnd={`url(#${arrowId})`}
            />
            {windowWidth > 110 && (
              <>
                <rect
                  x={windowMidX - 66}
                  y="129"
                  width="132"
                  height="17"
                  rx="8.5"
                  fill={active.color}
                />
                <text
                  x={windowMidX}
                  y="140.5"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9.2"
                  fontWeight="800"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? active.leadAr : active.leadEn}
                </text>
              </>
            )}

            {/* Vertical axis caption */}
            <text
              x="22"
              y="72"
              textAnchor="middle"
              fill="#64748b"
              fontSize="8.5"
              fontWeight="700"
              transform="rotate(-90 22 72)"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'حالة الأصل' : 'CONDITION'}
            </text>
          </svg>
        </div>
      </div>

      <div className="grid gap-4 p-5 lg:grid-cols-12">
        {/* Heatmap / Earliness Explorer Rows */}
        <div className="space-y-2 lg:col-span-7">
          <div className="flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            <span>{isAr ? 'التقنية' : 'Technology'}</span>
            <span dir="ltr">P (Early) ──────► F (Late)</span>
          </div>

          {TECHS.map((t) => {
            const isSel = t.id === activeId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveId(t.id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-start transition motion-reduce:transition-none ${
                  isSel
                    ? 'border-slate-900 bg-white shadow-sm dark:border-sky-400 dark:bg-slate-800'
                    : 'border-slate-300/90 bg-[#F7F5F0] hover:bg-white dark:border-slate-700 dark:bg-slate-950/40 dark:hover:bg-slate-800/70'
                }`}
              >
                <span
                  className="flex h-7 w-11 shrink-0 items-center justify-center rounded font-mono text-[10px] font-extrabold text-white"
                  style={{ backgroundColor: t.color }}
                >
                  {t.code}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="truncate">
                      {isAr ? t.nameAr : t.nameEn}
                    </span>
                    <span
                      dir="ltr"
                      className="shrink-0 font-mono text-[10px]"
                      style={{ color: t.color }}
                    >
                      {isAr ? t.costAr : t.costEn}
                    </span>
                  </div>
                  {/* P-F horizontal position bar */}
                  <div className="relative mt-1.5 h-2 w-full rounded-full bg-gradient-to-r from-sky-200 via-amber-200 to-rose-300 dark:from-sky-900/60 dark:via-amber-900/50 dark:to-rose-900/60">
                    <span
                      className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                      style={{
                        left: `${t.earliness}%`,
                        backgroundColor: t.color,
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Technology Inspector Card */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-300 bg-[#F7F5F0] p-4 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="rounded px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                style={{ backgroundColor: active.color }}
              >
                {active.code}
              </span>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {isAr ? active.nameAr : active.nameEn}
              </h4>
            </div>

            <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
              <div className="rounded-md border border-slate-200 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900">
                <div className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                  {isAr
                    ? 'أفضل أنماط الفشل التي ترصدها'
                    : 'Best Failure Modes Detected'}
                </div>
                <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">
                  {isAr ? active.bestForAr : active.bestForEn}
                </p>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900">
                <div className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                  {isAr ? 'أبرز المعدات المستهدفة' : 'Primary Target Assets'}
                </div>
                <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">
                  {isAr ? active.assetsAr : active.assetsEn}
                </p>
              </div>

              <div
                className="rounded-md border-s-4 bg-white p-2.5 dark:bg-slate-900"
                style={{ borderInlineStartColor: active.color }}
              >
                <div className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                  {isAr
                    ? 'ملاحظة فنية / فخ شائع'
                    : 'Field Limitation / Exam Trap'}
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  {isAr ? active.trapAr : active.trapEn}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#0f172a] p-3 text-center text-white">
            <div>
              <div className="text-[9.5px] font-semibold text-slate-300">
                {isAr ? 'المهلة الزمنية' : 'Lead Time'}
              </div>
              <div className="mt-0.5 text-xs font-bold text-sky-400">
                {isAr ? active.leadAr : active.leadEn}
              </div>
            </div>
            <div>
              <div className="text-[9.5px] font-semibold text-slate-300">
                {isAr ? 'مستوى التكلفة' : 'Cost Level'}
              </div>
              <div
                dir="ltr"
                className="mt-0.5 text-xs font-bold"
                style={{ color: active.color }}
              >
                {isAr ? active.costAr : active.costEn}
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
