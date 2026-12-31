import { useId, useState, type ReactNode } from 'react';

interface PlannerVsSchedulerVisualProps {
  lang?: 'ar' | 'en';
}

type LaneId = 'planner' | 'scheduler' | 'supervisor';

interface TaskCard {
  id: string;
  owner: LaneId;
  ar: { label: ReactNode; reason: string };
  en: { label: string; reason: string };
}

const TASKS: TaskCard[] = [
  {
    id: 'parts',
    owner: 'planner',
    ar: {
      label: (
        <>
          حجز مانع التسرب{' '}
          <span dir="ltr" className="font-mono">
            #4412
          </span>{' '}
          وتحديد خطوات الفك
        </>
      ),
      reason:
        'المخطط (Planner) يجيب عن سؤال: ماذا وكيف؟ ويجهز المواد والخطوات لأسابيع قادمة قبل الجدولة.',
    },
    en: {
      label: 'Reserve seal #4412 & write teardown steps',
      reason:
        'The Planner answers What & How — staging materials and job steps for future weeks before scheduling.',
    },
  },
  {
    id: 'permits',
    owner: 'planner',
    ar: {
      label: (
        <>
          تحديد تصاريح{' '}
          <span dir="ltr" className="font-mono">
            LOTO
          </span>{' '}
          وعزم ربط المسامير
        </>
      ),
      reason:
        'متطلبات السلامة والعزل والمواصفات الفنية جزء أساسي من حزمة العمل التي يبنيها المخطط.',
    },
    en: {
      label: 'Specify LOTO isolation & bolt torque values',
      reason:
        'Safety permits, isolation points, and torque specs belong inside the Planner’s future job package.',
    },
  },
  {
    id: 'window',
    owner: 'scheduler',
    ar: {
      label: (
        <>
          حجز نافذة إيقاف الطلمبة مع الإنتاج الثلاثاء{' '}
          <span dir="ltr" className="font-mono">
            08:00
          </span>
        </>
      ),
      reason:
        'المجدول (Scheduler) يجيب عن سؤال: متى؟ وينسق مع الإنتاج موعد تسليم المعدة في الجدول الأسبوعي.',
    },
    en: {
      label: 'Lock Tuesday 08:00 shutdown window with Ops',
      reason:
        'The Scheduler answers When — locking equipment release windows with Operations on the weekly schedule.',
    },
  },
  {
    id: 'assign',
    owner: 'scheduler',
    ar: {
      label: (
        <>
          تخصيص اسم الفني «طارق» لمدة{' '}
          <span dir="ltr" className="font-mono">
            6 h
          </span>{' '}
          يوم الثلاثاء
        </>
      ),
      reason:
        'المجدول يجيب عن سؤال: من؟ ويطابق أسماء الفنيين المتاحين مع الساعات المطلوبة لكل أمر شغل.',
    },
    en: {
      label: 'Assign technician Tariq for 6 h on Tuesday',
      reason:
        'The Scheduler answers Who — matching named craftspeople against net available weekly hours.',
    },
  },
  {
    id: 'emergency',
    owner: 'supervisor',
    ar: {
      label: 'إعادة توجيه الطاقم الآن لمعالجة تسريب هيدروليكي طارئ',
      reason:
        'المشرف الميداني (Supervisor) يدير تنفيذ اليوم والطوارئ الفورية؛ بينما المخطط محمي للعمل المستقبلي (Doc Palmer).',
    },
    en: {
      label: 'Redirect crew now to an urgent hydraulic leak',
      reason:
        'The Field Supervisor owns today’s execution and urgent breaks; keeping the Planner focused on future work (Doc Palmer).',
    },
  },
  {
    id: 'verify',
    owner: 'supervisor',
    ar: {
      label: 'مراجعة جودة التركيب واعتماد الساعات الفعلية ميدانياً',
      reason:
        'المشرف الميداني يتحقق من سلامة التنفيذ وجودة التغذية الراجعة قبل إعادة المعدة للتشغيل.',
    },
    en: {
      label: 'Verify repair quality & approve actual field hours',
      reason:
        'The Supervisor coaches the crew, verifies workmanship, and validates feedback before handover to Operations.',
    },
  },
];

function PlannerIcon({
  cx,
  cy,
  active,
}: {
  cx: number;
  cy: number;
  active: boolean;
}) {
  const stroke = active ? '#0369a1' : '#475569';
  const fill = active ? '#bae6fd' : '#e2e8f0';
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Blueprint sheet with folded corner */}
      <path
        d="M -22 -18 L 10 -18 L 18 -10 L 18 18 L -22 18 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M 10 -18 L 10 -10 L 18 -10"
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
      />
      {/* Blueprint schematic lines */}
      <line x1={-15} y1={-8} x2={4} y2={-8} stroke={stroke} strokeWidth="1.5" />
      <line
        x1={-15}
        y1={-1}
        x2={11}
        y2={-1}
        stroke={stroke}
        strokeWidth="1.2"
        opacity="0.7"
      />
      <line
        x1={-15}
        y1={6}
        x2={6}
        y2={6}
        stroke={stroke}
        strokeWidth="1.2"
        opacity="0.7"
      />
      <circle cx={-10} cy={12} r={2.2} fill={stroke} />
      {/* Angled wrench overlay */}
      <g transform="translate(15, 7) rotate(-42)">
        <rect
          x={-3}
          y={-12}
          width={6}
          height={24}
          rx={2}
          fill={active ? '#0284c7' : '#64748b'}
          stroke="#0f172a"
          strokeWidth="1"
        />
        <circle
          cx={0}
          cy={-12}
          r={5.4}
          fill={active ? '#38bdf8' : '#94a3b8'}
          stroke="#0f172a"
          strokeWidth="1"
        />
        <rect x={-2.2} y={-17.5} width={4.4} height={6} fill="#0f172a" />
      </g>
    </g>
  );
}

function SchedulerIcon({
  cx,
  cy,
  active,
}: {
  cx: number;
  cy: number;
  active: boolean;
}) {
  const stroke = active ? '#b45309' : '#475569';
  const fill = active ? '#fef3c7' : '#e2e8f0';
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Calendar body */}
      <rect
        x={-22}
        y={-15}
        width={34}
        height={32}
        rx={3}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <rect
        x={-22}
        y={-15}
        width={34}
        height={9}
        rx={2.5}
        fill={active ? '#b45309' : '#64748b'}
      />
      {/* Calendar rings */}
      <rect x={-14} y={-19} width={3.6} height={7} rx={1.5} fill="#0f172a" />
      <rect x={0} y={-19} width={3.6} height={7} rx={1.5} fill="#0f172a" />
      {/* Date cells */}
      {[-16, -8, 0].map((dx) =>
        [-1, 7].map((dy) => (
          <rect
            key={`cal-${dx}-${dy}`}
            x={dx}
            y={dy}
            width={5}
            height={5}
            rx={1}
            fill={
              dx === -8 && dy === -1 ? (active ? '#d97706' : '#64748b') : stroke
            }
            opacity={dx === -8 && dy === -1 ? 1 : 0.4}
          />
        ))
      )}
      {/* Analog clock overlay */}
      <circle
        cx={14}
        cy={7}
        r={12}
        fill="#0f172a"
        stroke={active ? '#fbbf24' : '#94a3b8'}
        strokeWidth="2"
      />
      <line
        x1={14}
        y1={7}
        x2={14}
        y2={0}
        stroke="#fde68a"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line
        x1={14}
        y1={7}
        x2={19.5}
        y2={10}
        stroke="#f59e0b"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx={14} cy={7} r={1.8} fill="#ffffff" />
    </g>
  );
}

function SupervisorIcon({
  cx,
  cy,
  active,
}: {
  cx: number;
  cy: number;
  active: boolean;
}) {
  const fill = active ? '#10b981' : '#94a3b8';
  const stroke = active ? '#065f46' : '#334155';
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Industrial hard-hat dome */}
      <path
        d="M -20 8 C -20 -10 -12 -18 0 -18 C 12 -18 20 -10 20 8 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      {/* Hard-hat center rib */}
      <path
        d="M -4 -17.5 L 4 -17.5 L 5 8 L -5 8 Z"
        fill={active ? '#34d399' : '#cbd5e1'}
        opacity="0.7"
      />
      {/* Hard-hat brim */}
      <rect
        x={-24}
        y={6}
        width={48}
        height={6}
        rx={3}
        fill={active ? '#047857' : '#475569'}
        stroke="#0f172a"
        strokeWidth="1.2"
      />
      {/* Lightning bolt badge */}
      <circle
        cx={17}
        cy={10}
        r={10}
        fill="#0f172a"
        stroke={active ? '#34d399' : '#94a3b8'}
        strokeWidth="1.6"
      />
      <polygon
        points="18,3 12.5,11 16.5,11 15.5,17 21.5,9 17.5,9"
        fill={active ? '#fde047' : '#cbd5e1'}
      />
    </g>
  );
}

export default function PlannerVsSchedulerVisual({
  lang = 'ar',
}: PlannerVsSchedulerVisualProps) {
  const [selectedId, setSelectedId] = useState<string>('parts');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const activeTask = TASKS.find((t) => t.id === selectedId) ?? TASKS[0];
  const activeLane = activeTask.owner;

  const lanes: {
    id: LaneId;
    x: number;
    accent: string;
    glow: string;
    grad: string;
    headerGrad: string;
    code: string;
    horizon: string;
    question: string;
    tag: string;
  }[] = [
    {
      id: 'planner',
      x: 24,
      accent: '#0369a1',
      glow: '#38bdf8',
      grad: `${uid}-plan`,
      headerGrad: `${uid}-hdr-plan`,
      code: 'PLANNER',
      horizon: 'W+1 .. W+4',
      question: 'WHAT & HOW',
      tag: 'KITTING • LOTO • SPECS',
    },
    {
      id: 'scheduler',
      x: 268,
      accent: '#b45309',
      glow: '#fbbf24',
      grad: `${uid}-sched`,
      headerGrad: `${uid}-hdr-sched`,
      code: 'SCHEDULER',
      horizon: 'NEXT WEEK (W0)',
      question: 'WHEN & WHO',
      tag: '08:00 WINDOW • 6 h CRAFT',
    },
    {
      id: 'supervisor',
      x: 512,
      accent: '#047857',
      glow: '#34d399',
      grad: `${uid}-sup`,
      headerGrad: `${uid}-hdr-sup`,
      code: 'SUPERVISOR',
      horizon: 'TODAY (LIVE)',
      question: 'EXECUTE',
      tag: 'DISPATCH • QA • HANDOVER',
    },
  ];

  const pinTargetX =
    activeLane === 'planner' ? 136 : activeLane === 'scheduler' ? 380 : 624;

  const activeAccent =
    activeLane === 'planner'
      ? '#0369a1'
      : activeLane === 'scheduler'
        ? '#b45309'
        : '#047857';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الشكل 4.4 — حدود الأدوار الثلاثة وفق قاعدة دوك بالمر: المخطط مقابل المجدول مقابل المشرف'
          : 'FIG 4.4 — Doc Palmer’s 3-Lane Role Boundary Workbench: Planner vs Scheduler vs Supervisor'}
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* SVG 3D Engineering Workbench Boards */}
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 760 256"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'منضدة عمل هندسية ثلاثية الأبعاد تفصل مسؤوليات المخطط والمجدول والمشرف الميداني'
                : 'Three-lane 3D engineering workbench separating Planner, Scheduler, and Field Supervisor responsibilities'
            }
          >
            <defs>
              <linearGradient
                id={`${uid}-plan`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="100%" stopColor="#bae6fd" />
              </linearGradient>
              <linearGradient
                id={`${uid}-sched`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
              <linearGradient
                id={`${uid}-sup`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#d1fae5" />
                <stop offset="100%" stopColor="#a7f3d0" />
              </linearGradient>
              <linearGradient
                id={`${uid}-hdr-plan`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="52%" stopColor="#0369a1" />
                <stop offset="100%" stopColor="#0c4a6e" />
              </linearGradient>
              <linearGradient
                id={`${uid}-hdr-sched`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#d97706" />
                <stop offset="52%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient
                id={`${uid}-hdr-sup`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#059669" />
                <stop offset="52%" stopColor="#047857" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>
              <linearGradient
                id={`${uid}-hdr-off`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="50%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient
                id={`${uid}-rail`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={`${uid}-brass`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#92400e" />
                <stop offset="45%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <filter
                id={`${uid}-shadow`}
                x="-8%"
                y="-8%"
                width="116%"
                height="122%"
              >
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="3.5"
                  floodColor="#0f172a"
                  floodOpacity="0.2"
                />
              </filter>
            </defs>

            {/* Machined horizontal guide rail */}
            <rect
              x={24}
              y={18}
              width={712}
              height={10}
              rx={5}
              fill={`url(#${uid}-rail)`}
              stroke="#1e293b"
              strokeWidth="1.2"
            />
            <line
              x1={32}
              y1={21.5}
              x2={728}
              y2={21.5}
              stroke="#f1f5f9"
              strokeWidth="1.1"
              opacity="0.7"
            />
            {[136, 380, 624].map((sx) => (
              <circle
                key={`stop-${sx}`}
                cx={sx}
                cy={23}
                r={3.2}
                fill="#0f172a"
                stroke="#cbd5e1"
                strokeWidth="0.9"
              />
            ))}

            {/* 3 Tactile 3D Workbench Boards */}
            {lanes.map((lane) => {
              const active = lane.id === activeLane;
              const rivets = [
                [lane.x + 11, 59],
                [lane.x + 213, 59],
                [lane.x + 11, 232],
                [lane.x + 213, 232],
              ];
              return (
                <g key={lane.id} filter={`url(#${uid}-shadow)`}>
                  {/* Glowing active outer halo */}
                  {active && (
                    <rect
                      x={lane.x - 3}
                      y={49}
                      width={230}
                      height={196}
                      rx={13}
                      fill="none"
                      stroke={lane.glow}
                      strokeWidth="3.2"
                      opacity="0.55"
                    />
                  )}
                  {/* Recessed 3D lower slab lip */}
                  <rect
                    x={lane.x}
                    y={56}
                    width={224}
                    height={186}
                    rx={10}
                    fill="#334155"
                  />
                  {/* Main board face */}
                  <rect
                    x={lane.x}
                    y={52}
                    width={224}
                    height={186}
                    rx={10}
                    fill={active ? `url(#${lane.grad})` : '#f8fafc'}
                    stroke={active ? lane.accent : '#94a3b8'}
                    strokeWidth={active ? '2.6' : '1.4'}
                    className="motion-reduce:transition-none"
                    style={{ transition: 'all 250ms ease' }}
                  />
                  {/* Beveled Metallic Top Header */}
                  <path
                    d={`M ${lane.x} 62 Q ${lane.x} 52 ${lane.x + 10} 52 L ${lane.x + 214} 52 Q ${lane.x + 224} 52 ${lane.x + 224} 62 L ${lane.x + 224} 88 L ${lane.x} 88 Z`}
                    fill={
                      active
                        ? `url(#${lane.headerGrad})`
                        : `url(#${uid}-hdr-off)`
                    }
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  {/* Top chamfer sheen */}
                  <line
                    x1={lane.x + 12}
                    y1={56}
                    x2={lane.x + 212}
                    y2={56}
                    stroke="#ffffff"
                    strokeWidth="1.2"
                    opacity="0.4"
                  />
                  <text
                    x={lane.x + 112}
                    y={75}
                    textAnchor="middle"
                    fontFamily="monospace"
                    fontSize="12.5"
                    fontWeight="800"
                    fill="#ffffff"
                    letterSpacing="0.8"
                  >
                    {lane.code}
                  </text>

                  {/* 4 Riveted corner pins */}
                  {rivets.map(([rx, ry]) => (
                    <g key={`rv-${lane.id}-${rx}-${ry}`}>
                      <circle
                        cx={rx}
                        cy={ry}
                        r={3.6}
                        fill="#cbd5e1"
                        stroke="#1e293b"
                        strokeWidth="1"
                      />
                      <circle
                        cx={rx - 0.8}
                        cy={ry - 0.8}
                        r={1}
                        fill="#ffffff"
                      />
                    </g>
                  ))}

                  {/* High-contrast #0f172a horizon screen */}
                  <rect
                    x={lane.x + 20}
                    y={98}
                    width={184}
                    height={23}
                    rx={4}
                    fill="#0f172a"
                    stroke={active ? lane.glow : '#475569'}
                    strokeWidth="1"
                  />
                  <text
                    x={lane.x + 112}
                    y={113}
                    textAnchor="middle"
                    fontFamily="monospace"
                    fontSize="10"
                    fontWeight="700"
                    fill={active ? '#fde68a' : '#e2e8f0'}
                  >
                    {lane.horizon}
                  </text>

                  {/* Central question badge */}
                  <rect
                    x={lane.x + 20}
                    y={130}
                    width={184}
                    height={33}
                    rx={6}
                    fill="#ffffff"
                    stroke={lane.accent}
                    strokeWidth={active ? '1.8' : '1.2'}
                    opacity={active ? 1 : 0.85}
                  />
                  <text
                    x={lane.x + 112}
                    y={151}
                    textAnchor="middle"
                    fontFamily="monospace"
                    fontSize="13.5"
                    fontWeight="800"
                    fill={lane.accent}
                  >
                    {lane.question}
                  </text>

                  {/* Recessed custom role icon well */}
                  <rect
                    x={lane.x + 20}
                    y={170}
                    width={184}
                    height={44}
                    rx={6}
                    fill={active ? '#ffffff' : '#f1f5f9'}
                    stroke="#cbd5e1"
                    strokeWidth="1"
                    opacity={active ? 0.96 : 0.72}
                  />
                  {lane.id === 'planner' && (
                    <PlannerIcon cx={lane.x + 112} cy={192} active={active} />
                  )}
                  {lane.id === 'scheduler' && (
                    <SchedulerIcon cx={lane.x + 112} cy={192} active={active} />
                  )}
                  {lane.id === 'supervisor' && (
                    <SupervisorIcon
                      cx={lane.x + 112}
                      cy={192}
                      active={active}
                    />
                  )}

                  {/* Bottom engraved role tag */}
                  <text
                    x={lane.x + 112}
                    y={229}
                    textAnchor="middle"
                    fontFamily="monospace"
                    fontSize="8.8"
                    fontWeight="800"
                    fill={active ? lane.accent : '#475569'}
                  >
                    {lane.tag}
                  </text>
                </g>
              );
            })}

            {/* Inter-lane steel dowel connectors */}
            <rect
              x={248}
              y={140}
              width={20}
              height={8}
              rx={2}
              fill={`url(#${uid}-rail)`}
              stroke="#1e293b"
              strokeWidth="0.9"
            />
            <rect
              x={492}
              y={140}
              width={20}
              height={8}
              rx={2}
              fill={`url(#${uid}-rail)`}
              stroke="#1e293b"
              strokeWidth="0.9"
            />

            {/* Sliding Machined Brass Indicator Pin */}
            <g
              className="motion-reduce:transition-none"
              style={{
                transform: `translateX(${pinTargetX}px)`,
                transformBox: 'view-box',
                transition: 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <polygon
                points="-11,26 11,26 0,50"
                fill={`url(#${uid}-brass)`}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <rect
                x={-36}
                y={5}
                width={72}
                height={21}
                rx={10.5}
                fill="#0f172a"
                stroke="#fbbf24"
                strokeWidth="1.4"
              />
              <circle cx={-25} cy={15.5} r={2.8} fill="#34d399" />
              <text
                x={4}
                y={19}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="9.5"
                fontWeight="800"
                fill="#e2e8f0"
              >
                ACTIVE
              </text>
            </g>
          </svg>
        </div>

        {/* Interactive Task Router Cards */}
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {TASKS.map((t) => {
            const selected = t.id === selectedId;
            const color =
              t.owner === 'planner'
                ? 'border-[#0369a1] bg-[#0369a1] text-white'
                : t.owner === 'scheduler'
                  ? 'border-[#b45309] bg-[#b45309] text-white'
                  : 'border-[#047857] bg-[#047857] text-white';
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedId(t.id)}
                className={`cursor-pointer rounded-lg border px-3 py-2.5 text-start text-xs font-bold leading-snug transition motion-reduce:transition-none ${
                  selected
                    ? `${color} shadow-sm`
                    : 'border-slate-300 bg-white text-slate-800 hover:border-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                }`}
              >
                {isAr ? t.ar.label : t.en.label}
              </button>
            );
          })}
        </div>

        {/* High-Contrast Explanation Readout Bar */}
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-lg border border-slate-600 bg-[#0f172a] px-4 py-3 text-slate-100">
          <span
            dir="ltr"
            className="rounded px-2.5 py-1 font-mono text-[11px] font-bold text-white"
            style={{ backgroundColor: activeAccent }}
          >
            {activeLane.toUpperCase()}
          </span>
          <p className="!m-0 flex-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
            {isAr ? activeTask.ar.reason : activeTask.en.reason}
          </p>
        </div>
      </div>
    </figure>
  );
}
