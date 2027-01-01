import { useState } from 'react';

interface SmartObjectivesTargetVisualProps {
  lang?: 'ar' | 'en';
}

type ArrowKind = 'vague' | 'partial' | 'smart';

const RINGS = [
  {
    key: 'S',
    r: 122,
    fill: '#f1f5f9',
    stroke: '#94a3b8',
    ar: 'محدد',
    en: 'Specific',
  },
  {
    key: 'M',
    r: 96,
    fill: '#e0f2fe',
    stroke: '#0284c7',
    ar: 'قابل للقياس',
    en: 'Measurable',
  },
  {
    key: 'A',
    r: 70,
    fill: '#fef3c7',
    stroke: '#d97706',
    ar: 'قابل للتحقيق',
    en: 'Achievable',
  },
  {
    key: 'R',
    r: 44,
    fill: '#dcfce7',
    stroke: '#059669',
    ar: 'مرتبط بالهدف',
    en: 'Relevant',
  },
  {
    key: 'T',
    r: 20,
    fill: '#e11d48',
    stroke: '#9f1239',
    ar: 'مؤقت بزمن',
    en: 'Time-bound',
  },
] as const;

const ARROWS: Record<
  ArrowKind,
  {
    btnAr: string;
    btnEn: string;
    quoteAr: string;
    quoteEn: string;
    pass: boolean[];
    tipX: number;
    tipY: number;
    accent: string;
  }
> = {
  vague: {
    btnAr: 'أمنية عامة',
    btnEn: 'Vague Wish',
    quoteAr: '«نسعى لتحسين الاعتمادية وإرضاء الإنتاج!»',
    quoteEn: '"Let us improve reliability and keep production happy!"',
    pass: [false, false, false, false, false],
    tipX: 344,
    tipY: 224,
    accent: '#e11d48',
  },
  partial: {
    btnAr: 'هدف ناقص',
    btnEn: 'Partial Goal',
    quoteAr: '«خفض أعطال المضخة P-101 بنسبة 50%»',
    quoteEn: '"Cut Pump P-101 failures by 50%"',
    pass: [true, true, false, false, false],
    tipX: 396,
    tipY: 162,
    accent: '#d97706',
  },
  smart: {
    btnAr: 'هدف SMART كامل',
    btnEn: 'Sharp SMART Arrow',
    quoteAr: '«رفع MTBF للمضخة P-101 من 45 إلى 90 يوماً بنهاية Q4»',
    quoteEn: '"Lift P-101 MTBF from 45d to 90d by Q4"',
    pass: [true, true, true, true, true],
    tipX: 486,
    tipY: 150,
    accent: '#059669',
  },
};

export default function SmartObjectivesTargetVisual({
  lang = 'ar',
}: SmartObjectivesTargetVisualProps) {
  const isAr = lang === 'ar';
  const [kind, setKind] = useState<ArrowKind>('smart');
  const active = ARROWS[kind];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'لوحة الرماية للأهداف الذكية — خمس حلقات تفصل الأمنية عن الالتزام'
            : 'SMART Objectives Bullseye — Wish vs Measurable Commitment'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-slate-600 dark:text-slate-300"
        >
          S • M • A • R • T
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 300"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'هدف رماية من خمس حلقات يمثل معايير SMART الخمسة'
              : 'Five-ring archery target illustrating SMART objective precision'
          }
        >
          {/* Stand behind target */}
          <line
            x1="486"
            y1="210"
            x2="430"
            y2="294"
            stroke="#92400e"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <line
            x1="486"
            y1="210"
            x2="542"
            y2="294"
            stroke="#92400e"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Concentric SMART rings */}
          {RINGS.map((ring) => (
            <g key={ring.key}>
              <circle
                cx="486"
                cy="150"
                r={ring.r}
                fill={ring.fill}
                stroke={ring.stroke}
                strokeWidth="2.5"
              />
              {ring.key !== 'T' && (
                <text
                  x="486"
                  y={150 - ring.r + 18}
                  textAnchor="middle"
                  fontFamily="ui-monospace, monospace"
                  fontSize="12"
                  fontWeight="900"
                  fill="#0f172a"
                >
                  {ring.key}
                </text>
              )}
            </g>
          ))}
          <text
            x="486"
            y="155"
            textAnchor="middle"
            fontFamily="ui-monospace, monospace"
            fontSize="13"
            fontWeight="900"
            fill="#ffffff"
          >
            T
          </text>

          {/* Left goal banner */}
          <g transform="translate(26, 42)">
            <rect
              width="290"
              height="74"
              rx="12"
              fill="#ffffff"
              stroke={active.accent}
              strokeWidth="2"
            />
            <text
              x="16"
              y="28"
              fontSize="12"
              fontWeight="800"
              fill={active.accent}
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? active.btnAr : active.btnEn}
            </text>
            <text
              x="16"
              y="52"
              fontSize="11.5"
              fontWeight="700"
              fill="#1e293b"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? active.quoteAr : active.quoteEn}
            </text>
          </g>

          {/* Trajectory & Arrow */}
          {kind === 'vague' ? (
            <g>
              <path
                d="M 118 158 Q 250 112 362 192"
                fill="none"
                stroke="#e11d48"
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />
              {/* Bounced arrow */}
              <g transform="translate(340, 232) rotate(36)">
                <line
                  x1="-110"
                  y1="0"
                  x2="0"
                  y2="0"
                  stroke="#475569"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <polygon points="8,0 -8,-7 -8,7" fill="#e11d48" />
                <polygon points="-110,0 -126,-9 -118,0 -126,9" fill="#fda4af" />
              </g>
            </g>
          ) : (
            <g>
              <path
                d={`M 118 158 Q 290 ${kind === 'smart' ? '132' : '116'} ${active.tipX} ${active.tipY}`}
                fill="none"
                stroke={active.accent}
                strokeWidth="2.2"
                strokeDasharray="6 6"
                opacity="0.7"
              />
              <g
                transform={`translate(${active.tipX}, ${active.tipY}) rotate(${kind === 'smart' ? '-2' : '9'})`}
                className="transition-all duration-500 motion-reduce:transition-none"
              >
                <line
                  x1="-142"
                  y1="0"
                  x2="-4"
                  y2="0"
                  stroke="#1e293b"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <polygon points="4,0 -12,-7 -12,7" fill={active.accent} />
                <polygon
                  points="-142,0 -160,-10 -150,0 -160,10"
                  fill={active.accent}
                />
                <polygon
                  points="-128,0 -144,-9 -136,0 -144,9"
                  fill="#ffffff"
                  stroke={active.accent}
                  strokeWidth="1"
                />
              </g>
            </g>
          )}
        </svg>

        {/* Ring check pills in HTML for crisp AR/EN readability */}
        <div className="mt-3 grid grid-cols-5 gap-2">
          {RINGS.map((ring, idx) => {
            const ok = active.pass[idx];
            return (
              <div
                key={ring.key}
                className={`rounded-lg border px-2 py-2 text-center text-[11px] font-bold transition-colors ${
                  ok
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-rose-300 bg-rose-50/70 text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                }`}
              >
                <span className="font-mono text-xs font-black">{ring.key}</span>
                <div className="mt-0.5 truncate">
                  {isAr ? ring.ar : ring.en}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-300/80 pt-4 text-xs font-bold dark:border-slate-800">
          {(['vague', 'partial', 'smart'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`rounded-lg border px-3.5 py-2 transition-colors motion-reduce:transition-none ${
                kind === k
                  ? k === 'smart'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : k === 'partial'
                      ? 'border-amber-600 bg-amber-600 text-white'
                      : 'border-rose-600 bg-rose-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {isAr ? ARROWS[k].btnAr : ARROWS[k].btnEn}
            </button>
          ))}
        </div>
      </div>
    </figure>
  );
}
