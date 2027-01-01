import { useId, useState } from 'react';

interface OrgStructureMorphVisualProps {
  lang?: 'ar' | 'en';
}

type OrgMode = 'centralized' | 'decentralized' | 'hybrid';

interface ZoneSpec {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  labelAr: string;
  labelEn: string;
  accent: string;
}

const PLANT_ZONES: ZoneSpec[] = [
  {
    id: 'z1',
    x: 42,
    y: 48,
    w: 196,
    h: 132,
    labelAr: 'منطقة أ: التغليف',
    labelEn: 'Zone A: Packaging',
    accent: '#0284C7',
  },
  {
    id: 'z2',
    x: 282,
    y: 48,
    w: 196,
    h: 132,
    labelAr: 'منطقة ب: التعبئة',
    labelEn: 'Zone B: Bottling',
    accent: '#059669',
  },
  {
    id: 'z3',
    x: 522,
    y: 48,
    w: 196,
    h: 132,
    labelAr: 'منطقة ج: المرافق',
    labelEn: 'Zone C: Utilities',
    accent: '#D97706',
  },
];

export default function OrgStructureMorphVisual({
  lang = 'ar',
}: OrgStructureMorphVisualProps) {
  const [mode, setMode] = useState<OrgMode>('hybrid');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const paperGradId = `${uid}-paper`;
  const gridPatternId = `${uid}-grid`;
  const arrowId = `${uid}-arrow`;

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  const summary = {
    centralized: isAr
      ? 'توحيد الأدوات والمهارات في ورشة واحدة، لكن رحلات المشي الطويلة ترفع زمن الاستجابة للأعطال اليومية.'
      : 'Shared tools and standardized skills in one shop, but long walking routes slow response to daily breakdowns.',
    decentralized: isAr
      ? 'استجابة سريعة داخل كل منطقة، لكن تتكرر المخازن والعدد الخاصة وتضعف وحدة المعايير بين الخطوط.'
      : 'Fast local response inside each zone, but duplicated tools and isolated silos weaken plant-wide standards.',
    hybrid: isAr
      ? 'أفضل ممارسة صناعية: فرق مناطق رشيقة للطوارئ اليومية مع تخطيط وهندسة موثوقية وورشة مركزية موحدة.'
      : 'Industrial best practice: agile area crews for daily upsets backed by central planning, reliability, and overhaul shop.',
  }[mode];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'مخطط المصنع: مركزي مقابل لامركزي مقابل هجين'
            : 'Plant Blueprint: Centralized vs. Area Silos vs. Hybrid'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          {mode === 'centralized'
            ? '1 Central Shop'
            : mode === 'decentralized'
              ? '3 Isolated Silos'
              : 'Core + Area Teams'}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 294"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مخطط معماري لمصنع من ثلاث مناطق يقارن بين الهيكل المركزي واللامركزي والهجين'
              : 'Architectural floorplan of a three-zone plant comparing centralized, decentralized, and hybrid maintenance structures'
          }
        >
          <defs>
            <linearGradient id={paperGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#F1ECE1" />
            </linearGradient>

            <pattern
              id={gridPatternId}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#D8D1C2"
                strokeWidth="0.6"
                opacity="0.55"
              />
            </pattern>

            <marker
              id={arrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 0 1 L 9 5 L 0 9 z"
                fill={mode === 'centralized' ? '#B45309' : '#059669'}
              />
            </marker>
          </defs>

          <rect width="760" height="294" fill={`url(#${paperGradId})`} />
          <rect width="760" height="294" fill={`url(#${gridPatternId})`} />

          {/* Architectural plant perimeter */}
          <rect
            x="24"
            y="24"
            width="712"
            height="248"
            rx="14"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.8"
            strokeDasharray="8 5"
          />
          <text
            x="42"
            y="40"
            fill="#64748B"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            PLANT FLOORPLAN // 3 PRODUCTION ZONES
          </text>

          {/* 3 Production zones */}
          {PLANT_ZONES.map((z) => (
            <g key={z.id}>
              <rect
                x={z.x}
                y={z.y + 4}
                width={z.w}
                height={z.h}
                rx="10"
                fill="#475569"
                opacity="0.09"
              />
              <rect
                x={z.x}
                y={z.y}
                width={z.w}
                height={z.h}
                rx="10"
                fill="#FFFFFF"
                stroke={mode === 'decentralized' ? '#BE123C' : '#CBD5E1'}
                strokeWidth={mode === 'decentralized' ? '2.2' : '1.5'}
              />
              {/* Zone top color tab */}
              <path
                d={`M ${z.x} ${z.y + 10} Q ${z.x} ${z.y} ${z.x + 10} ${z.y} L ${z.x + z.w - 10} ${z.y} Q ${z.x + z.w} ${z.y} ${z.x + z.w} ${z.y + 10} L ${z.x + z.w} ${z.y + 28} L ${z.x} ${z.y + 28} Z`}
                fill={z.accent}
                opacity="0.14"
              />
              <text
                x={z.x + z.w / 2}
                y={z.y + 18}
                textAnchor="middle"
                fill="#0F172A"
                fontSize="10.5"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr ? z.labelAr : z.labelEn}
              </text>

              {/* Stylized machine silhouette inside each zone */}
              <rect
                x={z.x + 22}
                y={z.y + 48}
                width="68"
                height="42"
                rx="6"
                fill="#E2E8F0"
                stroke="#64748B"
                strokeWidth="1.4"
              />
              <circle
                cx={z.x + 42}
                cy={z.y + 69}
                r="10"
                fill="#FFFFFF"
                stroke="#475569"
                strokeWidth="1.5"
              />
              <circle
                cx={z.x + 70}
                cy={z.y + 69}
                r="7"
                fill="#CBD5E1"
                stroke="#475569"
                strokeWidth="1.3"
              />

              {/* Local tech crew dots for Decentralized & Hybrid */}
              {mode !== 'centralized' && (
                <g transform={`translate(${z.x + 142}, ${z.y + 72})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="18"
                    fill={mode === 'hybrid' ? '#ECFDF5' : '#FFF1F2'}
                    stroke={mode === 'hybrid' ? '#059669' : '#BE123C'}
                    strokeWidth="1.8"
                  />
                  <circle cx="-5" cy="-3" r="4" fill="#0F172A" />
                  <circle cx="5" cy="-3" r="4" fill="#0F172A" />
                  <rect
                    x="-10"
                    y="3"
                    width="20"
                    height="7"
                    rx="3.5"
                    fill={mode === 'hybrid' ? '#059669' : '#BE123C'}
                  />
                  <text
                    x="0"
                    y="31"
                    textAnchor="middle"
                    fill={mode === 'hybrid' ? '#065F46' : '#9F1239'}
                    fontSize="8.8"
                    fontWeight="800"
                    style={arabicTextStyle}
                  >
                    {isAr ? 'فريق منطقة' : 'Area Crew'}
                  </text>
                </g>
              )}

              {/* Duplicate toolboxes in Decentralized mode */}
              {mode === 'decentralized' && (
                <g transform={`translate(${z.x + 26}, ${z.y + 102})`}>
                  <rect
                    x="0"
                    y="0"
                    width="60"
                    height="18"
                    rx="4"
                    fill="#FEF3C7"
                    stroke="#D97706"
                    strokeWidth="1.3"
                  />
                  <text
                    x="30"
                    y="12"
                    textAnchor="middle"
                    fill="#92400E"
                    fontSize="8"
                    fontWeight="800"
                    style={arabicTextStyle}
                  >
                    {isAr ? 'مخزن مكرر' : 'Dup. Tools'}
                  </text>
                </g>
              )}

              {/* Target beacon when centralized shows long walk */}
              {mode === 'centralized' && (
                <g transform={`translate(${z.x + 144}, ${z.y + 70})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="11"
                    fill="#FEF3C7"
                    stroke="#B45309"
                    strokeWidth="1.6"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill="#92400E"
                    fontSize="11"
                    fontWeight="900"
                  >
                    !
                  </text>
                  <text
                    x="0"
                    y="24"
                    textAnchor="middle"
                    fill="#92400E"
                    fontSize="8.3"
                    fontWeight="700"
                    style={arabicTextStyle}
                  >
                    {isAr ? 'انتظار مشي' : 'Walk delay'}
                  </text>
                </g>
              )}
            </g>
          ))}

          {/* Thick silo walls between zones in Decentralized mode */}
          {mode === 'decentralized' && (
            <g>
              {[258, 498].map((wx) => (
                <g key={wx}>
                  <rect
                    x={wx - 4}
                    y="44"
                    width="8"
                    height="144"
                    rx="3"
                    fill="#BE123C"
                  />
                  <rect
                    x={wx - 22}
                    y="102"
                    width="44"
                    height="20"
                    rx="6"
                    fill="#FFF1F2"
                    stroke="#BE123C"
                    strokeWidth="1.2"
                  />
                  <text
                    x={wx}
                    y="115"
                    textAnchor="middle"
                    fill="#9F1239"
                    fontSize="7.8"
                    fontWeight="900"
                    style={arabicTextStyle}
                  >
                    {isAr ? 'عزلة' : 'SILO'}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* Central Hub at bottom */}
          <g transform="translate(214, 204)">
            <rect
              x="0"
              y="3"
              width="332"
              height="56"
              rx="12"
              fill="#334155"
              opacity="0.14"
            />
            <rect
              x="0"
              y="0"
              width="332"
              height="56"
              rx="12"
              fill={
                mode === 'decentralized'
                  ? '#F1F5F9'
                  : mode === 'centralized'
                    ? '#FFFBEB'
                    : '#ECFDF5'
              }
              stroke={
                mode === 'decentralized'
                  ? '#94A3B8'
                  : mode === 'centralized'
                    ? '#B45309'
                    : '#059669'
              }
              strokeWidth="2.2"
              strokeDasharray={mode === 'decentralized' ? '5 4' : undefined}
            />
            <text
              x="166"
              y="22"
              textAnchor="middle"
              fill={
                mode === 'decentralized'
                  ? '#64748B'
                  : mode === 'centralized'
                    ? '#92400E'
                    : '#065F46'
              }
              fontSize="11.5"
              fontWeight="900"
              style={arabicTextStyle}
            >
              {mode === 'centralized'
                ? isAr
                  ? 'الورشة المركزية الواحدة (كل الفنيين + التخطيط)'
                  : 'Single Central Shop (All Crews + Planning)'
                : mode === 'decentralized'
                  ? isAr
                    ? 'غياب المركز الموحّد (معايير متفرقة)'
                    : 'No Central Core (Fragmented Standards)'
                  : isAr
                    ? 'القلب المركزي: التخطيط + الموثوقية + الورش التخصصية'
                    : 'Central Core: Planning + Reliability + Overhaul Shop'}
            </text>
            <text
              x="166"
              y="40"
              textAnchor="middle"
              fill="#475569"
              fontSize="9.2"
              fontWeight="700"
              style={arabicTextStyle}
            >
              {mode === 'centralized'
                ? isAr
                  ? 'كفاءة أدوات عالية • استجابة بطيئة للمناطق البعيدة'
                  : 'High tool utilization • Slow travel to remote zones'
                : mode === 'decentralized'
                  ? isAr
                    ? 'كل منطقة تتصرف وحدها بدون توحيد للعمرات'
                    : 'Each zone buys tools & plans independently'
                  : isAr
                    ? 'أفضل توازن: سرعة ميدانية + وحدة معايير وخبرات'
                    : 'Best balance: fast area action + unified expertise'}
            </text>
          </g>

          {/* Connecting routes from central hub to zones */}
          {mode === 'centralized' && (
            <g
              fill="none"
              stroke="#B45309"
              strokeWidth="2.4"
              strokeDasharray="6 4"
            >
              <path
                d="M 270 204 Q 190 190 164 146"
                markerEnd={`url(#${arrowId})`}
              />
              <path d="M 380 204 L 380 146" markerEnd={`url(#${arrowId})`} />
              <path
                d="M 490 204 Q 570 190 598 146"
                markerEnd={`url(#${arrowId})`}
              />
            </g>
          )}

          {mode === 'hybrid' && (
            <g
              fill="none"
              stroke="#059669"
              strokeWidth="2.2"
              strokeDasharray="5 4"
            >
              <path
                d="M 272 204 Q 204 190 184 146"
                markerEnd={`url(#${arrowId})`}
              />
              <path d="M 380 204 L 380 146" markerEnd={`url(#${arrowId})`} />
              <path
                d="M 488 204 Q 556 190 578 146"
                markerEnd={`url(#${arrowId})`}
              />
            </g>
          )}
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                {
                  id: 'centralized',
                  ar: 'مركزي (Centralized)',
                  en: 'Centralized',
                  active: 'bg-amber-700 text-white shadow-sm',
                },
                {
                  id: 'decentralized',
                  ar: 'لامركزي (Area Silos)',
                  en: 'Decentralized',
                  active: 'bg-rose-700 text-white shadow-sm',
                },
                {
                  id: 'hybrid',
                  ar: 'هجين (Hybrid)',
                  en: 'Hybrid (Best)',
                  active: 'bg-emerald-700 text-white shadow-sm',
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                  mode === opt.id
                    ? opt.active
                    : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {isAr ? opt.ar : opt.en}
              </button>
            ))}
          </div>
          <span
            dir="ltr"
            className="font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300"
          >
            SMRP Pillar 5
          </span>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {summary}
        </figcaption>
      </div>
    </figure>
  );
}
