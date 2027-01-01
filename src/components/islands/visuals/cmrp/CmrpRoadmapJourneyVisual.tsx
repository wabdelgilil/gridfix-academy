import { useId, useState } from 'react';

interface CmrpRoadmapJourneyVisualProps {
  lang?: 'ar' | 'en';
}

interface StopNode {
  id: string;
  code: string;
  x: number;
  y: number;
  color: string;
  titleAr: string;
  titleEn: string;
  lessonsAr: string;
  lessonsEn: string;
  questionAr: string;
  questionEn: string;
}

const STOPS: StopNode[] = [
  {
    id: 'start',
    code: '0.1',
    x: 68,
    y: 214,
    color: '#0284c7',
    titleAr: 'نقطة الانطلاق: الصورة الكبيرة',
    titleEn: 'Starter Camp: The Big Picture',
    lessonsAr: 'درس 0.1',
    lessonsEn: 'Lesson 0.1',
    questionAr: 'ما الفرق بين الصيانة والموثوقية، وكيف تترابط أجزاء المصنع؟',
    questionEn:
      'How do maintenance and reliability differ, and how does the plant connect?',
  },
  {
    id: 's1',
    code: 'S1',
    x: 158,
    y: 168,
    color: '#2563eb',
    titleAr: 'المحطة 1: أنماط الأعطال ومنحنى P-F',
    titleEn: 'Station 1: Failure Patterns & P-F',
    lessonsAr: 'دروس 1.1 – 1.2',
    lessonsEn: 'Lessons 1.1 – 1.2',
    questionAr: 'لماذا يفشل أغلب المعدات عشوائياً، وكيف نرصد العطل مبكراً؟',
    questionEn:
      'Why do most assets fail randomly, and how do we catch early warnings?',
  },
  {
    id: 's2',
    code: 'S2',
    x: 266,
    y: 196,
    color: '#4f46e5',
    titleAr: 'المحطة 2: استراتيجية الأصول و RCM',
    titleEn: 'Station 2: Asset Strategy & RCM',
    lessonsAr: 'دروس 2.1 – 2.4',
    lessonsEn: 'Lessons 2.1 – 2.4',
    questionAr: 'أي معدة نحمي أولاً، وما التكتيك الأنسب (CBM أم PM أم RTF)؟',
    questionEn:
      'Which asset matters most, and which tactic fits its failure physics?',
  },
  {
    id: 's3',
    code: 'S3',
    x: 374,
    y: 132,
    color: '#0d9488',
    titleAr: 'المحطة 3: موثوقية العمليات',
    titleEn: 'Station 3: Process Reliability',
    lessonsAr: 'دروس 3.1 – 3.3',
    lessonsEn: 'Lessons 3.1 – 3.3',
    questionAr:
      'أين يختنق خط الإنتاج، وما الجذر الحقيقي وراء الأعطال المتكررة؟',
    questionEn:
      'Where is the line bottleneck, and what root cause drives repeat losses?',
  },
  {
    id: 's4',
    code: 'S4',
    x: 478,
    y: 170,
    color: '#ea580c',
    titleAr: 'المحطة 4: محرك إدارة العمل و CMMS',
    titleEn: 'Station 4: Work Management Engine',
    lessonsAr: 'دروس 4.1 – 4.5',
    lessonsEn: 'Lessons 4.1 – 4.5',
    questionAr: 'كيف نرفع إنتاجية الفنيين ونحوّل العطل إلى أمر شغل مخطط ومجدول؟',
    questionEn:
      'How do we turn defects into planned, kitted, scheduled work orders?',
  },
  {
    id: 's5',
    code: 'S5',
    x: 564,
    y: 108,
    color: '#7c3aed',
    titleAr: 'المحطة 5: البشر والقيادة',
    titleEn: 'Station 5: People & Leadership',
    lessonsAr: 'دروس 5.1 – 5.3',
    lessonsEn: 'Lessons 5.1 – 5.3',
    questionAr:
      'كيف نوزع الصلاحيات (RACI) ونقود الفريق بثقافة موثوقية مستدامة؟',
    questionEn:
      'How do we align roles (RACI) and lead sustainable reliability habits?',
  },
  {
    id: 's6',
    code: 'S6',
    x: 636,
    y: 136,
    color: '#d97706',
    titleAr: 'المحطة 6: المال والسلامة (EHS)',
    titleEn: 'Station 6: Finance & Safety (EHS)',
    lessonsAr: 'دروس 6.1 – 6.3',
    lessonsEn: 'Lessons 6.1 – 6.3',
    questionAr: 'كيف نثبت قيمة الصيانة بلغة الإدارة العليا ونحمي الأرواح؟',
    questionEn:
      'How do we prove maintenance value in CFO terms while protecting lives?',
  },
  {
    id: 'final',
    code: '7.1',
    x: 702,
    y: 66,
    color: '#16a34a',
    titleAr: 'القمة: محاكي امتحان CMRP',
    titleEn: 'Summit: Full CMRP Mock Exam',
    lessonsAr: 'درس 7.1 (110 سؤال)',
    lessonsEn: 'Lesson 7.1 (110 Qs)',
    questionAr: 'هل أصبحت جاهزاً لاجتياز 110 سيناريوهات في 150 دقيقة بثقة؟',
    questionEn:
      'Ready to conquer 110 exam scenarios in 150 minutes with confidence?',
  },
];

export default function CmrpRoadmapJourneyVisual({
  lang = 'ar',
}: CmrpRoadmapJourneyVisualProps) {
  const isAr = lang === 'ar';
  const [selectedId, setSelectedId] = useState<string>('start');
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const active = STOPS.find((s) => s.id === selectedId) ?? STOPS[0];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'رحلة الكورس الكاملة: من الصفر (0.1) إلى قمة الامتحان (7.1)'
            : 'Complete Course Journey Trail: From Zero (0.1) to Exam Summit (7.1)'}
        </span>
        <span
          className="rounded px-2 py-0.5 text-[11px] font-bold text-white"
          style={{ backgroundColor: active.color }}
        >
          {isAr ? active.lessonsAr : active.lessonsEn}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300/80 bg-[#F4F1E8] dark:border-slate-700 dark:bg-slate-900">
          <svg
            viewBox="0 0 760 264"
            className="mx-auto block h-auto w-full max-w-[760px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'خريطة طريق متعرجة توضح تسلسل محطات كورس CMRP من 0.1 حتى 7.1'
                : 'Winding illustrated course trail connecting all CMRP stations from 0.1 through 7.1'
            }
          >
            <defs>
              <linearGradient
                id={`${uid}-sky`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e3eff5" />
                <stop offset="100%" stopColor="#f4f1e8" />
              </linearGradient>
              <linearGradient
                id={`${uid}-hill-far`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#cfe0d6" />
                <stop offset="100%" stopColor="#dce6da" />
              </linearGradient>
              <linearGradient
                id={`${uid}-hill-near`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#d8e3cd" />
                <stop offset="100%" stopColor="#ebe4d1" />
              </linearGradient>
            </defs>

            {/* Sky backdrop */}
            <rect
              x="0"
              y="0"
              width="760"
              height="264"
              fill={`url(#${uid}-sky)`}
            />

            {/* Sun & clouds */}
            <circle cx="698" cy="46" r="24" fill="#fde68a" opacity="0.7" />
            <path
              d="M 110 56 Q 124 42 144 48 Q 160 36 178 48 Q 190 50 186 60 L 106 60 Z"
              fill="#ffffff"
              opacity="0.75"
            />
            <path
              d="M 390 48 Q 402 36 420 40 Q 434 32 448 42 Q 460 44 456 52 L 386 52 Z"
              fill="#ffffff"
              opacity="0.65"
            />

            {/* Distant summit ridge */}
            <path
              d="M 0 180 Q 120 132 248 166 Q 388 112 528 134 Q 642 66 760 98 L 760 264 L 0 264 Z"
              fill={`url(#${uid}-hill-far)`}
            />
            {/* Foreground rolling hill */}
            <path
              d="M 0 212 Q 160 176 312 204 Q 470 162 612 184 Q 700 144 760 160 L 760 264 L 0 264 Z"
              fill={`url(#${uid}-hill-near)`}
            />

            {/* Winding S-curve trail */}
            <path
              d="M 68 214 C 110 214, 120 168, 158 168 C 206 168, 218 196, 266 196 C 320 196, 326 132, 374 132 C 424 132, 430 170, 478 170 C 522 170, 526 108, 564 108 C 600 108, 604 136, 636 136 C 674 136, 672 86, 702 66"
              fill="none"
              stroke="#d6cbb2"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M 68 214 C 110 214, 120 168, 158 168 C 206 168, 218 196, 266 196 C 320 196, 326 132, 374 132 C 424 132, 430 170, 478 170 C 522 170, 526 108, 564 108 C 600 108, 604 136, 636 136 C 674 136, 672 86, 702 66"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3"
              strokeDasharray="8 8"
              strokeLinecap="round"
              opacity="0.85"
            />

            {/* Minimalist pine trees for depth */}
            {[
              { x: 112, y: 204 },
              { x: 224, y: 174 },
              { x: 320, y: 186 },
              { x: 432, y: 138 },
              { x: 522, y: 146 },
              { x: 668, y: 158 },
            ].map((tree) => (
              <g key={`${tree.x}-${tree.y}`} opacity="0.6">
                <rect
                  x={tree.x - 1.5}
                  y={tree.y + 8}
                  width="3"
                  height="6"
                  fill="#78350f"
                />
                <polygon
                  points={`${tree.x},${tree.y - 8} ${tree.x - 8},${tree.y + 9} ${tree.x + 8},${tree.y + 9}`}
                  fill="#4d7c6f"
                />
              </g>
            ))}

            {/* 8 Interactive Station Flags */}
            {STOPS.map((stop) => {
              const isSelected = stop.id === selectedId;
              return (
                <g
                  key={stop.id}
                  onClick={() => setSelectedId(stop.id)}
                  className="cursor-pointer"
                >
                  {/* Ground ring */}
                  <ellipse
                    cx={stop.x}
                    cy={stop.y + 3}
                    rx={isSelected ? 16 : 11}
                    ry={isSelected ? 7 : 5}
                    fill={stop.color}
                    opacity={isSelected ? 0.28 : 0.16}
                  />
                  {/* Flagpole */}
                  <line
                    x1={stop.x}
                    y1={stop.y}
                    x2={stop.x}
                    y2={stop.y - (isSelected ? 36 : 28)}
                    stroke="#0f172a"
                    strokeWidth={isSelected ? 2.8 : 2}
                    strokeLinecap="round"
                  />
                  {/* Flag pennant */}
                  <polygon
                    points={`${stop.x},${stop.y - (isSelected ? 36 : 28)} ${stop.x + (isSelected ? 26 : 20)},${stop.y - (isSelected ? 29 : 22)} ${stop.x},${stop.y - (isSelected ? 22 : 16)}`}
                    fill={stop.color}
                  />
                  {/* Circular marker node */}
                  <circle
                    cx={stop.x}
                    cy={stop.y}
                    r={isSelected ? 13 : 10}
                    fill={isSelected ? stop.color : '#FAF7F0'}
                    stroke={stop.color}
                    strokeWidth="2.6"
                  />
                  <text
                    x={stop.x}
                    y={stop.y + 3.5}
                    textAnchor="middle"
                    fontSize={isSelected ? 9.5 : 8.5}
                    fontWeight="900"
                    fill={isSelected ? '#ffffff' : '#0f172a'}
                  >
                    {stop.code}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Single-line focused station question strip */}
        <div
          className="mt-4 rounded-lg border-s-4 bg-white p-3.5 shadow-sm dark:bg-slate-900"
          style={{ borderColor: active.color }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="!m-0 text-sm font-extrabold text-slate-900 dark:text-white">
              {isAr ? active.titleAr : active.titleEn}
            </h4>
            <span
              className="rounded px-2 py-0.5 font-mono text-[11px] font-bold text-white"
              style={{ backgroundColor: active.color }}
            >
              {active.code}
            </span>
          </div>
          <p className="!mb-0 !mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {isAr ? active.questionAr : active.questionEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
