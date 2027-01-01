import { useId, useState } from 'react';

interface LccErvIcebergVisualProps {
  lang?: 'ar' | 'en';
}

export default function LccErvIcebergVisual({
  lang = 'ar',
}: LccErvIcebergVisualProps) {
  const [choice, setChoice] = useState<'A' | 'B'>('A');
  const isAr = lang === 'ar';
  const isTrap = choice === 'A';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const capex = isTrap ? 500000 : 800000;
  const opex = isTrap ? 1200000 : 300000;
  const total = capex + opex;
  const capexPct = Math.round((capex / total) * 100);
  const opexPct = 100 - capexPct;

  const tipHeight = isTrap ? 48 : 66;
  const tipTopY = 148 - tipHeight;
  const bergDepth = isTrap ? 174 : 92;
  const bergBottomY = 148 + bergDepth;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'جبل جليد تكلفة دورة الحياة (LCC) — ما فوق الماء ليس إلا البداية'
            : 'Life Cycle Cost (LCC) Iceberg — Purchase Price Is Only the Tip'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-slate-600 dark:text-slate-300"
        >
          10-Yr LCC
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 355"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'جبل جليد يوضح نسبة سعر الشراء فوق الماء مقابل تكاليف التشغيل والصيانة تحت الماء'
              : 'Ocean iceberg contrasting upfront CapEx above the waterline with submerged OpEx'
          }
        >
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="65%" stopColor="#fef9ee" />
              <stop offset="100%" stopColor="#fdf3dc" />
            </linearGradient>
            <linearGradient id={`${uid}-ocean`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="32%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </linearGradient>
            <linearGradient id={`${uid}-iceTop`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <linearGradient
              id={`${uid}-iceSubTrap`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="55%" stopColor="#be123c" />
              <stop offset="100%" stopColor="#4c0519" />
            </linearGradient>
            <linearGradient
              id={`${uid}-iceSubGood`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="55%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
          </defs>

          {/* Sky & Sun */}
          <rect
            x="0"
            y="0"
            width="820"
            height="148"
            fill={`url(#${uid}-sky)`}
          />
          <circle cx="710" cy="56" r="28" fill="#fde68a" opacity="0.85" />
          <circle cx="710" cy="56" r="19" fill="#fcd34d" />

          {/* Subtle horizon clouds */}
          <ellipse
            cx="135"
            cy="52"
            rx="44"
            ry="12"
            fill="#ffffff"
            opacity="0.7"
          />
          <ellipse
            cx="165"
            cy="48"
            rx="30"
            ry="11"
            fill="#ffffff"
            opacity="0.75"
          />
          <ellipse
            cx="620"
            cy="84"
            rx="36"
            ry="9"
            fill="#ffffff"
            opacity="0.6"
          />

          {/* Ocean */}
          <rect
            x="0"
            y="148"
            width="820"
            height="207"
            fill={`url(#${uid}-ocean)`}
          />

          {/* Underwater light rays */}
          <polygon
            points="280,148 350,148 295,355 170,355"
            fill="#7dd3fc"
            opacity="0.08"
          />
          <polygon
            points="460,148 545,148 640,355 495,355"
            fill="#7dd3fc"
            opacity="0.07"
          />

          {/* Submerged iceberg mass */}
          <g className="transition-all duration-500 motion-reduce:transition-none">
            <polygon
              points={`272,148 488,148 ${isTrap ? '540,210 515,282 405,' + bergBottomY + ' 292,298 228,224' : '480,192 442,' + bergBottomY + ' 326,' + (bergBottomY - 6) + ' 268,200'}`}
              fill={
                isTrap ? `url(#${uid}-iceSubTrap)` : `url(#${uid}-iceSubGood)`
              }
              opacity="0.93"
              stroke={isTrap ? '#fda4af' : '#a7f3d0'}
              strokeWidth="1.5"
            />
            {/* Ice facet highlight */}
            <polygon
              points={`362,148 488,148 ${isTrap ? '540,210 405,' + bergBottomY : '480,192 442,' + bergBottomY} 388,216`}
              fill="#ffffff"
              opacity="0.14"
            />
          </g>

          {/* Above-water iceberg tip */}
          <g className="transition-all duration-500 motion-reduce:transition-none">
            <polygon
              points={`318,148 368,${tipTopY + 10} 404,${tipTopY} 448,${tipTopY + 18} 472,148`}
              fill={`url(#${uid}-iceTop)`}
              stroke="#7dd3fc"
              strokeWidth="1.5"
            />
            <polygon
              points={`404,${tipTopY} 448,${tipTopY + 18} 472,148 398,148`}
              fill="#7dd3fc"
              opacity="0.32"
            />
          </g>

          {/* Waterline wave */}
          <path
            d="M 0 148 Q 50 141 100 148 T 200 148 T 300 148 T 400 148 T 500 148 T 600 148 T 700 148 T 820 148"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="3.5"
          />

          {/* Subtle depth ripple lines */}
          {[188, 232, 276, 320].map((y, idx) => (
            <line
              key={y}
              x1={42 + idx * 18}
              y1={y}
              x2={145 + idx * 14}
              y2={y}
              stroke="#bae6fd"
              strokeWidth="1.5"
              opacity="0.28"
            />
          ))}

          {/* CapEx Callout (above water) */}
          <line
            x1="418"
            y1={tipTopY + 22}
            x2="555"
            y2="96"
            stroke="#0f172a"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          <circle cx="418" cy={tipTopY + 22} r="4.5" fill="#0284c7" />
          <g transform="translate(560, 62)">
            <rect
              width="232"
              height="58"
              rx="10"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <text
              x="16"
              y="24"
              fontSize="12"
              fontWeight="800"
              fill="#0f172a"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr
                ? `الشراء الأولي (CapEx — ${capexPct}%)`
                : `Upfront CapEx (${capexPct}%)`}
            </text>
            <text
              x="16"
              y="46"
              fontFamily="ui-monospace, monospace"
              fontSize="18"
              fontWeight="900"
              fill="#0284c7"
            >
              {`$${(capex / 1000).toFixed(0)}k`}
            </text>
          </g>

          {/* OpEx Callout (underwater) */}
          <line
            x1="455"
            y1="228"
            x2="555"
            y2="228"
            stroke="#e0f2fe"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          <circle
            cx="455"
            cy="228"
            r="4.5"
            fill={isTrap ? '#fda4af' : '#6ee7b7'}
          />
          <g transform="translate(560, 190)">
            <rect
              width="232"
              height="92"
              rx="10"
              fill="#0f172a"
              fillOpacity="0.88"
              stroke={isTrap ? '#fb7185' : '#34d399'}
              strokeWidth="1.8"
            />
            <text
              x="16"
              y="26"
              fontSize="12"
              fontWeight="800"
              fill="#f1f5f9"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr
                ? `التكاليف المخفية (OpEx — ${opexPct}%)`
                : `Hidden OpEx (${opexPct}%)`}
            </text>
            <text
              x="16"
              y="54"
              fontFamily="ui-monospace, monospace"
              fontSize="20"
              fontWeight="900"
              fill={isTrap ? '#fda4af' : '#6ee7b7'}
            >
              {`$${(opex / 1000).toFixed(0)}k`}
            </text>
            <text
              x="16"
              y="76"
              fontSize="11"
              fill="#cbd5e1"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr
                ? 'طاقة • صيانة • قطع • توقفات'
                : 'Energy • Maint • Parts • Downtime'}
            </text>
          </g>

          {/* Left side label tags inside iceberg */}
          <g transform="translate(26, 200)">
            <rect
              width="176"
              height="80"
              rx="10"
              fill="#0f172a"
              fillOpacity="0.72"
              stroke="#38bdf8"
              strokeWidth="1.2"
            />
            <text
              x="14"
              y="25"
              fontSize="11"
              fontWeight="700"
              fill="#bae6fd"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'إجمالي دورة الحياة (LCC)' : 'Total 10-Yr LCC'}
            </text>
            <text
              x="14"
              y="56"
              fontFamily="ui-monospace, monospace"
              fontSize="22"
              fontWeight="900"
              fill="#ffffff"
            >
              {`$${(total / 1000000).toFixed(2)}M`}
            </text>
          </g>

          {/* Waterline badge */}
          <rect x="26" y="135" width="126" height="24" rx="12" fill="#0369a1" />
          <text
            x="89"
            y="151"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#f0f9ff"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'خط رؤية الشراء' : 'Budget Waterline'}
          </text>
        </svg>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-300/80 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={() => setChoice('A')}
              className={`rounded-lg border px-3.5 py-2 transition-colors motion-reduce:transition-none ${
                isTrap
                  ? 'border-rose-600 bg-rose-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-rose-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {isAr ? 'فخ السعر الأرخص (أ)' : 'Cheap Asset Trap (A)'}
            </button>
            <button
              type="button"
              onClick={() => setChoice('B')}
              className={`rounded-lg border px-3.5 py-2 transition-colors motion-reduce:transition-none ${
                !isTrap
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {isAr ? 'الأصل الاعتمادي (ب)' : 'Reliable Asset LCC (B)'}
            </button>
          </div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {isTrap ? (
              isAr ? (
                <>
                  وفر ظاهري{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-rose-700 dark:text-rose-400"
                  >
                    $300k
                  </span>{' '}
                  عند الشراء يتحوّل إلى نزيف{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-rose-700 dark:text-rose-400"
                  >
                    $1.2M
                  </span>{' '}
                  تحت سطح الماء.
                </>
              ) : (
                <>
                  Saving{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-rose-700 dark:text-rose-400"
                  >
                    $300k
                  </span>{' '}
                  upfront triggers{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-rose-700 dark:text-rose-400"
                  >
                    $1.2M
                  </span>{' '}
                  in submerged operating drain.
                </>
              )
            ) : isAr ? (
              <>
                استثمار أعلى بـ{' '}
                <span
                  dir="ltr"
                  className="font-mono font-bold text-emerald-700 dark:text-emerald-400"
                >
                  $300k
                </span>{' '}
                في التصميم يوفّر{' '}
                <span
                  dir="ltr"
                  className="font-mono font-bold text-emerald-700 dark:text-emerald-400"
                >
                  $600k
                </span>{' '}
                صافي عبر عشر سنوات.
              </>
            ) : (
              <>
                Investing{' '}
                <span
                  dir="ltr"
                  className="font-mono font-bold text-emerald-700 dark:text-emerald-400"
                >
                  $300k
                </span>{' '}
                more in reliability saves{' '}
                <span
                  dir="ltr"
                  className="font-mono font-bold text-emerald-700 dark:text-emerald-400"
                >
                  $600k
                </span>{' '}
                net over 10 years.
              </>
            )}
          </p>
        </div>
      </div>
    </figure>
  );
}
