import { useId, useState } from 'react';

interface CmmsTicketJourneyVisualProps {
  lang?: 'ar' | 'en';
}

function StageHeaderIcon({ idx, color }: { idx: number; color: string }) {
  switch (idx) {
    case 0: // Inbox
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-5.5,-1.5 L-3.8,-4.5 L3.8,-4.5 L5.5,-1.5 L5.5,4 L-5.5,4 Z" />
          <path d="M-5.5,-0.5 L-2,-0.5 L-1.2,1.2 L1.2,1.2 L2,-0.5 L5.5,-0.5" />
        </g>
      );
    case 1: // Shield / Stamp
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M0,-5 L4.5,-3 L4,1.2 C3.6,3.2 2,4.4 0,5.2 C-2,4.4 -3.6,3.2 -4,1.2 L-4.5,-3 Z" />
          <path d="M-1.8,0 L-0.4,1.4 L2,-1.4" />
        </g>
      );
    case 2: // Folder / Kit
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-5.5,-3.8 L-1.8,-3.8 L-0.4,-2 L5.5,-2 L5.5,4.2 L-5.5,4.2 Z" />
          <line x1="-3" y1="1.1" x2="3" y2="1.1" />
        </g>
      );
    case 3: // Calendar
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="-5" y="-3" width="10" height="8" rx="1.2" />
          <line x1="-5" y1="-0.5" x2="5" y2="-0.5" />
          <line x1="-2.4" y1="-5" x2="-2.4" y2="-2" />
          <line x1="2.4" y1="-5" x2="2.4" y2="-2" />
        </g>
      );
    case 4: // Wrench / Clipboard
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-4.2,4 L1.4,-1.6" />
          <path d="M1,-4.2 A2.6,2.6 0 0,1 4.2,-1 L2.2,-1.6 L1.6,-2.2 Z" />
          <circle cx="-3.8" cy="3.6" r="1" fill={color} stroke="none" />
        </g>
      );
    default: // Verified Ledger
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="-4.5" y="-4.8" width="9" height="9.6" rx="1.2" />
          <line x1="-2.4" y1="-1.8" x2="2.4" y2="-1.8" />
          <line x1="-2.4" y1="0.8" x2="2.4" y2="0.8" />
          <line x1="-2.4" y1="3.1" x2="0.8" y2="3.1" />
        </g>
      );
  }
}

export default function CmmsTicketJourneyVisual({
  lang = 'ar',
}: CmmsTicketJourneyVisualProps) {
  const [step, setStep] = useState(0);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const boardGrad = `${uid}-board`;
  const ticketShadow = `${uid}-ticket-shadow`;
  const glowFilter = `${uid}-glow`;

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
  const colW = 112;
  const colXs = [26, 146, 266, 386, 506, 626];
  const colCenters = colXs.map((x) => x + colW / 2);
  const progressEndX = colCenters[step];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 4.1 — رحلة أمر الشغل (WO-40819) عبر شريط حالات CMMS'
            : 'FIG 4.1 — Work Order Ticket (WO-40819) Gliding Across the CMMS Kanban Strip'}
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
        {/* Horizontal CMMS Status Kanban Strip SVG */}
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 766 226"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'شريط كانبان أفقي من ست حالات يوضح تنقل بطاقة أمر الشغل WO-40819 داخل نظام CMMS'
                : 'Six-column CMMS Kanban status strip showing work order ticket WO-40819 gliding through each stage'
            }
          >
            <defs>
              <linearGradient id={boardGrad} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#faf8f3" />
                <stop offset="100%" stopColor="#efeae0" />
              </linearGradient>
              <filter
                id={ticketShadow}
                x="-18%"
                y="-18%"
                width="136%"
                height="150%"
              >
                <feDropShadow
                  dx="0"
                  dy="6"
                  stdDeviation="4.5"
                  floodColor="#0f172a"
                  floodOpacity="0.24"
                />
              </filter>
              <filter
                id={glowFilter}
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Clean Kanban board backdrop */}
            <rect
              x={12}
              y={10}
              width={742}
              height={206}
              rx={10}
              fill={`url(#${boardGrad})`}
              stroke="#cbd5e1"
              strokeWidth="1.4"
            />
            {Array.from({ length: 19 }).map((_, i) => (
              <line
                key={`gx-${i}`}
                x1={22 + i * 39}
                y1={10}
                x2={22 + i * 39}
                y2={216}
                stroke="#cbd5e1"
                strokeWidth="0.5"
                strokeDasharray="2 4"
                opacity="0.48"
              />
            ))}

            {/* 6 Elevated Status Columns & Drop Zones */}
            {stages.map((s, idx) => {
              const x = colXs[idx];
              const cx = colCenters[idx];
              const isActive = idx === step;
              const isDone = idx < step;
              return (
                <g
                  key={s.code}
                  onClick={() => setStep(idx)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Column Elevated Header Pill */}
                  <rect
                    x={x}
                    y={22}
                    width={colW}
                    height={30}
                    rx={6}
                    fill={isActive ? s.color : isDone ? '#065f46' : '#1e293b'}
                    stroke={isActive ? '#0f172a' : '#334155'}
                    strokeWidth={isActive ? '1.4' : '1'}
                    className="motion-reduce:transition-none"
                    style={{ transition: 'fill 220ms ease' }}
                  />
                  <g transform={`translate(${x + 15}, 37)`}>
                    <StageHeaderIcon
                      idx={idx}
                      color={isActive || isDone ? '#ffffff' : '#cbd5e1'}
                    />
                  </g>
                  <text
                    x={x + 28}
                    y={40.5}
                    fontFamily="monospace"
                    fontSize="9.2"
                    fontWeight="800"
                    fill="#f8fafc"
                  >
                    {s.code} {s.status}
                  </text>

                  {/* Dashed Column Drop Zone */}
                  <rect
                    x={x}
                    y={82}
                    width={colW}
                    height={120}
                    rx={7}
                    fill={isActive ? '#ffffff' : isDone ? '#ecfdf5' : '#f8fafc'}
                    fillOpacity={isActive ? '0.92' : '0.68'}
                    stroke={isActive ? s.color : isDone ? '#10b981' : '#cbd5e1'}
                    strokeWidth={isActive ? '1.8' : '1.1'}
                    strokeDasharray={isActive ? undefined : '4 3'}
                  />

                  {/* Subtle Completed Stamp inside passed lanes */}
                  {isDone && (
                    <g opacity="0.88" transform={`translate(${cx}, 142)`}>
                      <circle
                        r={15}
                        fill="#d1fae5"
                        stroke="#059669"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M-5.5,0 L-1.8,4 L6,-4.2"
                        fill="none"
                        stroke="#047857"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text
                        x={0}
                        y={28}
                        textAnchor="middle"
                        fontFamily="monospace"
                        fontSize="8"
                        fontWeight="800"
                        fill="#065f46"
                      >
                        COMPLETED
                      </text>
                    </g>
                  )}

                  {/* Subtle Empty Slot Placeholder for future lanes */}
                  {!isActive && !isDone && (
                    <g opacity="0.45">
                      <line
                        x1={x + 18}
                        y1={134}
                        x2={x + colW - 18}
                        y2={134}
                        stroke="#94a3b8"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                      <line
                        x1={x + 28}
                        y1={146}
                        x2={x + colW - 28}
                        y2={146}
                        stroke="#94a3b8"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                      <text
                        x={cx}
                        y={166}
                        textAnchor="middle"
                        fontFamily="monospace"
                        fontSize="7.4"
                        fontWeight="700"
                        fill="#64748b"
                      >
                        WAITING
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Glowing Completion Progress Bar */}
            <line
              x1={colCenters[0]}
              y1={67}
              x2={colCenters[5]}
              y2={67}
              stroke="#cbd5e1"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1={colCenters[0]}
              y1={67}
              x2={progressEndX}
              y2={67}
              stroke={current.color}
              strokeWidth="4.4"
              strokeLinecap="round"
              filter={`url(#${glowFilter})`}
              className="motion-reduce:transition-none"
              style={{ transition: 'all 340ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
            {colCenters.map((cx, idx) => {
              const isActive = idx === step;
              const isDone = idx < step;
              return (
                <circle
                  key={`dot-${idx}`}
                  cx={cx}
                  cy={67}
                  r={isActive ? 6.5 : 4.5}
                  fill={
                    isActive ? current.color : isDone ? '#059669' : '#f8fafc'
                  }
                  stroke={isActive ? '#ffffff' : isDone ? '#065f46' : '#94a3b8'}
                  strokeWidth={isActive ? '2' : '1.4'}
                  className="motion-reduce:transition-none"
                  style={{ transition: 'all 240ms ease', cursor: 'pointer' }}
                  onClick={() => setStep(idx)}
                />
              );
            })}

            {/* Gliding 3D-Lifted Perforated Work Order Ticket Card */}
            <g
              className="motion-reduce:transition-none"
              style={{
                transform: `translateX(${colCenters[step]}px)`,
                transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              filter={`url(#${ticketShadow})`}
            >
              {/* Main Ticket Paper Body */}
              <path
                d="M -49,92 L 49,92 Q 52,92 52,95 L 52,134 A 5,5 0 0,0 52,144 L 52,186 Q 52,189 49,189 L -49,189 Q -52,189 -52,186 L -52,144 A 5,5 0 0,0 -52,134 L -52,95 Q -52,92 -49,92 Z"
                fill="#fffdf7"
                stroke={current.color}
                strokeWidth="1.6"
              />
              {/* Colored top ribbon strip */}
              <path
                d="M -49,92 L 49,92 Q 52,92 52,95 L 52,107 L -52,107 L -52,95 Q -52,92 -49,92 Z"
                fill={current.color}
              />
              <text
                x={0}
                y={102.5}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="8.2"
                fontWeight="800"
                fill="#ffffff"
              >
                CMMS WORK ORDER
              </text>

              {/* Perforation tear line */}
              <line
                x1={-46}
                y1={139}
                x2={46}
                y2={139}
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Ticket ID + Asset Tag */}
              <text
                x={0}
                y={121}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="10.2"
                fontWeight="900"
                fill="#0f172a"
              >
                WO-40819
              </text>
              <text
                x={0}
                y={132.5}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="8"
                fontWeight="700"
                fill="#475569"
              >
                P-104 • SEAL LEAK
              </text>

              {/* Owner / Cost chip */}
              <rect
                x={-42}
                y={146}
                width={84}
                height={15}
                rx={3}
                fill="#f1f5f9"
                stroke="#cbd5e1"
                strokeWidth="0.9"
              />
              <text
                x={0}
                y={156.5}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="7.6"
                fontWeight="800"
                fill="#1e293b"
              >
                {current.costCenter}
              </text>

              {/* Status Pill */}
              <rect
                x={-40}
                y={166}
                width={80}
                height={17}
                rx={4}
                fill={current.color}
              />
              <circle cx={-30} cy={174.5} r={2.6} fill="#ffffff" />
              <text
                x={4}
                y={177.5}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="8.6"
                fontWeight="900"
                fill="#ffffff"
              >
                {current.status}
              </text>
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
