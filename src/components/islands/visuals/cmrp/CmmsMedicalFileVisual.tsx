import { useId, useState } from 'react';

interface CmmsMedicalFileVisualProps {
  lang?: 'ar' | 'en';
}

type ViewMode = 'compare' | 'cmms' | 'whatsapp';

interface KpiItem {
  labelAr: string;
  labelEn: string;
  cmmsValue: string;
  chatValue: string;
}

const KPI_ITEMS: KpiItem[] = [
  {
    labelAr: 'اكتمال السجل',
    labelEn: 'Data Completeness',
    cmmsValue: '100%',
    chatValue: '0%',
  },
  {
    labelAr: 'سرعة التشخيص',
    labelEn: 'Mean Time to Diagnose',
    cmmsValue: '5 min',
    chatValue: '4+ hrs',
  },
  {
    labelAr: 'التكلفة المخفية',
    labelEn: 'Hidden Repeat Cost',
    cmmsValue: '$0',
    chatValue: 'UNKNOWN',
  },
  {
    labelAr: 'حكم الامتحان',
    labelEn: 'Exam Verdict',
    cmmsValue: 'MTBF / RCM READY',
    chatValue: 'UNRECORDED = NEVER HAPPENED',
  },
];

const WO_LOGS = [
  {
    date: 'JAN 12',
    wo: 'WO-40112',
    desc: 'Seal Swap',
    cost: '$420',
    y: 158,
  },
  {
    date: 'APR 04',
    wo: 'WO-40488',
    desc: 'Laser Align',
    cost: '$180',
    y: 184,
  },
  {
    date: 'JUN 19',
    wo: 'WO-40819',
    desc: 'Bearing 6312',
    cost: '$310',
    y: 210,
  },
] as const;

const VOICE_WAVEFORM = [
  5, 10, 14, 8, 16, 11, 6, 15, 13, 7, 12, 9, 14, 6, 10, 5, 8,
];

export default function CmmsMedicalFileVisual({
  lang = 'ar',
}: CmmsMedicalFileVisualProps) {
  const [mode, setMode] = useState<ViewMode>('compare');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const ids = {
    bezelMetal: `${uid}-bezel-metal`,
    chromeClip: `${uid}-chrome-clip`,
    paperSheet: `${uid}-paper-sheet`,
    monitorBg: `${uid}-monitor-bg`,
    phoneBody: `${uid}-phone-body`,
    phoneClip: `${uid}-phone-clip`,
    stickyGrad: `${uid}-sticky-grad`,
    brassRing: `${uid}-brass-ring`,
    ecgGlow: `${uid}-ecg-glow`,
    softShadow: `${uid}-soft-shadow`,
    ledGlow: `${uid}-led-glow`,
    tapeGrad: `${uid}-tape-grad`,
  };

  const cmmsActive = mode === 'compare' || mode === 'cmms';
  const chatActive = mode === 'compare' || mode === 'whatsapp';

  const narrativeText =
    mode === 'compare'
      ? isAr
        ? 'الفارق الجوهري بين الملف الطبي الإلكتروني في نظام CMMS ومجموعات الدردشة: الأول يحفظ الأعطال والقطع والتكاليف كسجل قابل للقياس وبناء معادلات MTBF وRCM، والثاني يمحو الذاكرة الهندسية بمجرد انتهاء الوردية.'
        : 'The stark contrast between a structured CMMS medical dossier and informal chat threads: one preserves failures, parts, and costs for MTBF and RCM analysis, while the other erases institutional memory after every shift.'
      : mode === 'cmms'
        ? isAr
          ? 'مع ملف أصل موثّق بالكامل لـ P-104، يراجع مهندس الاعتمادية تاريخ الموانع والمحاذاة والمحامل خلال دقائق، ويحسب التكلفة التراكمية ($910) ومتوسط الزمن بين الأعطال (184 يومًا) لاتخاذ قرار جذري مبني على البيانات.'
          : 'With a fully documented dossier for P-104, the reliability engineer reviews seal, alignment, and bearing history in minutes, verifying cumulative cost ($910) and MTBF (184 days) to drive data-backed decisions.'
        : isAr
          ? 'الاعتماد على الرسائل الصوتية والذاكرة الشخصية يحجب نوع القطعة وتكلفتها وتوقيت العطل الحقيقي. في معيار SMRP والامتحان المهني، أي عمل غير مسجّل بأمر شغل مكتمل يُعدّ كأنه لم يحدث قط.'
          : 'Relying on voice notes and personal memory hides part numbers, costs, and failure dates. Under SMRP standards, any maintenance work missing a closed work order record effectively never happened.';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Header & Interactive View Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 4.3 — سجل CMMS الموثّق (الملف الطبي) مقابل الصيانة الشفهية (الواتساب)'
            : 'FIG 4.3 — Documented CMMS Asset Dossier vs Verbal WhatsApp Maintenance'}
        </span>
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={isAr ? 'أوضاع المقارنة' : 'Comparison views'}
        >
          <button
            type="button"
            aria-pressed={mode === 'compare'}
            onClick={() => setMode('compare')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              mode === 'compare'
                ? 'border-slate-900 bg-slate-900 text-amber-200 dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-200'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isAr ? 'مقارنة جنبًا إلى جنب' : 'Side-by-Side'}
          </button>
          <button
            type="button"
            aria-pressed={mode === 'cmms'}
            onClick={() => setMode('cmms')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              mode === 'cmms'
                ? 'border-emerald-800 bg-emerald-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isAr ? 'سجل CMMS الموثّق (ملف طبي)' : 'CMMS Asset Dossier'}
          </button>
          <button
            type="button"
            aria-pressed={mode === 'whatsapp'}
            onClick={() => setMode('whatsapp')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              mode === 'whatsapp'
                ? 'border-rose-800 bg-rose-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isAr ? 'الصيانة الشفهية (واتساب)' : 'Verbal WhatsApp'}
          </button>
        </div>
      </div>

      {/* Drafting Paper Canvas */}
      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 shadow-inner dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 780 310"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقارنة بصرية بين ملف CMMS الطبي الرقمي للأصل P-104 ومحادثة واتساب غير موثّقة مع ملاحظة لاصقة مجهولة التكلفة'
                : 'Side-by-side comparison of a structured CMMS digital medical chart for asset P-104 and a chaotic WhatsApp voice-note phone mockup with an unknown-cost sticky note'
            }
          >
            <defs>
              {/* Frosted metal clipboard body */}
              <linearGradient
                id={ids.bezelMetal}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="35%" stopColor="#94a3b8" />
                <stop offset="70%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              {/* Top steel spring clip */}
              <linearGradient
                id={ids.chromeClip}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="38%" stopColor="#cbd5e1" />
                <stop offset="72%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              {/* Paper dossier insert */}
              <linearGradient
                id={ids.paperSheet}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f1f5f9" />
              </linearGradient>

              {/* Compact #0f172a monitor bezel */}
              <linearGradient
                id={ids.monitorBg}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              {/* Sculpted phone titanium chassis */}
              <linearGradient
                id={ids.phoneBody}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#475569" />
                <stop offset="45%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>

              {/* Yellow sticky note */}
              <linearGradient
                id={ids.stickyGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="50%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#facc15" />
              </linearGradient>

              {/* Tape strip */}
              <linearGradient
                id={ids.tapeGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.68" />
                <stop offset="50%" stopColor="#e2e8f0" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.68" />
              </linearGradient>

              {/* Brass VS ring */}
              <linearGradient
                id={ids.brassRing}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="48%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>

              {/* Emerald status LED glow */}
              <radialGradient id={ids.ledGlow} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#10b981" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </radialGradient>

              {/* Soft drop shadow */}
              <filter
                id={ids.softShadow}
                x="-12%"
                y="-12%"
                width="128%"
                height="130%"
              >
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="4.5"
                  floodColor="#0f172a"
                  floodOpacity="0.18"
                />
              </filter>

              {/* Subtle ECG trace glow */}
              <filter
                id={ids.ecgGlow}
                x="-10%"
                y="-30%"
                width="120%"
                height="160%"
              >
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Phone screen inner clip path */}
              <clipPath id={ids.phoneClip}>
                <rect x={463} y={33} width={168} height={232} rx={17} />
              </clipPath>
            </defs>

            {/* Drafting Paper Grid Background */}
            <g opacity="0.5">
              {Array.from({ length: 19 }).map((_, i) => (
                <line
                  key={`vg-${i}`}
                  x1={(i + 1) * 39}
                  y1={8}
                  x2={(i + 1) * 39}
                  y2={302}
                  stroke="#cbd5e1"
                  strokeWidth="0.6"
                  strokeDasharray="2.5 4.5"
                />
              ))}
              {Array.from({ length: 9 }).map((_, i) => (
                <line
                  key={`hg-${i}`}
                  x1={8}
                  y1={(i + 1) * 31}
                  x2={772}
                  y2={(i + 1) * 31}
                  stroke="#cbd5e1"
                  strokeWidth="0.6"
                  strokeDasharray="2.5 4.5"
                />
              ))}
            </g>

            {/* Architectural Drafting Corner Crop Marks */}
            <g stroke="#94a3b8" strokeWidth="1" fill="none" opacity="0.65">
              <path d="M10 22 V10 H22" />
              <path d="M758 10 H770 V22" />
              <path d="M10 288 V300 H22" />
              <path d="M758 300 H770 V288" />
            </g>

            {/* ===================================================== */}
            {/* SIDE A (LEFT): Digital Medical Chart / CMMS Dossier   */}
            {/* ===================================================== */}
            <g
              style={{
                opacity: cmmsActive ? 1 : 0.28,
                transition: 'opacity 250ms ease',
              }}
              className="motion-reduce:transition-none"
            >
              {/* Soft ground shadow */}
              <rect
                x={32}
                y={30}
                width={318}
                height={252}
                rx={15}
                fill="#0f172a"
                opacity="0.16"
              />

              {/* Subtle 3D side thickness bevel */}
              <rect
                x={30}
                y={26}
                width={318}
                height={252}
                rx={15}
                fill="#0f172a"
              />

              {/* Frosted-metal hospital clipboard tablet body */}
              <rect
                x={28}
                y={22}
                width={318}
                height={252}
                rx={14}
                fill={`url(#${ids.bezelMetal})`}
                stroke={mode === 'cmms' ? '#059669' : '#0f172a'}
                strokeWidth={mode === 'cmms' ? '2.4' : '1.5'}
              />

              {/* Metallic inner chamfer highlight */}
              <rect
                x={32}
                y={26}
                width={310}
                height={244}
                rx={11}
                fill="none"
                stroke="#f8fafc"
                strokeWidth="0.9"
                opacity="0.4"
              />

              {/* Corner brushed steel rivets */}
              {[
                [40, 34],
                [334, 34],
                [40, 262],
                [334, 262],
              ].map(([rx, ry]) => (
                <g key={`rv-${rx}-${ry}`}>
                  <circle
                    cx={rx}
                    cy={ry}
                    r={3}
                    fill="#334155"
                    stroke="#cbd5e1"
                    strokeWidth="0.7"
                  />
                  <line
                    x1={rx - 1.5}
                    y1={ry - 1}
                    x2={rx + 1.5}
                    y2={ry + 1}
                    stroke="#e2e8f0"
                    strokeWidth="0.7"
                  />
                </g>
              ))}

              {/* Crisp paper / chart sheet */}
              <rect
                x={44}
                y={40}
                width={286}
                height={222}
                rx={7}
                fill={`url(#${ids.paperSheet})`}
                stroke="#94a3b8"
                strokeWidth="1"
              />

              {/* Subtle second stacked sheet peeking at bottom-right */}
              <path
                d="M52 262 H324 A4 4 0 0 0 328 258"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="1"
              />

              {/* Top Steel Spring Clip */}
              <g filter={`url(#${ids.softShadow})`}>
                {/* Wire spring bail arch */}
                <path
                  d="M159 18 V11 A6 6 0 0 1 165 6 H209 A6 6 0 0 1 215 11 V18"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M159 18 V11 A6 6 0 0 1 165 6 H209 A6 6 0 0 1 215 11 V18"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                {/* Main steel clamp body */}
                <rect
                  x={133}
                  y={14}
                  width={108}
                  height={28}
                  rx={6}
                  fill={`url(#${ids.chromeClip})`}
                  stroke="#334155"
                  strokeWidth="1.4"
                />
                {/* Embossed grip ribs */}
                <line
                  x1={146}
                  y1={23}
                  x2={228}
                  y2={23}
                  stroke="#f8fafc"
                  strokeWidth="1"
                  opacity="0.7"
                />
                <line
                  x1={146}
                  y1={32}
                  x2={228}
                  y2={32}
                  stroke="#475569"
                  strokeWidth="1"
                  opacity="0.55"
                />
                {/* Clamp pivot rivets */}
                <circle
                  cx={145}
                  cy={28}
                  r={3.2}
                  fill="#1e293b"
                  stroke="#e2e8f0"
                  strokeWidth="0.7"
                />
                <circle
                  cx={229}
                  cy={28}
                  r={3.2}
                  fill="#1e293b"
                  stroke="#e2e8f0"
                  strokeWidth="0.7"
                />
                {/* Center status jewel notch */}
                <circle
                  cx={187}
                  cy={28}
                  r={4.2}
                  fill="#0f172a"
                  stroke="#94a3b8"
                  strokeWidth="0.8"
                />
                <circle cx={187} cy={28} r={2} fill="#34d399" />
              </g>

              {/* Chart Header Bar */}
              <rect
                x={56}
                y={52}
                width={262}
                height={26}
                rx={5}
                fill="#0f172a"
              />
              {/* Glowing emerald status LED */}
              <circle cx={70} cy={65} r={9} fill={`url(#${ids.ledGlow})`} />
              <circle cx={70} cy={65} r={3.8} fill="#34d399" />
              <circle cx={68.8} cy={63.8} r={1.1} fill="#ecfdf5" />
              <text
                x={82}
                y={69}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="10.5"
                fontWeight="700"
                fill="#ecfdf5"
                letterSpacing="0.3"
              >
                P-104 • DOSSIER
              </text>
              <rect
                x={250}
                y={57}
                width={60}
                height={16}
                rx={3.5}
                fill="#065f46"
                stroke="#34d399"
                strokeWidth="0.7"
              />
              <text
                x={280}
                y={68.5}
                textAnchor="middle"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="8.2"
                fontWeight="700"
                fill="#d1fae5"
              >
                ISO 14224
              </text>

              {/* Compact #0f172a Vital-Signs ECG Monitor Bezel */}
              <rect
                x={56}
                y={85}
                width={262}
                height={64}
                rx={6}
                fill={`url(#${ids.monitorBg})`}
                stroke="#475569"
                strokeWidth="1.2"
              />
              {/* Oscilloscope micro-grid */}
              <g stroke="#334155" strokeWidth="0.6" opacity="0.75">
                {[101, 117, 133].map((gy) => (
                  <line key={`mg-h-${gy}`} x1={62} y1={gy} x2={312} y2={gy} />
                ))}
                {[90, 122, 154, 186, 218, 250, 282].map((gx) => (
                  <line key={`mg-v-${gx}`} x1={gx} y1={91} x2={gx} y2={134} />
                ))}
              </g>
              {/* Monitor top labels */}
              <text
                x={65}
                y={96.5}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="7.4"
                fontWeight="700"
                fill="#6ee7b7"
                letterSpacing="0.4"
              >
                VITALS • LIVE
              </text>
              <text
                x={309}
                y={96.5}
                textAnchor="end"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="7.4"
                fontWeight="700"
                fill="#cbd5e1"
              >
                ASSET HEALTH: 94%
              </text>

              {/* Glowing ECG Heart-Rate / Vibration Trace */}
              <polyline
                points="62,118 84,118 90,113 96,118 103,118 108,125 114,98 120,130 126,118 134,118 140,111 146,118 184,118 190,113 196,118 203,118 208,125 214,98 220,130 226,118 234,118 240,111 246,118 282,118 288,113 294,118 312,118"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter={`url(#${ids.ecgGlow})`}
              />

              {/* Monitor bottom telemetry strip */}
              <rect
                x={57}
                y={132}
                width={260}
                height={16}
                rx={4}
                fill="#020617"
                opacity="0.72"
              />
              <text
                x={187}
                y={143}
                textAnchor="middle"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="8.2"
                fontWeight="700"
                fill="#e2e8f0"
                letterSpacing="0.2"
              >
                MTBF 184 d • VIB 1.4 mm/s • TEMP 52°C
              </text>

              {/* 3 Clean Timestamped Work Order Log Cards */}
              {WO_LOGS.map((entry) => (
                <g key={entry.wo}>
                  <rect
                    x={56}
                    y={entry.y}
                    width={262}
                    height={22}
                    rx={4}
                    fill="#ecfdf5"
                    stroke="#6ee7b7"
                    strokeWidth="0.95"
                  />
                  {/* Left emerald accent bar */}
                  <rect
                    x={56}
                    y={entry.y}
                    width={4}
                    height={22}
                    rx={2}
                    fill="#059669"
                  />
                  {/* Date pill */}
                  <rect
                    x={64}
                    y={entry.y + 4}
                    width={42}
                    height={14}
                    rx={3}
                    fill="#d1fae5"
                  />
                  <text
                    x={85}
                    y={entry.y + 13.8}
                    textAnchor="middle"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="7.4"
                    fontWeight="700"
                    fill="#065f46"
                  >
                    {entry.date}
                  </text>
                  {/* WO number & repair action */}
                  <text
                    x={113}
                    y={entry.y + 14}
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="8.6"
                    fontWeight="700"
                    fill="#0f172a"
                  >
                    {`${entry.wo} • ${entry.desc}`}
                  </text>
                  {/* Cost */}
                  <text
                    x={292}
                    y={entry.y + 14}
                    textAnchor="end"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="8.8"
                    fontWeight="800"
                    fill="#047857"
                  >
                    {entry.cost}
                  </text>
                  {/* Crisp vector emerald check circle */}
                  <circle cx={306} cy={entry.y + 11} r={6.2} fill="#059669" />
                  <polyline
                    points={`${303},${entry.y + 11.2} ${305.2},${entry.y + 13.4} ${309.4},${entry.y + 8.8}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ))}

              {/* Tilted Crisp Emerald Footer Seal / Pill */}
              <g
                transform="rotate(-2.2 187 248)"
                filter={`url(#${ids.softShadow})`}
              >
                <rect
                  x={72}
                  y={237}
                  width={230}
                  height={22}
                  rx={11}
                  fill="#065f46"
                  stroke="#022c22"
                  strokeWidth="1"
                />
                <rect
                  x={75}
                  y={240}
                  width={224}
                  height={16}
                  rx={8}
                  fill="none"
                  stroke="#6ee7b7"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <text
                  x={187}
                  y={251.2}
                  textAnchor="middle"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="8.7"
                  fontWeight="800"
                  fill="#ecfdf5"
                  letterSpacing="0.45"
                >
                  MTBF / LCC VERIFIED • TOTAL: $910
                </text>
              </g>

              {/* Editorial caption */}
              <text
                x={187}
                y={296}
                textAnchor="middle"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="8.2"
                fontWeight="700"
                fill="#065f46"
                letterSpacing="0.6"
              >
                FIG A • STRUCTURED CMMS RECORD
              </text>
            </g>

            {/* ===================================================== */}
            {/* CENTER DIVIDER: Vertical Drafting Line & Brass VS     */}
            {/* ===================================================== */}
            <g>
              <line
                x1={390}
                y1={20}
                x2={390}
                y2={288}
                stroke="#94a3b8"
                strokeWidth="1.4"
                strokeDasharray="5 5"
              />
              {/* Top & bottom diamond anchor ticks */}
              <polygon points="390,14 394,19 390,24 386,19" fill="#64748b" />
              <polygon
                points="390,284 394,289 390,294 386,289"
                fill="#64748b"
              />

              {/* Contextual focus chevron arrows */}
              {mode === 'cmms' && (
                <polygon points="363,154 353,147 353,161" fill="#059669" />
              )}
              {mode === 'whatsapp' && (
                <polygon points="417,154 427,147 427,161" fill="#e11d48" />
              )}

              {/* Circular VS Brass/Slate Badge */}
              <g filter={`url(#${ids.softShadow})`}>
                <circle
                  cx={390}
                  cy={154}
                  r={21}
                  fill={`url(#${ids.brassRing})`}
                  stroke="#0f172a"
                  strokeWidth="1.3"
                />
                <circle cx={390} cy={154} r={16} fill="#0f172a" />
                <text
                  x={390}
                  y={158.2}
                  textAnchor="middle"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="11.5"
                  fontWeight="800"
                  fill="#fef3c7"
                  letterSpacing="0.8"
                >
                  VS
                </text>
              </g>
            </g>

            {/* ===================================================== */}
            {/* SIDE B (RIGHT): Chaotic Verbal WhatsApp Phone Mockup  */}
            {/* ===================================================== */}
            <g
              style={{
                opacity: chatActive ? 1 : 0.28,
                transition: 'opacity 250ms ease',
              }}
              className="motion-reduce:transition-none"
            >
              {/* Tilted 3D Smartphone Assembly */}
              <g transform="rotate(3.5 547 150)">
                {/* Ground shadow */}
                <rect
                  x={459}
                  y={30}
                  width={186}
                  height={252}
                  rx={24}
                  fill="#0f172a"
                  opacity="0.18"
                />
                {/* 3D thickness / side edge */}
                <rect
                  x={459}
                  y={27}
                  width={186}
                  height={250}
                  rx={24}
                  fill="#0f172a"
                />
                {/* Side hardware buttons */}
                <rect
                  x={451}
                  y={76}
                  width={4}
                  height={22}
                  rx={2}
                  fill="#334155"
                />
                <rect
                  x={451}
                  y={106}
                  width={4}
                  height={22}
                  rx={2}
                  fill="#334155"
                />
                <rect
                  x={640}
                  y={92}
                  width={4}
                  height={32}
                  rx={2}
                  fill="#334155"
                />

                {/* Outer brushed titanium phone chassis */}
                <rect
                  x={454}
                  y={24}
                  width={186}
                  height={250}
                  rx={23}
                  fill={`url(#${ids.phoneBody})`}
                  stroke={mode === 'whatsapp' ? '#e11d48' : '#0f172a'}
                  strokeWidth={mode === 'whatsapp' ? '2.4' : '1.5'}
                />
                {/* Inner bezel highlight */}
                <rect
                  x={458}
                  y={28}
                  width={178}
                  height={242}
                  rx={20}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="0.8"
                  opacity="0.5"
                />

                {/* Clipped Screen Content */}
                <g clipPath={`url(#${ids.phoneClip})`}>
                  {/* Chat wallpaper base */}
                  <rect
                    x={463}
                    y={33}
                    width={168}
                    height={232}
                    fill="#e7e3da"
                  />
                  {/* Subtle wallpaper diagonal drafting lines */}
                  <g stroke="#d6d1c4" strokeWidth="0.8" opacity="0.65">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <line
                        key={`wp-${i}`}
                        x1={440 + i * 20}
                        y1={33}
                        x2={440 + i * 20 - 80}
                        y2={265}
                      />
                    ))}
                  </g>

                  {/* Chat App Header */}
                  <rect x={463} y={33} width={168} height={40} fill="#1e293b" />
                  {/* Group avatar silhouette (zero emoji) */}
                  <circle
                    cx={482}
                    cy={58}
                    r={9}
                    fill="#475569"
                    stroke="#94a3b8"
                    strokeWidth="0.8"
                  />
                  <circle cx={482} cy={55.5} r={2.8} fill="#cbd5e1" />
                  <path
                    d="M476.5 63.5 A5.5 4.8 0 0 1 487.5 63.5"
                    fill="#cbd5e1"
                  />
                  {/* Header text */}
                  <text
                    x={496}
                    y={56}
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fontSize="8.8"
                    fontWeight="700"
                    fill="#f8fafc"
                  >
                    Shift Maintenance
                  </text>
                  <text
                    x={496}
                    y={66}
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="6.8"
                    fontWeight="700"
                    fill="#fda4af"
                    letterSpacing="0.2"
                  >
                    NO RECORD • 14 members
                  </text>

                  {/* Timestamp chip */}
                  <rect
                    x={514}
                    y={78}
                    width={66}
                    height={12}
                    rx={6}
                    fill="#cbd5e1"
                  />
                  <text
                    x={547}
                    y={86.2}
                    textAnchor="middle"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="6.1"
                    fontWeight="700"
                    fill="#334155"
                  >
                    TODAY • 02:14 AM
                  </text>

                  {/* Bubble 1: Incoming Gray */}
                  <g>
                    <path
                      d="M469 102 L469 124 L465 127 L474 126"
                      fill="#ffffff"
                    />
                    <rect
                      x={469}
                      y={95}
                      width={138}
                      height={31}
                      rx={8}
                      fill="#ffffff"
                      stroke="#cbd5e1"
                      strokeWidth="0.9"
                    />
                    <text
                      x={477}
                      y={105.2}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="6.4"
                      fontWeight="700"
                      fill="#e11d48"
                    >
                      OPERATOR
                    </text>
                    <text
                      x={477}
                      y={117.5}
                      fontFamily="ui-sans-serif, system-ui, sans-serif"
                      fontSize="8.3"
                      fontWeight="700"
                      fill="#0f172a"
                    >
                      &ldquo;Pump P-104 leaking again!&rdquo;
                    </text>
                  </g>

                  {/* Bubble 2: Sent Greenish Reply */}
                  <g>
                    <path
                      d="M625 148 L625 157 L629 160 L619 159"
                      fill="#dcfce7"
                    />
                    <rect
                      x={489}
                      y={132}
                      width={136}
                      height={29}
                      rx={8}
                      fill="#dcfce7"
                      stroke="#86efac"
                      strokeWidth="0.9"
                    />
                    <text
                      x={497}
                      y={146.5}
                      fontFamily="ui-sans-serif, system-ui, sans-serif"
                      fontSize="8.3"
                      fontWeight="700"
                      fill="#064e3b"
                    >
                      &ldquo;Call Tariq to fix it quick&rdquo;
                    </text>
                    <text
                      x={603}
                      y={156.5}
                      textAnchor="end"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="5.8"
                      fontWeight="700"
                      fill="#475569"
                    >
                      02:16
                    </text>
                    {/* Crisp double-check read tick */}
                    <polyline
                      points="607,154.5 609.2,156.5 612.8,152.5"
                      fill="none"
                      stroke="#64748b"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="611.2,154.5 613.4,156.5 617,152.5"
                      fill="none"
                      stroke="#64748b"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Bubble 3: Voice-Note Bubble with Jagged Waveform */}
                  <g>
                    <rect
                      x={469}
                      y={167}
                      width={148}
                      height={41}
                      rx={8}
                      fill="#ffffff"
                      stroke="#cbd5e1"
                      strokeWidth="0.9"
                    />
                    {/* Circular play button */}
                    <circle cx={485} cy={184} r={9.5} fill="#0f172a" />
                    <polygon
                      points="482.5,179.5 482.5,188.5 490,184"
                      fill="#f8fafc"
                    />
                    {/* Jagged vector audio waveform bars */}
                    {VOICE_WAVEFORM.map((barH, idx) => {
                      const bx = 500 + idx * 6;
                      const by = 184 - barH / 2;
                      return (
                        <rect
                          key={`wf-${idx}`}
                          x={bx}
                          y={by}
                          width={3.1}
                          height={barH}
                          rx={1.5}
                          fill={idx < 8 ? '#e11d48' : '#94a3b8'}
                        />
                      );
                    })}
                    <text
                      x={500}
                      y={201.5}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="6.7"
                      fontWeight="700"
                      fill="#475569"
                    >
                      0:14 — &ldquo;I changed something...&rdquo;
                    </text>
                  </g>

                  {/* Faint cracked/stressed screen hairline fractures */}
                  <g fill="none" strokeLinecap="round" opacity="0.55">
                    <path
                      d="M463 82 L478 92 L472 104"
                      stroke="#334155"
                      strokeWidth="0.9"
                    />
                    <path
                      d="M478 92 L490 90"
                      stroke="#475569"
                      strokeWidth="0.6"
                    />
                    <path
                      d="M631 122 L619 131 L624 142"
                      stroke="#334155"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M631 122 L620 120"
                      stroke="#ffffff"
                      strokeWidth="0.6"
                    />
                  </g>

                  {/* Subtle input bar at bottom */}
                  <rect
                    x={471}
                    y={244}
                    width={152}
                    height={15}
                    rx={7.5}
                    fill="#f8fafc"
                    stroke="#cbd5e1"
                    strokeWidth="0.8"
                  />
                  <line
                    x1={482}
                    y1={251.5}
                    x2={538}
                    y2={251.5}
                    stroke="#94a3b8"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Top speaker pill / notch */}
                <rect
                  x={522}
                  y={37}
                  width={50}
                  height={9}
                  rx={4.5}
                  fill="#0f172a"
                />
                <circle cx={563} cy={41.5} r={2} fill="#334155" />

                {/* Red notification badge (17+) */}
                <g filter={`url(#${ids.softShadow})`}>
                  <circle
                    cx={637}
                    cy={28}
                    r={14}
                    fill="#e11d48"
                    stroke="#FBF9F4"
                    strokeWidth="2.2"
                  />
                  <text
                    x={637}
                    y={31.8}
                    textAnchor="middle"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fontSize="9.8"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    17+
                  </text>
                </g>
              </g>

              {/* Crumpled Yellow Sticky Note taped crookedly across bottom */}
              <g
                transform="rotate(-5 530 228)"
                filter={`url(#${ids.softShadow})`}
              >
                {/* Sticky note body */}
                <path
                  d="M440 207 H616 V241 L606 251 H440 Z"
                  fill={`url(#${ids.stickyGrad})`}
                  stroke="#ca8a04"
                  strokeWidth="1"
                />
                {/* Dog-ear folded corner */}
                <path
                  d="M606 251 V241 H616 Z"
                  fill="#eab308"
                  stroke="#ca8a04"
                  strokeWidth="0.7"
                />
                {/* Translucent drafting tape strip */}
                <rect
                  x={506}
                  y={199}
                  width={44}
                  height={13}
                  rx={1.5}
                  fill={`url(#${ids.tapeGrad})`}
                  stroke="#cbd5e1"
                  strokeWidth="0.6"
                  transform="rotate(4 528 205)"
                />
                {/* Missing-record text */}
                <text
                  x={528}
                  y={224}
                  textAnchor="middle"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="8.8"
                  fontWeight="800"
                  fill="#713f12"
                  letterSpacing="0.2"
                >
                  COST: ??? • PART: ???
                </text>
                <text
                  x={528}
                  y={239}
                  textAnchor="middle"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="8.8"
                  fontWeight="800"
                  fill="#854d0e"
                  letterSpacing="0.2"
                >
                  WHEN: ???
                </text>
              </g>

              {/* Tilted Crimson Rubber Stamp: BLIND HISTORY (clear of chat text!) */}
              <g
                transform="rotate(-12 691 148)"
                filter={`url(#${ids.softShadow})`}
              >
                <rect
                  x={632}
                  y={132}
                  width={118}
                  height={32}
                  rx={4}
                  fill="#fff1f2"
                  fillOpacity="0.92"
                  stroke="#be123c"
                  strokeWidth="2.4"
                />
                <rect
                  x={636}
                  y={136}
                  width={110}
                  height={24}
                  rx={2}
                  fill="none"
                  stroke="#be123c"
                  strokeWidth="0.9"
                  strokeDasharray="4 1.5"
                />
                <text
                  x={691}
                  y={152}
                  textAnchor="middle"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="10.4"
                  fontWeight="800"
                  fill="#be123c"
                  letterSpacing="0.7"
                >
                  BLIND HISTORY
                </text>
              </g>

              {/* Editorial caption */}
              <text
                x={584}
                y={296}
                textAnchor="middle"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="8.2"
                fontWeight="700"
                fill="#9f1239"
                letterSpacing="0.6"
              >
                FIG B • INFORMAL CHAT / NO RECORD
              </text>
            </g>
          </svg>
        </div>

        {/* Bottom Compact High-Contrast #0f172a KPI Comparison Strip */}
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_ITEMS.map((item) => (
            <div
              key={item.labelEn}
              className="rounded-lg border border-slate-700 bg-[#0f172a] px-3 py-2.5 text-center shadow-sm"
            >
              <div className="text-[11px] font-semibold text-slate-200">
                {isAr ? item.labelAr : item.labelEn}
              </div>
              <div className="mt-1.5 flex flex-col gap-1">
                <div
                  className={`flex items-center justify-between gap-2 rounded bg-emerald-950/70 px-2 py-1 ring-1 ring-emerald-500/30 transition motion-reduce:transition-none ${
                    cmmsActive ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold text-slate-300">
                    CMMS
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-[11px] font-extrabold text-emerald-300"
                  >
                    {item.cmmsValue}
                  </span>
                </div>
                <div
                  className={`flex items-center justify-between gap-2 rounded bg-rose-950/70 px-2 py-1 ring-1 ring-rose-500/30 transition motion-reduce:transition-none ${
                    chatActive ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold text-slate-300">
                    {isAr ? 'واتساب' : 'CHAT'}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-[10.5px] font-extrabold leading-tight text-rose-300"
                  >
                    {item.chatValue}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Concise Engineering Takeaway */}
        <p className="!mb-0 mt-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          {narrativeText}
        </p>
      </div>
    </figure>
  );
}
