import { useId, useState } from 'react';

interface CheapVsReliableCarVisualProps {
  lang?: 'ar' | 'en';
}

const CHEAP_CAPEX = 12000;
const CHEAP_ANNUAL = 3200;
const RELIABLE_CAPEX = 18000;
const RELIABLE_ANNUAL = 1400;
const BREAK_EVEN_YR =
  (RELIABLE_CAPEX - CHEAP_CAPEX) / (CHEAP_ANNUAL - RELIABLE_ANNUAL);

export default function CheapVsReliableCarVisual({
  lang = 'ar',
}: CheapVsReliableCarVisualProps) {
  const isAr = lang === 'ar';
  const [year, setYear] = useState(10);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const cheapNow = CHEAP_CAPEX + CHEAP_ANNUAL * year;
  const reliableNow = RELIABLE_CAPEX + RELIABLE_ANNUAL * year;
  const diff = Math.abs(cheapNow - reliableNow);
  const reliableWins = reliableNow < cheapNow;

  // Chart coordinates
  const x0 = 76;
  const x1 = 764;
  const y0 = 266;
  const y1 = 122;
  const maxCost = 48000;
  const mapX = (yr: number) => x0 + (yr / 10) * (x1 - x0);
  const mapY = (cost: number) => y0 - (cost / maxCost) * (y0 - y1);

  const cheapLine = `M ${mapX(0)} ${mapY(CHEAP_CAPEX)} L ${mapX(10)} ${mapY(CHEAP_CAPEX + CHEAP_ANNUAL * 10)}`;
  const reliableLine = `M ${mapX(0)} ${mapY(RELIABLE_CAPEX)} L ${mapX(10)} ${mapY(RELIABLE_CAPEX + RELIABLE_ANNUAL * 10)}`;
  const beX = mapX(BREAK_EVEN_YR);
  const beY = mapY(CHEAP_CAPEX + CHEAP_ANNUAL * BREAK_EVEN_YR);

  // Car positions on top road proportional to year
  const cheapCarX = 95 + (year / 10) * 580;
  const reliableCarX = 95 + (year / 10) * 610;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'تشبيه السيارتين: سباق التكلفة التراكمية على 10 سنوات'
            : 'Two-Car Analogy: 10-Year Cumulative Cost Race'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-slate-600 dark:text-slate-300"
        >
          {`Break-Even: ${BREAK_EVEN_YR.toFixed(1)} yrs`}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 315"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مقارنة سيارة رخيصة كثيرة الأعطال مقابل سيارة اعتمادية عبر عشر سنوات'
              : 'Split-scene race comparing a cheap high-repair car against a reliable car over 10 years'
          }
        >
          <defs>
            <linearGradient id={`${uid}-road`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>

          {/* Top road scene */}
          <rect
            x="20"
            y="14"
            width="780"
            height="82"
            rx="12"
            fill={`url(#${uid}-road)`}
          />
          <line
            x1="36"
            y1="55"
            x2="784"
            y2="55"
            stroke="#fde047"
            strokeWidth="2"
            strokeDasharray="16 14"
            opacity="0.8"
          />

          {/* Smoke puffs behind cheap car */}
          {[1, 2, 3].map((p) => (
            <circle
              key={p}
              cx={cheapCarX - 28 - p * 14}
              cy={34 - (p % 2) * 5}
              r={4 + p * 2.5}
              fill="#cbd5e1"
              opacity={0.48 - p * 0.11}
            />
          ))}

          {/* Cheap Car (top lane) */}
          <g
            transform={`translate(${cheapCarX}, 26)`}
            className="transition-transform duration-300 motion-reduce:transition-none"
          >
            <rect x="-24" y="6" width="48" height="14" rx="4" fill="#e11d48" />
            <polygon points="-14,6 -8,-3 10,-3 16,6" fill="#fb7185" />
            <circle cx="-13" cy="21" r="5" fill="#0f172a" />
            <circle cx="13" cy="21" r="5" fill="#0f172a" />
          </g>

          {/* Reliable Car (bottom lane) */}
          <g
            transform={`translate(${reliableCarX}, 64)`}
            className="transition-transform duration-300 motion-reduce:transition-none"
          >
            <line
              x1="-58"
              y1="14"
              x2="-28"
              y2="14"
              stroke="#6ee7b7"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <rect x="-24" y="6" width="48" height="14" rx="4" fill="#059669" />
            <polygon points="-14,6 -8,-3 10,-3 16,6" fill="#34d399" />
            <circle cx="-13" cy="21" r="5" fill="#0f172a" />
            <circle cx="13" cy="21" r="5" fill="#0f172a" />
          </g>

          {/* Lane badges */}
          <text x="34" y="34" fontSize="10.5" fontWeight="800" fill="#fecdd3">
            $12k
          </text>
          <text x="34" y="76" fontSize="10.5" fontWeight="800" fill="#a7f3d0">
            $18k
          </text>

          {/* Cumulative Cost Chart Grid */}
          {[0, 12000, 24000, 36000, 48000].map((v) => (
            <g key={v}>
              <line
                x1={x0}
                y1={mapY(v)}
                x2={x1}
                y2={mapY(v)}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <text
                x={x0 - 10}
                y={mapY(v) + 4}
                textAnchor="end"
                fontFamily="ui-monospace, monospace"
                fontSize="10.5"
                fill="#475569"
              >
                {v === 0 ? '$0' : `$${v / 1000}k`}
              </text>
            </g>
          ))}

          {/* X Axis Year labels */}
          {[0, 2, 4, 6, 8, 10].map((yr) => (
            <text
              key={yr}
              x={mapX(yr)}
              y={y0 + 20}
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize="10.5"
              fontWeight="700"
              fill="#475569"
            >
              {`Y${yr}`}
            </text>
          ))}

          {/* Axes */}
          <line
            x1={x0}
            y1={y0}
            x2={x1}
            y2={y0}
            stroke="#64748b"
            strokeWidth="1.5"
          />
          <line
            x1={x0}
            y1={y1}
            x2={x0}
            y2={y0}
            stroke="#64748b"
            strokeWidth="1.5"
          />

          {/* Full projected lines */}
          <path
            d={cheapLine}
            fill="none"
            stroke="#e11d48"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d={reliableLine}
            fill="none"
            stroke="#059669"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Break-even marker */}
          <circle
            cx={beX}
            cy={beY}
            r="7"
            fill="#fef08a"
            stroke="#b45309"
            strokeWidth="2.5"
          />
          <g transform={`translate(${beX - 58}, ${beY - 40})`}>
            <rect
              width="116"
              height="24"
              rx="12"
              fill="#fef3c7"
              stroke="#d97706"
              strokeWidth="1.3"
            />
            <text
              x="58"
              y="15.5"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="800"
              fill="#92400e"
              fontFamily="ui-monospace, monospace"
            >
              {`Y${BREAK_EVEN_YR.toFixed(1)} • $22.7k`}
            </text>
          </g>

          {/* Current Year vertical cursor */}
          <line
            x1={mapX(year)}
            y1={y1}
            x2={mapX(year)}
            y2={y0}
            stroke="#0f172a"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle
            cx={mapX(year)}
            cy={mapY(cheapNow)}
            r="6"
            fill="#e11d48"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <circle
            cx={mapX(year)}
            cy={mapY(reliableNow)}
            r="6"
            fill="#059669"
            stroke="#ffffff"
            strokeWidth="2"
          />

          {/* Floating curve labels at right */}
          <text
            x={x1 - 4}
            y={mapY(CHEAP_CAPEX + CHEAP_ANNUAL * 10) - 9}
            textAnchor="end"
            fontSize="11"
            fontWeight="800"
            fill="#be123c"
          >
            {`$44k (${isAr ? 'رخيصة' : 'Cheap'})`}
          </text>
          <text
            x={x1 - 4}
            y={mapY(RELIABLE_CAPEX + RELIABLE_ANNUAL * 10) + 17}
            textAnchor="end"
            fontSize="11"
            fontWeight="800"
            fill="#047857"
          >
            {`$32k (${isAr ? 'اعتمادية' : 'Reliable'})`}
          </text>
        </svg>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300/80 pt-4 dark:border-slate-800">
          <label className="min-w-[210px] flex-1 text-xs font-bold text-slate-700 dark:text-slate-200">
            <span className="flex items-center justify-between">
              <span>{isAr ? 'سنة المقارنة' : 'Comparison Year'}</span>
              <span
                dir="ltr"
                className="font-mono text-sm text-slate-900 dark:text-white"
              >
                {`Year ${year}`}
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="mt-1.5 w-full accent-slate-800 dark:accent-emerald-500"
            />
          </label>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {reliableWins ? (
              isAr ? (
                <>
                  عند السنة {year}: الاعتمادية{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-emerald-700 dark:text-emerald-400"
                  >
                    ${reliableNow.toLocaleString('en-US')}
                  </span>{' '}
                  مقابل{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-rose-700 dark:text-rose-400"
                  >
                    ${cheapNow.toLocaleString('en-US')}
                  </span>{' '}
                  — وفر صافي{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-emerald-700 dark:text-emerald-400"
                  >
                    ${diff.toLocaleString('en-US')}
                  </span>
                  .
                </>
              ) : (
                <>
                  At Year {year}: Reliable{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-emerald-700 dark:text-emerald-400"
                  >
                    ${reliableNow.toLocaleString('en-US')}
                  </span>{' '}
                  vs Cheap{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-rose-700 dark:text-rose-400"
                  >
                    ${cheapNow.toLocaleString('en-US')}
                  </span>{' '}
                  — net saving{' '}
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-emerald-700 dark:text-emerald-400"
                  >
                    ${diff.toLocaleString('en-US')}
                  </span>
                  .
                </>
              )
            ) : isAr ? (
              <>
                قبل نقطة التعادل (السنة 3.3): السيارة الرخيصة تبدو أوفر مؤقتاً
                بفارق{' '}
                <span
                  dir="ltr"
                  className="font-mono font-bold text-rose-700 dark:text-rose-400"
                >
                  ${diff.toLocaleString('en-US')}
                </span>
                .
              </>
            ) : (
              <>
                Before break-even (Year 3.3): the cheap car looks cheaper by{' '}
                <span
                  dir="ltr"
                  className="font-mono font-bold text-rose-700 dark:text-rose-400"
                >
                  ${diff.toLocaleString('en-US')}
                </span>
                .
              </>
            )}
          </p>
        </div>
      </div>
    </figure>
  );
}
