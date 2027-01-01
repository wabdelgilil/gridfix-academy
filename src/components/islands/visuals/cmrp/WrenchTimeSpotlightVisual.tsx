import { useId, useState } from 'react';

interface WrenchTimeSpotlightVisualProps {
  lang?: 'ar' | 'en';
}

interface WedgeSpec {
  id: string;
  share: number;
  fill: string;
  swatchColor: string;
  stroke: string;
  labelEn: string;
  labelAr: string;
}

const CX = 140;
const CY = 140;
const OUTER_R = 108;
const INNER_R = 62;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildDonutArc(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startDeg: number,
  endDeg: number
): string {
  const span = Math.max(0.01, Math.min(359.9, endDeg - startDeg));
  const safeEnd = startDeg + span;
  const oStart = polarToCartesian(cx, cy, outerR, startDeg);
  const oEnd = polarToCartesian(cx, cy, outerR, safeEnd);
  const iEnd = polarToCartesian(cx, cy, innerR, safeEnd);
  const iStart = polarToCartesian(cx, cy, innerR, startDeg);
  const largeArc = span > 180 ? 1 : 0;

  return [
    `M ${oStart.x.toFixed(2)} ${oStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${oEnd.x.toFixed(2)} ${oEnd.y.toFixed(2)}`,
    `L ${iEnd.x.toFixed(2)} ${iEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${iStart.x.toFixed(2)} ${iStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export default function WrenchTimeSpotlightVisual({
  lang = 'ar',
}: WrenchTimeSpotlightVisualProps) {
  const [wrenchPct, setWrenchPct] = useState(30);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const wrenchMetalId = `${uid}-metal`;
  const emeraldGradId = `${uid}-emerald`;
  const clockFaceId = `${uid}-face`;

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  const wastePct = 100 - wrenchPct;
  // Distribute non-wrench time realistically across four classic SMRP/Palmer delay buckets
  const partsPct = Math.round(wastePct * 0.34);
  const permitsPct = Math.round(wastePct * 0.24);
  const walkingPct = Math.round(wastePct * 0.25);
  const adminPct = Math.max(0, wastePct - partsPct - permitsPct - walkingPct);

  const wedges: WedgeSpec[] = [
    {
      id: 'wrench',
      share: wrenchPct,
      fill: `url(#${emeraldGradId})`,
      swatchColor: '#10B981',
      stroke: '#065F46',
      labelEn: 'Hands-on-Tools',
      labelAr: 'العمل المباشر على المعدة',
    },
    {
      id: 'parts',
      share: partsPct,
      fill: '#F59E0B',
      swatchColor: '#F59E0B',
      stroke: '#B45309',
      labelEn: 'Parts & Tool Hunt',
      labelAr: 'انتظار القطع والعدة',
    },
    {
      id: 'permits',
      share: permitsPct,
      fill: '#EA580C',
      swatchColor: '#EA580C',
      stroke: '#9A3412',
      labelEn: 'Permits & LOTO',
      labelAr: 'التصاريح والعزل',
    },
    {
      id: 'walking',
      share: walkingPct,
      fill: '#E11D48',
      swatchColor: '#E11D48',
      stroke: '#9F1239',
      labelEn: 'Walking & Travel',
      labelAr: 'المشي والتنقل',
    },
    {
      id: 'admin',
      share: adminPct,
      fill: '#64748B',
      swatchColor: '#64748B',
      stroke: '#334155',
      labelEn: 'Briefings & Breaks',
      labelAr: 'الاجتماعات والاستراحة',
    },
  ];

  let cursorDeg = 0;
  const computedWedges = wedges.map((w) => {
    const startDeg = cursorDeg;
    const endDeg = cursorDeg + (w.share / 100) * 360;
    cursorDeg = endDeg;
    return { ...w, startDeg, endDeg };
  });

  const isWorldClass = wrenchPct >= 55;
  const isTypical = wrenchPct >= 25 && wrenchPct <= 35;

  const badgeText = isWorldClass
    ? isAr
      ? 'مستوى عالمي'
      : 'WORLD-CLASS'
    : isTypical
      ? isAr
        ? 'مصنع معتاد'
        : 'TYPICAL PLANT'
      : wrenchPct > 35
        ? isAr
          ? 'تحسن ملحوظ'
          : 'IMPROVING'
        : isAr
          ? 'هدر حاد'
          : 'SEVERE WASTE';

  const badgeColor = isWorldClass
    ? '#047857'
    : wrenchPct > 35
      ? '#0369A1'
      : isTypical
        ? '#B45309'
        : '#BE123C';

  // Clock ticks around outer rim
  const clockTicks = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'ساعة الوردية: أين يذهب وقت الفني؟ (زمن المفتاح)'
            : 'The Shift Clock: Where Does Wrench Time Go?'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          {wrenchPct}% Hands-on · {((wrenchPct / 100) * 8).toFixed(1)}h / 8h
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-6 dark:bg-slate-950/70">
        <div className="grid items-center gap-6 md:grid-cols-[280px_1fr]">
          {/* Donut Column: pure SVG clock ring + native HTML top caption */}
          <div className="mx-auto flex w-full max-w-[280px] flex-col items-center gap-2">
            <p className="text-center text-xs font-bold text-slate-600 dark:text-slate-300">
              {isAr ? (
                <>
                  8 ساعات وردية (<span dir="ltr">480</span> دقيقة)
                </>
              ) : (
                '8-Hour Shift (480 min)'
              )}
            </p>

            <svg
              viewBox="0 0 280 280"
              className="h-auto w-full max-w-[280px]"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? `مخطط ساعة دائري لزمن المفتاح يوضح نسبة ${wrenchPct}% للعمل المباشر على المعدة مقابل ${wastePct}% في المعوقات`
                  : `Proportional shift clock donut showing ${wrenchPct}% hands-on-tools wrench time versus ${wastePct}% delay losses`
              }
            >
              <defs>
                <linearGradient id={wrenchMetalId} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E2E8F0" />
                  <stop offset="35%" stopColor="#94A3B8" />
                  <stop offset="68%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>

                <linearGradient id={emeraldGradId} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#34D399" />
                  <stop offset="50%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>

                <radialGradient id={clockFaceId} cx="42%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#E8E3D6" />
                </radialGradient>
              </defs>

              {/* Ambient studio ground shadow under clock ring */}
              <ellipse
                cx={CX}
                cy="268"
                rx="96"
                ry="8"
                fill="#64748B"
                opacity="0.14"
              />

              {/* Subtle outer bezel ring */}
              <circle
                cx={CX}
                cy={CY}
                r={OUTER_R + 14}
                fill="#E7E2D5"
                stroke="#C7C0AE"
                strokeWidth="2"
              />
              <circle
                cx={CX}
                cy={CY}
                r={OUTER_R + 6}
                fill="#FAF7F0"
                stroke="#D4CEC0"
                strokeWidth="1"
              />

              {/* 12 subtle clock hour ticks */}
              {clockTicks.map((deg) => {
                const p1 = polarToCartesian(CX, CY, OUTER_R + 9, deg);
                const p2 = polarToCartesian(CX, CY, OUTER_R + 13, deg);
                const major = deg % 90 === 0;
                return (
                  <line
                    key={deg}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={major ? '#475569' : '#94A3B8'}
                    strokeWidth={major ? '2.2' : '1.2'}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Donut wedges */}
              {computedWedges.map((w) => {
                if (w.share <= 0) return null;
                return (
                  <path
                    key={w.id}
                    d={buildDonutArc(
                      CX,
                      CY,
                      OUTER_R,
                      INNER_R,
                      w.startDeg,
                      w.endDeg
                    )}
                    fill={w.fill}
                    stroke="#FAF7F0"
                    strokeWidth="2.5"
                    className="transition-all duration-300 motion-reduce:transition-none"
                  />
                );
              })}

              {/* Inner warm dial face */}
              <circle
                cx={CX}
                cy={CY}
                r={INNER_R - 2}
                fill={`url(#${clockFaceId})`}
                stroke="#CBD5E1"
                strokeWidth="1.5"
              />

              {/* Sculpted metallic wrench silhouette centered inside the clock ring */}
              <g
                transform={`translate(${CX}, ${CY - 12}) rotate(-38)`}
                opacity="0.22"
              >
                {/* Handle shaft */}
                <rect
                  x="-34"
                  y="-6.5"
                  width="62"
                  height="13"
                  rx="4"
                  fill={`url(#${wrenchMetalId})`}
                />
                <rect
                  x="-24"
                  y="-2.4"
                  width="40"
                  height="4.8"
                  rx="2"
                  fill="#F8FAFC"
                  opacity="0.55"
                />
                {/* Right open jaw */}
                <path
                  d="M 24 -12 A 14 14 0 1 1 24 12 L 32 5 L 22 5 L 22 -5 L 32 -5 Z"
                  fill={`url(#${wrenchMetalId})`}
                />
                {/* Left box ring */}
                <circle
                  cx="-35"
                  cy="0"
                  r="10.5"
                  fill={`url(#${wrenchMetalId})`}
                />
                <circle cx="-35" cy="0" r="4.8" fill="#FAF7F0" />
              </g>

              {/* Center readout */}
              <text
                x={CX}
                y={CY + 4}
                textAnchor="middle"
                fill={badgeColor}
                fontSize="30"
                fontWeight="900"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                {wrenchPct}%
              </text>
              <text
                x={CX}
                y={CY + 24}
                textAnchor="middle"
                fill="#475569"
                fontSize="10"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {badgeText}
              </text>
            </svg>
          </div>

          {/* Breakdown Column: crisp native HTML horizontal bars + SMRP pill */}
          <div className="flex flex-col gap-4 md:border-s md:border-[#DDD7C8] md:border-dashed md:ps-6 dark:md:border-slate-700/80">
            <h4 className="border-b border-[#D4CEC0] pb-2 text-sm font-extrabold text-slate-800 dark:border-slate-700 dark:text-slate-100">
              {isAr ? 'توزيع وقت الوردية الفعلي' : 'Shift Time Breakdown'}
            </h4>

            <div className="flex flex-col gap-3">
              {computedWedges.map((item) => {
                const minutes = Math.round((item.share / 100) * 480);
                const widthPct = Math.max(
                  item.share > 0 ? 2 : 0,
                  Math.min(100, item.share)
                );
                return (
                  <div key={item.id} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                      <span className="flex min-w-0 items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
                        <span
                          className="h-3 w-3 shrink-0 rounded-full"
                          style={{ backgroundColor: item.swatchColor }}
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          {isAr ? item.labelAr : item.labelEn}
                        </span>
                      </span>
                      <span
                        dir="ltr"
                        className={`shrink-0 font-mono text-xs font-extrabold sm:text-sm ${
                          item.id === 'wrench'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {item.share}% ({minutes}m)
                      </span>
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5E0D4] dark:bg-slate-800">
                      <div
                        className="h-full rounded-full transition-all duration-300 motion-reduce:transition-none"
                        style={{
                          width: `${widthPct}%`,
                          backgroundColor: item.swatchColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className={`rounded-xl border px-3.5 py-2 text-center text-xs font-extrabold ${
                isWorldClass
                  ? 'border-emerald-500/70 bg-emerald-50 text-emerald-900 dark:border-emerald-600/60 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : 'border-amber-500/70 bg-amber-50 text-amber-900 dark:border-amber-600/60 dark:bg-amber-950/40 dark:text-amber-200'
              }`}
            >
              {isAr ? (
                <>
                  SMRP: المعتاد{' '}
                  <span dir="ltr" className="font-mono">
                    25%–35%
                  </span>{' '}
                  • العالمي{' '}
                  <span dir="ltr" className="font-mono">
                    55%–65%
                  </span>
                </>
              ) : (
                <>
                  SMRP: Typical{' '}
                  <span dir="ltr" className="font-mono">
                    25%–35%
                  </span>{' '}
                  • World-Class{' '}
                  <span dir="ltr" className="font-mono">
                    55%–65%
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="flex min-w-[210px] flex-1 items-center gap-3 text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="whitespace-nowrap">
              {isAr ? 'نسبة زمن المفتاح:' : 'Wrench Time:'}
            </span>
            <input
              type="range"
              min={20}
              max={68}
              step={1}
              value={wrenchPct}
              onChange={(e) => setWrenchPct(Number(e.target.value))}
              aria-label={isAr ? 'نسبة زمن المفتاح' : 'Wrench time percentage'}
              className="h-2 flex-1 cursor-pointer accent-emerald-700 dark:accent-emerald-500"
            />
            <span
              dir="ltr"
              className="min-w-[44px] text-right font-mono text-sm font-black text-slate-900 dark:text-white"
            >
              {wrenchPct}%
            </span>
          </label>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setWrenchPct(30)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                wrenchPct === 30
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-amber-50 hover:text-amber-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? (
                <>
                  معتاد{' '}
                  <span dir="ltr" className="font-mono">
                    30%
                  </span>
                </>
              ) : (
                <>
                  Typical{' '}
                  <span dir="ltr" className="font-mono">
                    30%
                  </span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setWrenchPct(60)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                wrenchPct === 60
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? (
                <>
                  عالمي{' '}
                  <span dir="ltr" className="font-mono">
                    60%
                  </span>
                </>
              ) : (
                <>
                  World-Class{' '}
                  <span dir="ltr" className="font-mono">
                    60%
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr ? (
            <>
              رفع زمن المفتاح من{' '}
              <span dir="ltr" className="font-mono font-bold">
                30%
              </span>{' '}
              إلى{' '}
              <span dir="ltr" className="font-mono font-bold">
                60%
              </span>{' '}
              يضاعف إنتاجية الفريق كأنك عيّنت ضعف عدد الفنيين — دون أي جهد بدني
              إضافي.
            </>
          ) : (
            'Lifting wrench time from 30% to 60% doubles crew output — equivalent to doubling headcount with zero extra physical strain.'
          )}
        </figcaption>
      </div>
    </figure>
  );
}
