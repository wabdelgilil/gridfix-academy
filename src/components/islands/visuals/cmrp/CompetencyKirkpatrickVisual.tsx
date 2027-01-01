import { useId, useState } from 'react';

interface CompetencyKirkpatrickVisualProps {
  lang?: 'ar' | 'en';
}

interface LevelSpec {
  level: 1 | 2 | 3 | 4;
  code: string;
  titleAr: string;
  titleEn: string;
  quoteAr: string;
  quoteEn: string;
  evidenceAr: string;
  evidenceEn: string;
  fill: string;
  stroke: string;
  textDark: string;
  roiZone: boolean;
  captionAr: string;
  captionEn: string;
}

const LEVELS: LevelSpec[] = [
  {
    level: 1,
    code: 'L1',
    titleAr: 'رد الفعل',
    titleEn: 'Reaction',
    quoteAr: 'القهوة كانت ممتازة!',
    quoteEn: 'Loved the coffee!',
    evidenceAr: 'استبيان انطباع نهاية الدورة',
    evidenceEn: 'Post-course smile sheet',
    fill: '#E2E8F0',
    stroke: '#64748B',
    textDark: '#334155',
    roiZone: false,
    captionAr:
      'المستوى 1 (رد الفعل) يقيس الرضا عن القاعة والمدرب فقط؛ الحصول على 95% هنا لا يثبت اكتساب مهارة أو تراجع أعطال.',
    captionEn:
      'Level 1 (Reaction) only measures how trainees felt about the room and instructor; a 95% smile sheet proves zero skill transfer.',
  },
  {
    level: 2,
    code: 'L2',
    titleAr: 'التعلّم',
    titleEn: 'Learning',
    quoteAr: 'نجحت في الاختبار',
    quoteEn: 'Passed the quiz',
    evidenceAr: 'اختبار نظري أو تمرين قاعة',
    evidenceEn: 'Written test / bench demo',
    fill: '#FDE68A',
    stroke: '#B45309',
    textDark: '#78350F',
    roiZone: false,
    captionAr:
      'المستوى 2 (التعلّم) يثبت استيعاب المعرفة داخل القاعة، لكنه لا يضمن أن الفني سيطبقها تحت ضغط الوردية.',
    captionEn:
      'Level 2 (Learning) confirms concepts were grasped in class, yet does not guarantee they survive real shift pressure on the floor.',
  },
  {
    level: 3,
    code: 'L3',
    titleAr: 'السلوك الميداني',
    titleEn: 'Behavior',
    quoteAr: 'أستخدم الليزر يومياً',
    quoteEn: 'Uses laser tool daily',
    evidenceAr: 'ملاحظة ميدانية بعد 30–90 يوماً',
    evidenceEn: 'Field audit 30–90 days later',
    fill: '#BAE6FD',
    stroke: '#0369A1',
    textDark: '#0C4A6E',
    roiZone: true,
    captionAr:
      'المستوى 3 (السلوك) هو بداية الأثر الحقيقي: هل غيّر الفني عاداته الفعلية ويطبق المحاذاة بالليزر والتسخين الحثي على المعدة؟',
    captionEn:
      'Level 3 (Behavior) marks where real impact begins: field audits verify the technician actually uses the laser and induction heater on live jobs.',
  },
  {
    level: 4,
    code: 'L4',
    titleAr: 'النتائج والعائد',
    titleEn: 'Results & ROI',
    quoteAr: 'ارتفع MTBF وتراجع الإعادة!',
    quoteEn: 'MTBF up, rework down!',
    evidenceAr: 'مؤشرات المصنع والتكلفة الفعلية',
    evidenceEn: 'Plant KPIs & cost avoidance',
    fill: '#A7F3D0',
    stroke: '#047857',
    textDark: '#064E3B',
    roiZone: true,
    captionAr:
      'المستوى 4 (النتائج) يربط التدريب مباشرة بأرقام المصنع: انخفاض أعطال عدم المحاذاة، تراجع إعادة العمل، وارتفاع MTBF.',
    captionEn:
      'Level 4 (Results) links training directly to plant outcomes: fewer misalignment failures, lower rework, and measurably higher MTBF.',
  },
];

export default function CompetencyKirkpatrickVisual({
  lang = 'ar',
}: CompetencyKirkpatrickVisualProps) {
  const [selected, setSelected] = useState<1 | 2 | 3 | 4>(4);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const bgGradId = `${uid}-paper`;
  const active = LEVELS.find((l) => l.level === selected) ?? LEVELS[3];

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  // 4-step ascending flight-simulator staircase geometry (bottom-left L1 -> top-right L4)
  const steps = [
    { level: 1 as const, x: 56, y: 212, w: 150, h: 48 },
    { level: 2 as const, x: 206, y: 162, w: 150, h: 98 },
    { level: 3 as const, x: 356, y: 112, w: 150, h: 148 },
    { level: 4 as const, x: 506, y: 62, w: 164, h: 198 },
  ];

  // Climber coordinates standing on top of the selected step
  const activeStep = steps.find((s) => s.level === selected) ?? steps[3];
  const climberX = activeStep.x + activeStep.w * 0.5;
  const climberY = activeStep.y;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'سُلّم كيركباتريك الرباعي: أين يتوقف التدريب الشكلي وأين يبدأ العائد الحقيقي؟'
            : 'Kirkpatrick 4-Level Staircase: Where Weak Programs Stop vs. Real ROI'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          L1 → L4 ROI Model
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 296"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `سلم كيركباتريك يوضح المستوى ${active.level}: ${active.titleAr}`
              : `Kirkpatrick staircase highlighting Level ${active.level}: ${active.titleEn}`
          }
        >
          <defs>
            <linearGradient id={bgGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#EFEADE" />
            </linearGradient>
          </defs>

          <rect width="760" height="296" fill={`url(#${bgGradId})`} />

          {/* Background vertical zone divider between weak (L1-L2) and real ROI (L3-L4) */}
          <rect
            x="48"
            y="24"
            width="308"
            height="236"
            rx="10"
            fill="#F1F5F9"
            fillOpacity="0.65"
          />
          <rect
            x="356"
            y="24"
            width="324"
            height="236"
            rx="10"
            fill="#ECFDF5"
            fillOpacity="0.7"
          />
          <line
            x1="356"
            y1="20"
            x2="356"
            y2="264"
            stroke="#059669"
            strokeWidth="2"
            strokeDasharray="6 5"
          />

          {/* Zone top labels */}
          <text
            x="202"
            y="42"
            textAnchor="middle"
            fill="#64748B"
            fontSize="10.5"
            fontWeight="800"
            style={arabicTextStyle}
          >
            {isAr
              ? 'منطقة الانطباع والقاعة (لا تثبت أثراً)'
              : 'Classroom & Smile-Sheet Zone'}
          </text>
          <text
            x="518"
            y="42"
            textAnchor="middle"
            fill="#047857"
            fontSize="10.5"
            fontWeight="800"
            style={arabicTextStyle}
          >
            {isAr
              ? 'منطقة العائد الحقيقي (ROI و MTBF)'
              : 'Real Value & ROI Zone'}
          </text>

          {/* Staircase blocks */}
          {steps.map((st) => {
            const spec = LEVELS[st.level - 1];
            const isSel = st.level === selected;
            const isPassed = st.level <= selected;
            return (
              <g
                key={st.level}
                onClick={() => setSelected(st.level)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={st.x}
                  y={st.y}
                  width={st.w}
                  height={st.h}
                  rx="8"
                  fill={spec.fill}
                  fillOpacity={isPassed ? 1 : 0.45}
                  stroke={isSel ? spec.stroke : '#94A3B8'}
                  strokeWidth={isSel ? 2.8 : 1.2}
                />
                {/* Top tread highlight */}
                <line
                  x1={st.x + 8}
                  y1={st.y + 4}
                  x2={st.x + st.w - 8}
                  y2={st.y + 4}
                  stroke="#FFFFFF"
                  strokeOpacity="0.8"
                  strokeWidth="2.5"
                />
                {/* Level code badge */}
                <rect
                  x={st.x + st.w / 2 - 20}
                  y={st.y + 10}
                  width="40"
                  height="18"
                  rx="9"
                  fill={spec.stroke}
                />
                <text
                  x={st.x + st.w / 2}
                  y={st.y + 22.5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {spec.code}
                </text>
                {/* Title inside block */}
                <text
                  x={st.x + st.w / 2}
                  y={st.y + 40}
                  textAnchor="middle"
                  fill={spec.textDark}
                  fontSize="11.5"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? spec.titleAr : spec.titleEn}
                </text>
                {/* Quote for taller blocks */}
                {st.level >= 2 && (
                  <text
                    x={st.x + st.w / 2}
                    y={st.y + 62}
                    textAnchor="middle"
                    fill={spec.textDark}
                    fontSize="9.5"
                    fontWeight="600"
                    opacity="0.9"
                    style={arabicTextStyle}
                  >
                    {isAr ? spec.quoteAr : spec.quoteEn}
                  </text>
                )}
              </g>
            );
          })}

          {/* Subtle ascending arrow behind steps */}
          <path
            d="M 80 198 L 620 52"
            fill="none"
            stroke="#0F766E"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.4"
          />

          {/* Flag at L4 peak */}
          <g transform="translate(652, 62)">
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-36"
              stroke="#065F46"
              strokeWidth="2.5"
            />
            <path d="M 0 -36 L 34 -27 L 0 -17 Z" fill="#10B981" />
          </g>

          {/* Moving minimalist climber figure standing on selected step */}
          <g
            style={{
              transform: `translate(${climberX - 58}px, ${climberY - 40}px)`,
              transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="motion-reduce:transition-none"
          >
            {/* Helmet head */}
            <circle cx="0" cy="6" r="7" fill="#0F172A" />
            <path d="M -8 4 Q 0 -6 8 4 Z" fill="#F59E0B" />
            {/* Torso */}
            <rect
              x="-5.5"
              y="14"
              width="11"
              height="14"
              rx="3"
              fill="#0284C7"
            />
            {/* Legs */}
            <line
              x1="-3"
              y1="28"
              x2="-5"
              y2="40"
              stroke="#1E293B"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="3"
              y1="28"
              x2="6"
              y2="40"
              stroke="#1E293B"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Floor baseline */}
          <line
            x1="36"
            y1="260"
            x2="724"
            y2="260"
            stroke="#475569"
            strokeWidth="2"
          />

          {/* Compact evidence tag under baseline */}
          <rect
            x="170"
            y="268"
            width="420"
            height="22"
            rx="11"
            fill="#FFFFFF"
            stroke={active.stroke}
            strokeWidth="1.4"
          />
          <text
            x="380"
            y="282.5"
            textAnchor="middle"
            fill={active.textDark}
            fontSize="10"
            fontWeight="700"
            style={arabicTextStyle}
          >
            {isAr
              ? `الدليل الفعلي (${active.code}): ${active.evidenceAr}`
              : `Verification (${active.code}): ${active.evidenceEn}`}
          </text>
        </svg>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          {LEVELS.map((l) => {
            const isSel = l.level === selected;
            return (
              <button
                key={l.level}
                type="button"
                onClick={() => setSelected(l.level)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                  isSel
                    ? 'text-white shadow-sm'
                    : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
                style={isSel ? { backgroundColor: l.stroke } : undefined}
              >
                <span dir="ltr">{l.code}</span> {isAr ? l.titleAr : l.titleEn}
              </button>
            );
          })}
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr ? active.captionAr : active.captionEn}
        </figcaption>
      </div>
    </figure>
  );
}
