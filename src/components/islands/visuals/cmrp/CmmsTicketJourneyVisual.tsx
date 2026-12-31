import { useId, useState } from 'react';

interface CmmsTicketJourneyVisualProps {
  lang?: 'ar' | 'en';
}

export default function CmmsTicketJourneyVisual({
  lang = 'ar',
}: CmmsTicketJourneyVisualProps) {
  const [step, setStep] = useState(0);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const railTopGrad = `${uid}-rail-top`;
  const railGrooveGrad = `${uid}-rail-groove`;
  const gantryGrad = `${uid}-gantry`;
  const stanchionGrad = `${uid}-stanchion`;
  const cardMetalGrad = `${uid}-card-metal`;
  const cardBevelGrad = `${uid}-card-bevel`;
  const floorShadowGrad = `${uid}-floor-shadow`;
  const ledGlowFilter = `${uid}-led-glow`;
  const activeLedGrad = `${uid}-active-led`;
  const doneLedGrad = `${uid}-done-led`;
  const idleLedGrad = `${uid}-idle-led`;
  const rivetGrad = `${uid}-rivet`;
  const wheelGrad = `${uid}-wheel`;
  const cardShadowFilter = `${uid}-card-shadow`;

  const stages = isAr
    ? [
        {
          code: '01',
          short: 'طلب عمل',
          status: 'WR-NEW',
          owner: 'المشغّل / الفني',
          costCenter: 'PENDING',
          color: '#0284c7',
          glow: '#38bdf8',
          title: 'اكتشاف الخلل: طلب عمل (Work Request)',
          body: 'لاحظ المشغّل تسريباً خفيفاً عند مانع التسرب في الطلمبة P-104، فسجّل طلباً مبدئياً برقم الأصل ووصف الأعراض فقط. في هذه المرحلة لا توجد ميزانية محجوزة ولا إذن بالتنفيذ بعد.',
        },
        {
          code: '02',
          short: 'حراسة البوابة',
          status: 'WO-APPR',
          owner: 'الصيانة + التشغيل',
          costCenter: 'CC-P104',
          color: '#6d28d9',
          glow: '#a78bfa',
          title: 'التصفية وحراسة البوابة (Screening & Gatekeeping)',
          body: 'في الاجتماع اليومي المشترك، يتحقق فريق الصيانة والتشغيل من صحة البلاغ، ويدمج الطلبات المكررة، ويرفض غير المجدي. عند الاعتماد يتحول الطلب إلى أمر شغل رسمي (WO-40819).',
        },
        {
          code: '03',
          short: 'التخطيط',
          status: 'WO-PLAN',
          owner: 'المخطط (ماذا وكيف)',
          costCenter: 'EST: 6.0 h',
          color: '#0369a1',
          glow: '#38bdf8',
          title: 'التخطيط التفصيلي (Detailed Planning)',
          body: 'يزور المخطط موقع الطلمبة ويحدد: الخطوات الفنية، المهارات المطلوبة، تصاريح العزل LOTO، الأدوات الخاصة، ويحجز مانع التسرب في صندوق المهمة قبل أي جدولة.',
        },
        {
          code: '04',
          short: 'الجدولة',
          status: 'WO-SCHD',
          owner: 'المجدول (متى ومن)',
          costCenter: 'WK-24 / TUE',
          color: '#b45309',
          glow: '#fbbf24',
          title: 'الجدولة الأسبوعية (Weekly Scheduling)',
          body: 'يحجز المجدول نافذة تسليم الطلمبة مع الإنتاج (الثلاثاء 08:00–14:00) ويخصص أسماء الفنيين ضمن صافي الساعات المتاحة للأسبوع دون إغراق الجدول.',
        },
        {
          code: '05',
          short: 'التنفيذ',
          status: 'WO-INPR',
          owner: 'الفني الميداني',
          costCenter: 'ACT: 5.5 h',
          color: '#c2410c',
          glow: '#fb923c',
          title: 'التنفيذ والتغذية الراجعة (Execution & Feedback)',
          body: 'يستلم الفني حزمة العمل المكتملة والقطع الجاهزة، ينفذ الاستبدال وفق الإجراء، ثم يسجل الساعات الفعلية والقطع المستهلكة ورموز العطل وفق ISO 14224.',
        },
        {
          code: '06',
          short: 'الإغلاق',
          status: 'WO-CLSD',
          owner: 'إغلاق فني ومالي',
          costCenter: 'POSTED',
          color: '#047857',
          glow: '#34d399',
          title: 'الإغلاق وتحديث تاريخ الأصل (Closure & Asset History)',
          body: 'تُرحّل تكلفة العمالة وقطع الغيار إلى مركز تكلفة الطلمبة P-104، وتُحلّل الفروق بين المخطط والفعلي، ويُحدّث السجل التاريخي للمعدة لحساب MTBF وMTTR بدقة.',
        },
      ]
    : [
        {
          code: '01',
          short: 'Request',
          status: 'WR-NEW',
          owner: 'Operator / Tech',
          costCenter: 'PENDING',
          color: '#0284c7',
          glow: '#38bdf8',
          title: 'Work Identification (Work Request)',
          body: 'An operator spots a light weep at the mechanical seal on Pump P-104 and submits an unapproved Work Request with the asset ID and observed symptoms. No budget or execution authority is assigned yet.',
        },
        {
          code: '02',
          short: 'Gatekeep',
          status: 'WO-APPR',
          owner: 'Maint + Ops Lead',
          costCenter: 'CC-P104',
          color: '#6d28d9',
          glow: '#a78bfa',
          title: 'Screening & Gatekeeping',
          body: 'During the daily joint review, Maintenance and Operations verify the defect, merge duplicates, and reject low-value requests. Approved items convert into an authorized Work Order (WO-40819).',
        },
        {
          code: '03',
          short: 'Plan',
          status: 'WO-PLAN',
          owner: 'Planner (What/How)',
          costCenter: 'EST: 6.0 h',
          color: '#0369a1',
          glow: '#38bdf8',
          title: 'Detailed Planning',
          body: 'The Planner walks down the pump and defines job steps, crafts, LOTO permits, special tools, and reserves the replacement seal in a kitted staging box before scheduling.',
        },
        {
          code: '04',
          short: 'Schedule',
          status: 'WO-SCHD',
          owner: 'Scheduler (When/Who)',
          costCenter: 'WK-24 / TUE',
          color: '#b45309',
          glow: '#fbbf24',
          title: 'Weekly Scheduling',
          body: 'The Scheduler locks a release window with Operations (Tuesday 08:00–14:00) and assigns named technicians within the crew’s net available hours for the week.',
        },
        {
          code: '05',
          short: 'Execute',
          status: 'WO-INPR',
          owner: 'Field Technician',
          costCenter: 'ACT: 5.5 h',
          color: '#c2410c',
          glow: '#fb923c',
          title: 'Execution & Craft Feedback',
          body: 'The technician receives the complete job package and staged parts, replaces the seal per procedure, and records actual hours, spares used, and ISO 14224 failure codes.',
        },
        {
          code: '06',
          short: 'Close',
          status: 'WO-CLSD',
          owner: 'Tech & Financial',
          costCenter: 'POSTED',
          color: '#047857',
          glow: '#34d399',
          title: 'Closure & Asset History',
          body: 'Labor and material costs post to Pump P-104’s cost center, planned-vs-actual variance is reviewed, and the asset medical record updates for accurate MTBF and MTTR trends.',
        },
      ];

  const current = stages[step];
  const nodeXs = [92, 208, 324, 440, 556, 672];
  const stanchionXs = [150, 382, 614];
  const cartX = nodeXs[step];
  const progressEndX = nodeXs[step];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 4.1 — رحلة أمر الشغل (WO-40819) عبر مسار المراحل الست في نظام CMMS'
            : 'FIG 4.1 — Work Order Cartridge (WO-40819) Traveling Through the 6-Stage CMMS Rail'}
        </span>
        <span
          dir="ltr"
          className="rounded px-2 py-0.5 font-mono text-[11px] font-bold text-white shadow-sm"
          style={{ backgroundColor: current.color }}
        >
          {current.status}
        </span>
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* 3D Brushed-Steel Dispatch Track SVG */}
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 766 236"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مسار ميكانيكي من ست محطات يوضح حركة بطاقة أمر الشغل عبر نظام CMMS'
                : 'Six-station mechanical routing rail showing a work order cartridge moving through CMMS'
            }
          >
            <defs>
              {/* Brushed-steel horizontal rail */}
              <linearGradient
                id={railTopGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="18%" stopColor="#e2e8f0" />
                <stop offset="42%" stopColor="#cbd5e1" />
                <stop offset="72%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              <linearGradient
                id={railGrooveGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              {/* Gantry steel beam */}
              <linearGradient id={gantryGrad} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="35%" stopColor="#cbd5e1" />
                <stop offset="75%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              {/* Vertical stanchion metallic shading */}
              <linearGradient
                id={stanchionGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#334155" />
                <stop offset="28%" stopColor="#94a3b8" />
                <stop offset="52%" stopColor="#cbd5e1" />
                <stop offset="80%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              {/* Cartridge sculpted beveled tag gradients */}
              <linearGradient
                id={cardBevelGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="32%" stopColor="#cbd5e1" />
                <stop offset="68%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              <linearGradient
                id={cardMetalGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="48%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>

              {/* Floor contact shadow */}
              <linearGradient
                id={floorShadowGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0f172a" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
              </linearGradient>

              {/* Rivet metallic dome */}
              <radialGradient id={rivetGrad} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </radialGradient>

              {/* Guide wheel */}
              <radialGradient id={wheelGrad} cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="55%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>

              {/* Station LED gradients */}
              <radialGradient id={activeLedGrad} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="40%" stopColor={current.glow} />
                <stop offset="100%" stopColor={current.color} />
              </radialGradient>

              <radialGradient id={doneLedGrad} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#d1fae5" />
                <stop offset="45%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#047857" />
              </radialGradient>

              <radialGradient id={idleLedGrad} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="65%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </radialGradient>

              {/* Soft glow filter for LEDs */}
              <filter
                id={ledGlowFilter}
                x="-60%"
                y="-60%"
                width="220%"
                height="220%"
              >
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Soft cast shadow for sliding cartridge */}
              <filter
                id={cardShadowFilter}
                x="-15%"
                y="-15%"
                width="130%"
                height="145%"
              >
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="3.2"
                  floodColor="#0f172a"
                  floodOpacity="0.28"
                />
              </filter>
            </defs>

            {/* Subtle engineering drafting grid */}
            {Array.from({ length: 19 }).map((_, i) => (
              <line
                key={`vx-${i}`}
                x1={i * 42}
                y1={0}
                x2={i * 42}
                y2={236}
                stroke="#cbd5e1"
                strokeWidth="0.6"
                strokeDasharray="3 4"
                opacity="0.55"
              />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <line
                key={`hy-${i}`}
                x1={0}
                y1={i * 38}
                x2={766}
                y2={i * 38}
                stroke="#cbd5e1"
                strokeWidth="0.6"
                strokeDasharray="3 4"
                opacity="0.55"
              />
            ))}

            {/* Floor shadow band & steel mounting baseplate */}
            <rect
              x={18}
              y={220}
              width={730}
              height={9}
              fill={`url(#${floorShadowGrad})`}
            />
            <rect x={22} y={213} width={722} height={7} rx={2} fill="#1e293b" />
            <line
              x1={24}
              y1={214}
              x2={742}
              y2={214}
              stroke="#64748b"
              strokeWidth="1"
            />

            {/* Left & Right Overhead Gantry Uprights anchored flush to floor */}
            {[36, 718].map((ux) => (
              <g key={`upright-${ux}`}>
                {/* Main vertical column */}
                <rect
                  x={ux}
                  y={12}
                  width={12}
                  height={201}
                  rx={1.5}
                  fill={`url(#${stanchionGrad})`}
                  stroke="#334155"
                  strokeWidth="1"
                />
                {/* Chamfered anchor foot */}
                <polygon
                  points={`${ux - 7},213 ${ux + 19},213 ${ux + 15},204 ${ux - 3},204`}
                  fill="#475569"
                  stroke="#1e293b"
                  strokeWidth="1"
                />
                <circle
                  cx={ux - 1}
                  cy={209}
                  r={1.6}
                  fill={`url(#${rivetGrad})`}
                />
                <circle
                  cx={ux + 13}
                  cy={209}
                  r={1.6}
                  fill={`url(#${rivetGrad})`}
                />
                {/* Corner gusset bracket at top beam */}
                <rect
                  x={ux - 2}
                  y={10}
                  width={16}
                  height={16}
                  rx={2}
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <circle
                  cx={ux + 6}
                  cy={18}
                  r={2.2}
                  fill={`url(#${rivetGrad})`}
                />
              </g>
            ))}

            {/* Overhead Brushed-Steel Gantry Beam */}
            <rect
              x={38}
              y={12}
              width={690}
              height={12}
              rx={2}
              fill={`url(#${gantryGrad})`}
              stroke="#334155"
              strokeWidth="1.2"
            />
            <line
              x1={42}
              y1={15}
              x2={724}
              y2={15}
              stroke="#f1f5f9"
              strokeWidth="0.9"
              opacity="0.7"
            />

            {/* 3 Chamfered Support Stanchions positioned cleanly between stations */}
            {stanchionXs.map((px) => (
              <g key={`st-${px}`}>
                {/* Contact shadow ellipse on floor plate */}
                <ellipse
                  cx={px}
                  cy={213}
                  rx={22}
                  ry={2.8}
                  fill="#0f172a"
                  opacity="0.28"
                />
                {/* Heavy chamfered column */}
                <polygon
                  points={`${px - 10},155 ${px + 10},155 ${px + 14},204 ${px - 14},204`}
                  fill={`url(#${stanchionGrad})`}
                  stroke="#334155"
                  strokeWidth="1.1"
                />
                {/* Center stiffening web slot */}
                <rect
                  x={px - 2.5}
                  y={162}
                  width={5}
                  height={34}
                  rx={1.5}
                  fill="#1e293b"
                  opacity="0.45"
                />
                {/* Upper mounting saddle flush under rail */}
                <rect
                  x={px - 15}
                  y={152}
                  width={30}
                  height={6}
                  rx={1.5}
                  fill="#475569"
                  stroke="#1e293b"
                  strokeWidth="1"
                />
                {/* Chamfered floor flange plate */}
                <polygon
                  points={`${px - 21},213 ${px + 21},213 ${px + 18},203 ${px - 18},203`}
                  fill="#475569"
                  stroke="#1e293b"
                  strokeWidth="1.1"
                />
                {/* Hex bolts on baseplate */}
                <circle
                  cx={px - 12}
                  cy={208}
                  r={2}
                  fill={`url(#${rivetGrad})`}
                />
                <circle
                  cx={px + 12}
                  cy={208}
                  r={2}
                  fill={`url(#${rivetGrad})`}
                />
              </g>
            ))}

            {/* 6 Overhead Metallic Gantry Nodes & Vertical Laser Alignment */}
            {stages.map((s, idx) => {
              const x = nodeXs[idx];
              const isActive = idx === step;
              const isDone = idx < step;
              const ledFill = isActive
                ? `url(#${activeLedGrad})`
                : isDone
                  ? `url(#${doneLedGrad})`
                  : `url(#${idleLedGrad})`;
              const ringColor = isActive
                ? current.glow
                : isDone
                  ? '#10b981'
                  : '#64748b';
              return (
                <g
                  key={`gantry-${s.code}`}
                  onClick={() => setStep(idx)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Vertical alignment guide line from gantry down to rail */}
                  <line
                    x1={x}
                    y1={42}
                    x2={x}
                    y2={132}
                    stroke={
                      isActive ? current.color : isDone ? '#059669' : '#94a3b8'
                    }
                    strokeWidth={isActive ? '1.8' : '0.9'}
                    strokeDasharray={isActive ? '4 3' : '2 4'}
                    opacity={isActive ? '0.85' : isDone ? '0.45' : '0.35'}
                  />

                  {/* Gantry metallic drop bracket */}
                  <rect
                    x={x - 22}
                    y={20}
                    width={44}
                    height={23}
                    rx={4}
                    fill={`url(#${gantryGrad})`}
                    stroke={isActive ? '#0f172a' : '#334155'}
                    strokeWidth={isActive ? '1.4' : '1.1'}
                  />
                  {/* Recessed dark LED bezel */}
                  <rect
                    x={x - 16}
                    y={24}
                    width={32}
                    height={15}
                    rx={3}
                    fill="#0f172a"
                  />
                  {/* Glowing status LED ring */}
                  <circle
                    cx={x - 7}
                    cy={31.5}
                    r={isActive ? 5.2 : 4.4}
                    fill="none"
                    stroke={ringColor}
                    strokeWidth={isActive ? '1.8' : '1.1'}
                    opacity={isActive || isDone ? '0.95' : '0.5'}
                    filter={isActive ? `url(#${ledGlowFilter})` : undefined}
                  />
                  <circle
                    cx={x - 7}
                    cy={31.5}
                    r={3.2}
                    fill={ledFill}
                    filter={
                      isActive || isDone ? `url(#${ledGlowFilter})` : undefined
                    }
                  />
                  {/* Station code digit in gantry node */}
                  <text
                    x={x + 6}
                    y={35}
                    textAnchor="middle"
                    fontFamily="monospace"
                    fontSize="9.5"
                    fontWeight="800"
                    fill={isActive ? '#f8fafc' : isDone ? '#a7f3d0' : '#94a3b8'}
                  >
                    {s.code}
                  </text>
                  {/* Tiny bracket mounting rivets */}
                  <circle
                    cx={x - 19}
                    cy={23}
                    r={1.1}
                    fill={`url(#${rivetGrad})`}
                  />
                  <circle
                    cx={x + 19}
                    cy={23}
                    r={1.1}
                    fill={`url(#${rivetGrad})`}
                  />
                </g>
              );
            })}

            {/* 3D Brushed-Steel Main Dispatch Rail */}
            {/* Ambient drop shadow along underside */}
            <rect
              x={38}
              y={153}
              width={690}
              height={4}
              fill="#0f172a"
              opacity="0.18"
            />
            {/* Outer machined steel body */}
            <rect
              x={40}
              y={131}
              width={686}
              height={22}
              rx={3}
              fill={`url(#${railTopGrad})`}
              stroke="#334155"
              strokeWidth="1.4"
            />
            {/* Top specular brushed highlight */}
            <line
              x1={44}
              y1={133}
              x2={722}
              y2={133}
              stroke="#ffffff"
              strokeWidth="1"
              opacity="0.65"
            />
            {/* Subtle brushed steel hairline grain */}
            <line
              x1={44}
              y1={136}
              x2={722}
              y2={136}
              stroke="#64748b"
              strokeWidth="0.5"
              opacity="0.35"
            />
            <line
              x1={44}
              y1={149}
              x2={722}
              y2={149}
              stroke="#1e293b"
              strokeWidth="0.6"
              opacity="0.4"
            />
            {/* Recessed gunmetal dispatch channel */}
            <rect
              x={48}
              y={138}
              width={670}
              height={8}
              rx={4}
              fill={`url(#${railGrooveGrad})`}
            />

            {/* Active illuminated progress conduit inside the channel */}
            <line
              x1={92}
              y1={142}
              x2={progressEndX}
              y2={142}
              stroke={current.glow}
              strokeWidth="5.5"
              strokeLinecap="round"
              opacity="0.45"
              filter={`url(#${ledGlowFilter})`}
              className="motion-reduce:transition-none"
              style={{ transition: 'all 340ms ease' }}
            />
            <line
              x1={92}
              y1={142}
              x2={progressEndX}
              y2={142}
              stroke={current.color}
              strokeWidth="3.2"
              strokeLinecap="round"
              className="motion-reduce:transition-none"
              style={{ transition: 'all 340ms ease' }}
            />

            {/* Bolted Left & Right End-Stop Bumpers on Rail */}
            {[28, 720].map((bx) => (
              <g key={`bumper-${bx}`}>
                <rect
                  x={bx}
                  y={128}
                  width={18}
                  height={28}
                  rx={3}
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <rect
                  x={bx + 3}
                  y={132}
                  width={12}
                  height={20}
                  rx={1.5}
                  fill="#475569"
                />
                <circle
                  cx={bx + 9}
                  cy={136}
                  r={1.8}
                  fill={`url(#${rivetGrad})`}
                />
                <circle
                  cx={bx + 9}
                  cy={148}
                  r={1.8}
                  fill={`url(#${rivetGrad})`}
                />
              </g>
            ))}

            {/* Station Detent Sockets on Rail & Underside Plaques */}
            {stages.map((s, idx) => {
              const x = nodeXs[idx];
              const isActive = idx === step;
              const isDone = idx < step;
              return (
                <g
                  key={`station-${s.code}`}
                  onClick={() => setStep(idx)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Detent socket on rail */}
                  <circle
                    cx={x}
                    cy={142}
                    r={isActive ? 8.5 : 7}
                    fill={
                      isActive ? current.color : isDone ? '#059669' : '#334155'
                    }
                    stroke="#0f172a"
                    strokeWidth="1.4"
                    className="motion-reduce:transition-none"
                    style={{ transition: 'all 240ms ease' }}
                  />
                  <circle
                    cx={x}
                    cy={142}
                    r={isActive ? 3.8 : 2.8}
                    fill={isActive ? '#ffffff' : isDone ? '#d1fae5' : '#94a3b8'}
                  />

                  {/* Small steel tab linking rail underside to plaque */}
                  <rect
                    x={x - 6}
                    y={153}
                    width={12}
                    height={9}
                    fill="#64748b"
                    stroke="#334155"
                    strokeWidth="0.9"
                  />

                  {/* Underside engraved status plaque */}
                  <rect
                    x={x - 27}
                    y={162}
                    width={54}
                    height={21}
                    rx={4}
                    fill={isActive ? s.color : isDone ? '#065f46' : '#e2e8f0'}
                    stroke={
                      isActive ? '#0f172a' : isDone ? '#047857' : '#64748b'
                    }
                    strokeWidth={isActive ? '1.6' : '1'}
                    className="motion-reduce:transition-none"
                    style={{ transition: 'all 220ms ease' }}
                  />
                  <text
                    x={x}
                    y={175.5}
                    textAnchor="middle"
                    fontFamily="monospace"
                    fontSize="9.2"
                    fontWeight="800"
                    fill={isActive || isDone ? '#f8fafc' : '#1e293b'}
                  >
                    {s.status.replace('WO-', '').replace('WR-', '')}
                  </text>
                </g>
              );
            })}

            {/* Sliding 3D Beveled Metallic Ticket Cartridge (WO-40819) */}
            <g
              className="motion-reduce:transition-none"
              style={{
                transform: `translateX(${cartX}px)`,
                transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Soft cast shadow on rail */}
              <ellipse
                cx={0}
                cy={131}
                rx={44}
                ry={3.2}
                fill="#0f172a"
                opacity="0.28"
              />

              {/* Machined steel roller bogie clamping rail */}
              <rect
                x={-26}
                y={127}
                width={52}
                height={10}
                rx={2.5}
                fill={`url(#${cardMetalGrad})`}
                stroke="#1e293b"
                strokeWidth="1.2"
              />
              {/* Twin steel roller wheels riding the brushed steel rail */}
              <circle
                cx={-16}
                cy={133}
                r={5.2}
                fill={`url(#${wheelGrad})`}
                stroke="#0f172a"
                strokeWidth="1"
              />
              <circle cx={-16} cy={133} r={1.8} fill="#e2e8f0" />
              <circle
                cx={16}
                cy={133}
                r={5.2}
                fill={`url(#${wheelGrad})`}
                stroke="#0f172a"
                strokeWidth="1"
              />
              <circle cx={16} cy={133} r={1.8} fill="#e2e8f0" />

              {/* Center neck riser */}
              <rect
                x={-7}
                y={113}
                width={14}
                height={15}
                rx={1.5}
                fill={`url(#${stanchionGrad})`}
                stroke="#1e293b"
                strokeWidth="1"
              />
              <line
                x1={-3}
                y1={115}
                x2={-3}
                y2={126}
                stroke="#0f172a"
                strokeWidth="0.8"
                opacity="0.5"
              />
              <line
                x1={3}
                y1={115}
                x2={3}
                y2={126}
                stroke="#0f172a"
                strokeWidth="0.8"
                opacity="0.5"
              />

              {/* Sculpted 3D Beveled Metallic Tag Card */}
              <g filter={`url(#${cardShadowFilter})`}>
                {/* Outer beveled metallic casing */}
                <rect
                  x={-68}
                  y={52}
                  width={136}
                  height={62}
                  rx={8}
                  fill={`url(#${cardBevelGrad})`}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {/* Crisp top specular edge */}
                <line
                  x1={-60}
                  y1={54}
                  x2={60}
                  y2={54}
                  stroke="#ffffff"
                  strokeWidth="1.1"
                  opacity="0.85"
                />
                {/* Inner recessed brushed plate */}
                <rect
                  x={-62}
                  y={58}
                  width={124}
                  height={50}
                  rx={5}
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1"
                />
                {/* Accent color top strip inside screen */}
                <rect
                  x={-62}
                  y={58}
                  width={124}
                  height={4}
                  rx={2}
                  fill={current.color}
                />

                {/* 4 Embossed Corner Rivets */}
                {[
                  [-59, 58],
                  [59, 58],
                  [-59, 108],
                  [59, 108],
                ].map(([rx, ry], ri) => (
                  <g key={`rv-${ri}`}>
                    <circle
                      cx={rx < 0 ? rx - 3.2 : rx + 3.2}
                      cy={ry < 80 ? ry - 0.5 : ry + 0.5}
                      r={2.4}
                      fill={`url(#${rivetGrad})`}
                      stroke="#1e293b"
                      strokeWidth="0.6"
                    />
                  </g>
                ))}

                {/* Ticket ID header line */}
                <text
                  x={0}
                  y={77}
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#cbd5e1"
                >
                  WO-40819 • P-104
                </text>

                {/* Status Chip Pill */}
                <rect
                  x={-48}
                  y={84}
                  width={96}
                  height={19}
                  rx={4}
                  fill={current.color}
                  stroke={current.glow}
                  strokeWidth="0.9"
                />
                <circle
                  cx={-37}
                  cy={93.5}
                  r={3.2}
                  fill="#ffffff"
                  filter={`url(#${ledGlowFilter})`}
                />
                <text
                  x={5}
                  y={97}
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {current.status}
                </text>
              </g>
            </g>
          </svg>
        </div>

        {/* High-contrast small KPI readout strip */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'المرحلة الحالية' : 'Current Stage'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-sm font-bold text-sky-300"
            >
              {step + 1} / 6
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الجهة المسؤولة' : 'Accountable Role'}
            </div>
            <div className="mt-0.5 text-xs font-bold text-emerald-300">
              {current.owner}
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'حالة التكلفة' : 'Cost Ledger'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-sm font-bold text-amber-300"
            >
              {current.costCenter}
            </div>
          </div>
        </div>

        {/* Responsive Arabic/English Stage Buttons below SVG */}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {stages.map((s, idx) => {
            const active = step === idx;
            const passed = idx < step;
            return (
              <button
                key={s.code}
                type="button"
                onClick={() => setStep(idx)}
                className={`cursor-pointer rounded-lg border px-2 py-2 text-center transition motion-reduce:transition-none ${
                  active
                    ? 'border-slate-900 text-white shadow-sm'
                    : passed
                      ? 'border-emerald-500/60 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
                style={active ? { backgroundColor: s.color } : undefined}
              >
                <span
                  dir="ltr"
                  className="block font-mono text-[10px] font-bold opacity-85"
                >
                  {s.code}
                </span>
                <span className="mt-0.5 block text-xs font-bold">
                  {s.short}
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage Narrative Box */}
        <div
          className="mt-3 rounded-lg border border-slate-300 border-s-4 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/90"
          style={{ borderInlineStartColor: current.color }}
        >
          <h4 className="!m-0 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
            {current.title}
          </h4>
          <p className="!mb-0 !mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {current.body}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="cursor-pointer rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            {isAr ? 'المرحلة السابقة' : 'Previous Stage'}
          </button>
          <button
            type="button"
            disabled={step === stages.length - 1}
            onClick={() => setStep((s) => Math.min(stages.length - 1, s + 1))}
            className="cursor-pointer rounded-md border border-[#0369a1] bg-[#0369a1] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#075985] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isAr ? 'المرحلة التالية' : 'Next Stage'}
          </button>
        </div>
      </div>
    </figure>
  );
}
