import { useId, useState } from 'react';

interface RimeLoudestVoiceVisualProps {
  lang?: 'ar' | 'en';
}

interface QueueTicket {
  id: string;
  woCode: string;
  assetCode: string;
  ecr: number;
  wcr: number;
  rime: number;
  loudestRank: number;
  rimeRank: number;
  titleAr: string;
  titleEn: string;
  requesterAr: string;
  requesterEn: string;
  tag: string;
  accent: string;
  bgTint: string;
  blockedOnRime?: boolean;
}

const TICKETS: QueueTicket[] = [
  {
    id: 'boiler-pm',
    woCode: 'WO-4081',
    assetCode: 'BLR-P101',
    ecr: 9,
    wcr: 9,
    rime: 81,
    loudestRank: 3,
    rimeRank: 1,
    titleAr: 'صيانة طلمبة مياه التغذية للغلاية الرئيسية',
    titleEn: 'Main Boiler Feedwater Pump Overhaul',
    requesterAr: 'قسم الموثوقية (PM/PdM)',
    requesterEn: 'Reliability Engineering',
    tag: 'P1 • CRITICAL',
    accent: '#be123c',
    bgTint: '#fff1f2',
  },
  {
    id: 'conv-brg',
    woCode: 'WO-4087',
    assetCode: 'PKG-CV04',
    ecr: 8,
    wcr: 8,
    rime: 64,
    loudestRank: 4,
    rimeRank: 2,
    titleAr: 'اهتزاز محمل السير الناقل لخط التعبئة',
    titleEn: 'Bottleneck Conveyor Bearing Vibration',
    requesterAr: 'فريق المراقبة المشروطة',
    requesterEn: 'CBM Vibration Route',
    tag: 'P2 • URGENT',
    accent: '#d97706',
    bgTint: '#fffbeb',
  },
  {
    id: 'chiller-vlv',
    woCode: 'WO-4092',
    assetCode: 'CHL-V09',
    ecr: 6,
    wcr: 6,
    rime: 36,
    loudestRank: 2,
    rimeRank: 3,
    titleAr: 'معايرة صمام مياه مبردة لوحدة مساعدة',
    titleEn: 'Auxiliary Chilled-Water Valve Calibration',
    requesterAr: 'مشرف الوردية المسائية',
    requesterEn: 'Night Shift Supervisor',
    tag: 'P3 • SCHEDULE',
    accent: '#0369a1',
    bgTint: '#f0f9ff',
  },
  {
    id: 'vip-ac',
    woCode: 'WO-4099',
    assetCode: 'ADM-AC02',
    ecr: 2,
    wcr: 3,
    rime: 6,
    loudestRank: 1,
    rimeRank: 4,
    titleAr: 'إصلاح ديكور وتبريد إضافي لمكتب المدير',
    titleEn: 'Executive Office AC Cosmetic Touch-Up',
    requesterAr: 'اتصال مباشر من مكتب الإدارة',
    requesterEn: 'Direct Executive Call',
    tag: 'P4 • DEFER',
    accent: '#475569',
    bgTint: '#f8fafc',
    blockedOnRime: true,
  },
];

const SLOT_Y = [66, 134, 202, 270];

export default function RimeLoudestVoiceVisual({
  lang = 'ar',
}: RimeLoudestVoiceVisualProps) {
  const [mode, setMode] = useState<'loudest' | 'rime'>('rime');
  const isAr = lang === 'ar';
  const isRime = mode === 'rime';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const gridId = `${uid}-grid`;
  const shadowId = `${uid}-shadow`;
  const slotGrad = `${uid}-slot`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Objective bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الهدف: مقارنة طابور الصوت الأعلى بطابور الفرز الرياضي (RIME) على منضدة التخطيط'
            : 'Objective: Compare the Loudest-Voice queue against objective RIME triage on the planning desk'}
        </span>
        <div
          className="inline-flex rounded-lg border border-slate-300 bg-[#F7F5F0] p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-950"
          role="group"
          aria-label={isAr ? 'نمط الترتيب' : 'Queue mode'}
        >
          <button
            type="button"
            onClick={() => setMode('loudest')}
            aria-pressed={!isRime}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              !isRime
                ? 'bg-rose-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isAr ? 'صوت أعلى' : 'Loudest Voice'}
          </button>
          <button
            type="button"
            onClick={() => setMode('rime')}
            aria-pressed={isRime}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              isRime
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isAr ? 'RIME العادل' : 'Fair RIME'}
          </button>
        </div>
      </div>

      {/* Drafting board SVG */}
      <div className="bg-[#F7F5F0] p-3 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 356"
          className="h-auto w-full rounded-lg border border-slate-300/90 bg-[#FBF9F5] dark:border-slate-700"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'لوحة فرز بطاقات أوامر الشغل بين طابور الصوت الأعلى وطابور RIME'
              : 'Work order ticket sorting board comparing loudest-voice queue to RIME triage'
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
                stroke="#e2ddd2"
                strokeWidth="0.7"
              />
            </pattern>
            <filter id={shadowId} x="-4%" y="-10%" width="108%" height="128%">
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="2.5"
                floodColor="#0f172a"
                floodOpacity="0.14"
              />
            </filter>
            <linearGradient id={slotGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8e4da" />
              <stop offset="100%" stopColor="#f4f1ea" />
            </linearGradient>
          </defs>

          <rect width="760" height="356" fill={`url(#${gridId})`} />

          {/* Header rail */}
          <rect
            x="18"
            y="14"
            width="724"
            height="36"
            rx="6"
            fill={isRime ? '#0f766e' : '#881337'}
          />
          <text
            x="34"
            y="36"
            fill="#f8fafc"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {isRime
              ? 'ER TRIAGE DESK // SORTED BY RIME = ECR × WCR'
              : 'CHAOTIC DISPATCH // SORTED BY CALLER VOLUME'}
          </text>
          <rect
            x="556"
            y="21"
            width="170"
            height="22"
            rx="11"
            fill={isRime ? '#064e3b' : '#4c0519'}
          />
          <text
            x="641"
            y="35.5"
            textAnchor="middle"
            fill={isRime ? '#a7f3d0' : '#fecdd3'}
            fontSize="10"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {isRime ? 'OBJECTIVE SCORE ACTIVE' : 'POLITICS OVERRIDING'}
          </text>

          {/* Left queue rail slots */}
          {SLOT_Y.map((y, idx) => (
            <g key={y}>
              <rect
                x="24"
                y={y}
                width="60"
                height="54"
                rx="6"
                fill={`url(#${slotGrad})`}
                stroke="#cbd5e1"
                strokeWidth="1.2"
              />
              <text
                x="54"
                y={y + 24}
                textAnchor="middle"
                fill="#475569"
                fontSize="9"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                QUEUE
              </text>
              <text
                x="54"
                y={y + 42}
                textAnchor="middle"
                fill={idx === 0 ? (isRime ? '#0f766e' : '#be123c') : '#0f172a'}
                fontSize="16"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                #{idx + 1}
              </text>
              {/* Dashed rail guide */}
              <line
                x1="92"
                y1={y + 27}
                x2="734"
                y2={y + 27}
                stroke="#d6d1c4"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </g>
          ))}

          {/* Animated Work Order Tickets */}
          {TICKETS.map((ticket) => {
            const rank = isRime ? ticket.rimeRank : ticket.loudestRank;
            const targetY = SLOT_Y[rank - 1];
            const isTop = rank === 1;
            const barColor =
              isRime && ticket.blockedOnRime ? '#64748b' : ticket.accent;

            return (
              <g
                key={ticket.id}
                style={{
                  transform: `translate(96px, ${targetY}px)`,
                  transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="motion-reduce:transition-none"
                filter={`url(#${shadowId})`}
              >
                {/* Card body */}
                <rect
                  x="0"
                  y="0"
                  width="636"
                  height="54"
                  rx="7"
                  fill={ticket.bgTint}
                  stroke={isTop ? barColor : '#cbd5e1'}
                  strokeWidth={isTop ? 2 : 1.2}
                />
                {/* Left accent tab */}
                <rect
                  x="0"
                  y="0"
                  width="9"
                  height="54"
                  rx="4"
                  fill={barColor}
                />
                <rect x="5" y="0" width="4" height="54" fill={barColor} />

                {/* Punch hole ring */}
                <circle
                  cx="24"
                  cy="27"
                  r="4.5"
                  fill="#f8fafc"
                  stroke="#94a3b8"
                  strokeWidth="1.2"
                />

                {/* Ticket code & asset */}
                <text
                  x="40"
                  y="21"
                  fill="#0f172a"
                  fontSize="11.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {ticket.woCode}
                </text>
                <text
                  x="110"
                  y="21"
                  fill="#475569"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {ticket.assetCode}
                </text>
                <text
                  x="40"
                  y="41"
                  fill="#334155"
                  fontSize="11.5"
                  fontWeight="600"
                >
                  {ticket.titleEn}
                </text>

                {/* Formula Pill */}
                <rect
                  x="398"
                  y="11"
                  width="116"
                  height="32"
                  rx="6"
                  fill="#0f172a"
                />
                <text
                  x="456"
                  y="23.5"
                  textAnchor="middle"
                  fill="#cbd5e1"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  ECR {ticket.ecr} × WCR {ticket.wcr}
                </text>
                <text
                  x="456"
                  y="37.5"
                  textAnchor="middle"
                  fill={
                    ticket.rime >= 75
                      ? '#fda4af'
                      : ticket.rime >= 50
                        ? '#fcd34d'
                        : ticket.rime >= 25
                          ? '#7dd3fc'
                          : '#cbd5e1'
                  }
                  fontSize="12"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  RIME = {ticket.rime}
                </text>

                {/* Tier Badge */}
                <rect
                  x="524"
                  y="15"
                  width="98"
                  height="24"
                  rx="5"
                  fill={barColor}
                />
                <text
                  x="573"
                  y="30.5"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {ticket.tag}
                </text>

                {/* Jump-Blocked tilted rubber stamp on VIP ticket in RIME mode */}
                {isRime && ticket.blockedOnRime && (
                  <g transform="translate(302, 27) rotate(-8)">
                    <rect
                      x="-74"
                      y="-14"
                      width="148"
                      height="28"
                      rx="3"
                      fill="#fff1f2"
                      fillOpacity="0.92"
                      stroke="#be123c"
                      strokeWidth="2.2"
                      strokeDasharray="3 2"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#be123c"
                      fontSize="10.5"
                      fontWeight="900"
                      fontFamily="ui-monospace, SFMono-Regular, monospace"
                      letterSpacing="0.8"
                    >
                      QUEUE JUMP BLOCKED
                    </text>
                  </g>
                )}

                {/* Politics warning stamp on VIP ticket in loudest mode */}
                {!isRime && ticket.blockedOnRime && (
                  <g transform="translate(302, 27) rotate(6)">
                    <rect
                      x="-72"
                      y="-14"
                      width="144"
                      height="28"
                      rx="3"
                      fill="#fef2f2"
                      fillOpacity="0.94"
                      stroke="#991b1b"
                      strokeWidth="2.2"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#991b1b"
                      fontSize="10.5"
                      fontWeight="900"
                      fontFamily="ui-monospace, SFMono-Regular, monospace"
                      letterSpacing="0.6"
                    >
                      UNFAIR OVERRIDE
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Bottom ruler mark */}
          <line
            x1="24"
            y1="338"
            x2="736"
            y2="338"
            stroke="#94a3b8"
            strokeWidth="1"
          />
          <text
            x="24"
            y="350"
            fill="#64748b"
            fontSize="9"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            REF: NYMAN &amp; LEVITT • RIME INDEX (1–100)
          </text>
          <text
            x="736"
            y="350"
            textAnchor="end"
            fill={isRime ? '#0f766e' : '#be123c'}
            fontSize="9"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {isRime
              ? 'TOP SLOT = HIGHEST ASSET RISK (81)'
              : 'TOP SLOT = LOWEST ASSET RISK (6) • CRITICAL PUMP DELAYED'}
          </text>
        </svg>

        {/* Arabic / English Legend Cards */}
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[...TICKETS]
            .sort((a, b) =>
              isRime ? a.rimeRank - b.rimeRank : a.loudestRank - b.loudestRank
            )
            .map((t, idx) => (
              <div
                key={t.id}
                className={`rounded-lg border px-3 py-2 text-xs ${
                  idx === 0
                    ? isRime
                      ? 'border-emerald-400 bg-emerald-50/80 dark:border-emerald-700 dark:bg-emerald-950/40'
                      : 'border-rose-400 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/40'
                    : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300"
                  >
                    #{idx + 1} • {t.woCode}
                  </span>
                  <span
                    dir="ltr"
                    className="rounded bg-[#0f172a] px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-100"
                  >
                    RIME {t.rime}
                  </span>
                </div>
                <p className="mt-1 font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? t.titleAr : t.titleEn}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                  {isAr ? t.requesterAr : t.requesterEn}
                </p>
              </div>
            ))}
        </div>

        {/* Compact Telemetry Strip */}
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <div className="rounded-lg bg-[#0f172a] px-4 py-2.5 text-slate-100">
            <div className="text-[11px] font-medium text-slate-300">
              {isAr ? 'أعلى تذكرة خطورة في الصدارة' : 'Lead Ticket Risk Score'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-base font-bold ${isRime ? 'text-emerald-300' : 'text-rose-300'}`}
            >
              {isRime ? 'RIME = 81 / 100' : 'RIME = 6 / 100'}
            </div>
          </div>
          <div className="rounded-lg bg-[#0f172a] px-4 py-2.5 text-slate-100">
            <div className="text-[11px] font-medium text-slate-300">
              {isAr ? 'وضعية طلمبة الغلاية (BLR-P101)' : 'Boiler Pump Status'}
            </div>
            <div
              className={`mt-0.5 text-sm font-bold ${isRime ? 'text-emerald-300' : 'text-amber-300'}`}
            >
              {isRime
                ? isAr
                  ? 'الأولى في التنفيذ فوراً'
                  : 'Dispatched First'
                : isAr
                  ? 'مؤجلة للترتيب الثالث'
                  : 'Pushed Back to #3'}
            </div>
          </div>
          <div className="rounded-lg bg-[#0f172a] px-4 py-2.5 text-slate-100">
            <div className="text-[11px] font-medium text-slate-300">
              {isAr ? 'عدالة توزيع الموارد' : 'Schedule Fairness'}
            </div>
            <div
              className={`mt-0.5 text-sm font-bold ${isRime ? 'text-emerald-300' : 'text-rose-300'}`}
            >
              {isRime
                ? isAr
                  ? 'حكم رقمي محايد'
                  : 'Protected by Index'
                : isAr
                  ? 'اختراق بالصوت العالي'
                  : 'Distorted by Pressure'}
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
