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
  { wo: 'WO-401', cost: '$420', y: 158 },
  { wo: 'WO-404', cost: '$180', y: 185 },
  { wo: 'WO-408', cost: '$310', y: 212 },
] as const;

const VOICE_WAVEFORM = [
  6, 12, 17, 9, 19, 13, 7, 18, 15, 8, 14, 10, 16, 7, 12, 6, 9,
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

  const rtlTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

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
            {isAr ? 'سجل CMMS الموثّق' : 'CMMS Dossier'}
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
            {isAr ? 'الصيانة الشفهية' : 'Verbal Chat'}
          </button>
        </div>
      </div>

      {/* Drafting Paper Canvas */}
      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 shadow-inner dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 780 314"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقارنة بصرية بين ملف CMMS الطبي الرقمي للأصل P-104 ومحادثة واتساب غير موثّقة مع ملاحظة لاصقة مجهولة التكلفة'
                : 'Side-by-side comparison of a structured CMMS digital medical chart for asset P-104 and a chaotic cracked-phone chat mockup with an unknown-cost sticky note'
            }
          >
            <defs>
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

              <linearGradient
                id={ids.tapeGrad}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#e2e8f0" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.7" />
              </linearGradient>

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

              <radialGradient id={ids.ledGlow} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#10b981" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </radialGradient>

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

              <filter
                id={ids.ecgGlow}
                x="-10%"
                y="-30%"
                width="120%"
                height="160%"
              >
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <clipPath id={ids.phoneClip}>
                <rect x={463} y={33} width={168} height={232} rx={17} />
              </clipPath>
            </defs>

            {/* Drafting Paper Grid Background */}
            <g opacity="0.45">
              {Array.from({ length: 19 }).map((_, i) => (
                <line
                  key={`vg-${i}`}
                  x1={(i + 1) * 39}
                  y1={8}
                  x2={(i + 1) * 39}
                  y2={306}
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
              <path d="M10 292 V304 H22" />
              <path d="M758 304 H770 V292" />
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
              {/* Soft ground shadow & 3D thickness */}
              <rect
                x={32}
                y={30}
                width={318}
                height={252}
                rx={15}
                fill="#0f172a"
                opacity="0.16"
              />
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
                <circle
                  key={`rv-${rx}-${ry}`}
                  cx={rx}
                  cy={ry}
                  r={3}
                  fill="#334155"
                  stroke="#cbd5e1"
                  strokeWidth="0.8"
                />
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

              {/* Top Steel Spring Clip */}
              <g filter={`url(#${ids.softShadow})`}>
                <path
                  d="M159 18 V11 A6 6 0 0 1 165 6 H209 A6 6 0 0 1 215 11 V18"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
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
                <circle
                  cx={145}
                  cy={28}
                  r={3}
                  fill="#1e293b"
                  stroke="#e2e8f0"
                  strokeWidth="0.7"
                />
                <circle
                  cx={229}
                  cy={28}
                  r={3}
                  fill="#1e293b"
                  stroke="#e2e8f0"
                  strokeWidth="0.7"
                />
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

              {/* Clean Chart Header Bar */}
              <rect
                x={56}
                y={52}
                width={262}
                height={28}
                rx={5}
                fill="#0f172a"
              />
              <circle cx={72} cy={66} r={9} fill={`url(#${ids.ledGlow})`} />
              <circle cx={72} cy={66} r={4} fill="#34d399" />
              <text
                x={86}
                y={70.5}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="12.5"
                fontWeight="800"
                fill="#ecfdf5"
              >
                P-104
              </text>
              <rect
                x={252}
                y={57}
                width={56}
                height={18}
                rx={4}
                fill="#065f46"
                stroke="#34d399"
                strokeWidth="0.8"
              />
              <text
                x={280}
                y={69.5}
                textAnchor="middle"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="10"
                fontWeight="800"
                fill="#d1fae5"
              >
                CMMS
              </text>

              {/* Glowing ECG Vital-Signs Monitor */}
              <rect
                x={56}
                y={88}
                width={262}
                height={60}
                rx={6}
                fill={`url(#${ids.monitorBg})`}
                stroke="#475569"
                strokeWidth="1.2"
              />
              <g stroke="#334155" strokeWidth="0.6" opacity="0.65">
                {[104, 120, 136].map((gy) => (
                  <line key={`mg-h-${gy}`} x1={62} y1={gy} x2={312} y2={gy} />
                ))}
                {[98, 140, 182, 224, 266].map((gx) => (
                  <line key={`mg-v-${gx}`} x1={gx} y1={94} x2={gx} y2={142} />
                ))}
              </g>
              <polyline
                points="62,120 84,120 90,114 96,120 103,120 108,128 114,97 120,134 126,120 134,120 140,112 146,120 184,120 190,114 196,120 203,120 208,128 214,97 220,134 226,120 234,120 240,112 246,120 278,120"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter={`url(#${ids.ecgGlow})`}
              />
              <text
                x={308}
                y={109}
                textAnchor="end"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="13.5"
                fontWeight="900"
                fill="#6ee7b7"
              >
                94%
              </text>

              {/* 3 Clean Timestamped Work Order Log Bars (minimal text, all >= 10px) */}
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
                    strokeWidth="1"
                  />
                  <rect
                    x={56}
                    y={entry.y}
                    width={5}
                    height={22}
                    rx={2}
                    fill="#059669"
                  />
                  <text
                    x={69}
                    y={entry.y + 14.5}
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="#0f172a"
                  >
                    {entry.wo}
                  </text>
                  {/* Abstract structured metadata skeleton lines */}
                  <rect
                    x={126}
                    y={entry.y + 8.5}
                    width={84}
                    height={5}
                    rx={2.5}
                    fill="#6ee7b7"
                    opacity="0.7"
                  />
                  <text
                    x={288}
                    y={entry.y + 14.5}
                    textAnchor="end"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="11"
                    fontWeight="800"
                    fill="#047857"
                  >
                    {entry.cost}
                  </text>
                  <circle cx={304} cy={entry.y + 11} r={6.5} fill="#059669" />
                  <polyline
                    points={`${301},${entry.y + 11.2} ${303.2},${entry.y + 13.4} ${307.4},${entry.y + 8.8}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ))}

              {/* Emerald Footer Seal */}
              <g
                transform="rotate(-2 187 249)"
                filter={`url(#${ids.softShadow})`}
              >
                <rect
                  x={92}
                  y={238}
                  width={190}
                  height={23}
                  rx={11.5}
                  fill="#065f46"
                  stroke="#022c22"
                  strokeWidth="1"
                />
                <text
                  x={187}
                  y={253}
                  textAnchor="middle"
                  fontFamily={
                    isAr
                      ? 'ui-sans-serif, system-ui, sans-serif'
                      : 'ui-monospace, SFMono-Regular, Menlo, monospace'
                  }
                  fontSize="10.5"
                  fontWeight="800"
                  fill="#ecfdf5"
                  style={rtlTextStyle}
                >
                  {isAr ? 'سجل موثّق • $910' : 'VERIFIED • $910'}
                </text>
              </g>

              {/* Editorial caption */}
              <text
                x={187}
                y={300}
                textAnchor="middle"
                fontFamily={
                  isAr
                    ? 'ui-sans-serif, system-ui, sans-serif'
                    : 'ui-monospace, SFMono-Regular, Menlo, monospace'
                }
                fontSize="11"
                fontWeight="800"
                fill="#065f46"
                style={rtlTextStyle}
              >
                {isAr ? 'ملف CMMS الموثّق' : 'CMMS DOSSIER'}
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
                y2={290}
                stroke="#94a3b8"
                strokeWidth="1.4"
                strokeDasharray="5 5"
              />
              {mode === 'cmms' && (
                <polygon points="363,154 353,147 353,161" fill="#059669" />
              )}
              {mode === 'whatsapp' && (
                <polygon points="417,154 427,147 427,161" fill="#e11d48" />
              )}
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
                  y={158.5}
                  textAnchor="middle"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="12"
                  fontWeight="800"
                  fill="#fef3c7"
                >
                  VS
                </text>
              </g>
            </g>

            {/* ===================================================== */}
            {/* SIDE B (RIGHT): Tilted Cracked Phone + Sticky Note    */}
            {/* ===================================================== */}
            <g
              style={{
                opacity: chatActive ? 1 : 0.28,
                transition: 'opacity 250ms ease',
              }}
              className="motion-reduce:transition-none"
            >
              <g transform="rotate(3.5 547 150)">
                <rect
                  x={459}
                  y={30}
                  width={186}
                  height={252}
                  rx={24}
                  fill="#0f172a"
                  opacity="0.18"
                />
                <rect
                  x={459}
                  y={27}
                  width={186}
                  height={250}
                  rx={24}
                  fill="#0f172a"
                />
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

                {/* Phone chassis */}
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

                {/* Clipped Screen Content */}
                <g clipPath={`url(#${ids.phoneClip})`}>
                  <rect
                    x={463}
                    y={33}
                    width={168}
                    height={232}
                    fill="#e7e3da"
                  />
                  {/* Chat App Header */}
                  <rect x={463} y={33} width={168} height={38} fill="#1e293b" />
                  <circle
                    cx={482}
                    cy={56}
                    r={9}
                    fill="#475569"
                    stroke="#94a3b8"
                    strokeWidth="0.8"
                  />
                  <circle cx={482} cy={53.5} r={2.8} fill="#cbd5e1" />
                  <path
                    d="M476.5 61.5 A5.5 4.8 0 0 1 487.5 61.5"
                    fill="#cbd5e1"
                  />
                  <text
                    x={498}
                    y={60}
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fontSize="11"
                    fontWeight="800"
                    fill="#f8fafc"
                    style={rtlTextStyle}
                  >
                    {isAr ? 'جروب الوردية' : 'Shift Chat'}
                  </text>

                  {/* Bubble 1: Incoming */}
                  <rect
                    x={470}
                    y={82}
                    width={136}
                    height={32}
                    rx={9}
                    fill="#ffffff"
                    stroke="#cbd5e1"
                    strokeWidth="1"
                  />
                  <text
                    x={538}
                    y={102}
                    textAnchor="middle"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="#0f172a"
                    style={rtlTextStyle}
                  >
                    {isAr ? '«الطلمبة بتسرّب!»' : '"P-104 leaking!"'}
                  </text>

                  {/* Bubble 2: Sent reply */}
                  <rect
                    x={494}
                    y={122}
                    width={130}
                    height={30}
                    rx={9}
                    fill="#dcfce7"
                    stroke="#86efac"
                    strokeWidth="1"
                  />
                  <text
                    x={559}
                    y={141}
                    textAnchor="middle"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="#064e3b"
                    style={rtlTextStyle}
                  >
                    {isAr ? '«كلّم طارق!»' : '"Call Tariq!"'}
                  </text>

                  {/* Bubble 3: Bold Voice Note Waveform (visual tells the story!) */}
                  <rect
                    x={470}
                    y={160}
                    width={148}
                    height={38}
                    rx={9}
                    fill="#ffffff"
                    stroke="#cbd5e1"
                    strokeWidth="1"
                  />
                  <circle cx={487} cy={179} r={10} fill="#0f172a" />
                  <polygon points="484,174 484,184 492,179" fill="#f8fafc" />
                  {VOICE_WAVEFORM.map((barH, idx) => (
                    <rect
                      key={`wf-${idx}`}
                      x={503 + idx * 6.2}
                      y={179 - barH / 2}
                      width={3.4}
                      height={barH}
                      rx={1.7}
                      fill={idx < 8 ? '#e11d48' : '#94a3b8'}
                    />
                  ))}

                  {/* Cracked screen fractures */}
                  <g fill="none" strokeLinecap="round" opacity="0.65">
                    <path
                      d="M463 78 L486 95 L476 116"
                      stroke="#1e293b"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M486 95 L506 88"
                      stroke="#475569"
                      strokeWidth="0.9"
                    />
                    <path
                      d="M631 118 L612 134 L622 152"
                      stroke="#1e293b"
                      strokeWidth="1.1"
                    />
                    <path
                      d="M631 118 L612 114"
                      stroke="#ffffff"
                      strokeWidth="0.9"
                    />
                  </g>
                </g>

                {/* Top speaker pill */}
                <rect
                  x={522}
                  y={37}
                  width={50}
                  height={9}
                  rx={4.5}
                  fill="#0f172a"
                />

                {/* Red notification badge (17+) */}
                <g filter={`url(#${ids.softShadow})`}>
                  <circle
                    cx={637}
                    cy={28}
                    r={14.5}
                    fill="#e11d48"
                    stroke="#FBF9F4"
                    strokeWidth="2.2"
                  />
                  <text
                    x={637}
                    y={32}
                    textAnchor="middle"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fontSize="10.5"
                    fontWeight="900"
                    fill="#ffffff"
                  >
                    17+
                  </text>
                </g>
              </g>

              {/* Crooked Yellow Sticky Note with Bold ??? */}
              <g
                transform="rotate(-5 530 228)"
                filter={`url(#${ids.softShadow})`}
              >
                <path
                  d="M448 202 H612 V244 L601 255 H448 Z"
                  fill={`url(#${ids.stickyGrad})`}
                  stroke="#ca8a04"
                  strokeWidth="1.1"
                />
                <path
                  d="M601 255 V244 H612 Z"
                  fill="#eab308"
                  stroke="#ca8a04"
                  strokeWidth="0.8"
                />
                <rect
                  x={506}
                  y={194}
                  width={48}
                  height={13}
                  rx={1.5}
                  fill={`url(#${ids.tapeGrad})`}
                  stroke="#cbd5e1"
                  strokeWidth="0.6"
                  transform="rotate(4 530 200)"
                />
                <text
                  x={530}
                  y={228}
                  textAnchor="middle"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="19"
                  fontWeight="900"
                  fill="#713f12"
                >
                  ???
                </text>
                <text
                  x={530}
                  y={245}
                  textAnchor="middle"
                  fontFamily={
                    isAr
                      ? 'ui-sans-serif, system-ui, sans-serif'
                      : 'ui-monospace, SFMono-Regular, Menlo, monospace'
                  }
                  fontSize="10"
                  fontWeight="800"
                  fill="#854d0e"
                  style={rtlTextStyle}
                >
                  {isAr ? 'التكلفة؟ القطعة؟' : 'COST? PART?'}
                </text>
              </g>

              {/* Tilted Crimson Rubber Stamp (clear of phone) */}
              <g
                transform="rotate(-11 694 148)"
                filter={`url(#${ids.softShadow})`}
              >
                <rect
                  x={640}
                  y={131}
                  width={108}
                  height={34}
                  rx={4}
                  fill="#fff1f2"
                  fillOpacity="0.95"
                  stroke="#be123c"
                  strokeWidth="2.4"
                />
                <text
                  x={694}
                  y={152.5}
                  textAnchor="middle"
                  fontFamily={
                    isAr
                      ? 'ui-sans-serif, system-ui, sans-serif'
                      : 'ui-monospace, SFMono-Regular, Menlo, monospace'
                  }
                  fontSize="11.5"
                  fontWeight="900"
                  fill="#be123c"
                  style={rtlTextStyle}
                >
                  {isAr ? 'بلا سجل' : 'NO RECORD'}
                </text>
              </g>

              {/* Editorial caption */}
              <text
                x={578}
                y={300}
                textAnchor="middle"
                fontFamily={
                  isAr
                    ? 'ui-sans-serif, system-ui, sans-serif'
                    : 'ui-monospace, SFMono-Regular, Menlo, monospace'
                }
                fontSize="11"
                fontWeight="800"
                fill="#9f1239"
                style={rtlTextStyle}
              >
                {isAr ? 'محادثة بلا سجل' : 'UNRECORDED CHAT'}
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
