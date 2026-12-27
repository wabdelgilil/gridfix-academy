import { useId, useState } from 'react';

interface PfHalfIntervalVisualProps {
  lang?: 'ar' | 'en';
}

export default function PfHalfIntervalVisual({
  lang = 'ar',
}: PfHalfIntervalVisualProps) {
  const [pfDays, setPfDays] = useState(40);
  const [inspectDays, setInspectDays] = useState(20);
  const [onsetOffset, setOnsetOffset] = useState(1);
  const isAr = lang === 'ar';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const wedgeId = `${uid}-wedge`;

  const maxRecommended = Math.floor(pfDays / 2);
  const totalHorizon = Math.max(100, pfDays + inspectDays + 20);

  const pings: number[] = [];
  for (let d = 0; d <= totalHorizon; d += inspectDays) {
    pings.push(d);
  }

  const pointP = onsetOffset;
  const pointF = pointP + pfDays;

  const caughtDay = pings.find((d) => d >= pointP && d < pointF) ?? null;
  const missed = caughtDay === null;
  const netLeadTime = caughtDay !== null ? pointF - caughtDay : 0;

  const isRuleCompliant = inspectDays <= maxRecommended;
  const isOverInspecting = inspectDays < Math.max(3, Math.floor(pfDays / 4));

  const mapX = (d: number) => 42 + (d / totalHorizon) * 516;
  const pX = mapX(pointP);
  const fX = mapX(pointF);
  const spanPx = fX - pX;

  // Collision guards for narrow P-F spans
  const isTightSpan = spanPx < 88;
  const pLabelAnchor: 'end' | 'middle' = isTightSpan ? 'end' : 'middle';
  const pLabelX = isTightSpan ? Math.max(40, pX - 4) : pX;
  const fLabelAnchor: 'start' | 'middle' = isTightSpan ? 'start' : 'middle';
  const fLabelX = isTightSpan ? Math.min(562, fX + 4) : fX;

  const pillWidth = pfDays < 20 ? 64 : 74;
  const rawPillCenter = (pX + fX) / 2;
  const pillCenter = Math.min(
    558 - pillWidth / 2,
    Math.max(42 + pillWidth / 2, rawPillCenter)
  );

  // Subtle tick marks along the horizontal axis
  const tickStep = totalHorizon > 140 ? 25 : 20;
  const axisTicks: number[] = [];
  for (let t = 0; t <= totalHorizon; t += tickStep) {
    axisTicks.push(t);
  }

  const caughtPx = caughtDay !== null ? mapX(caughtDay) : 0;
  const caughtPillX = Math.min(532, Math.max(44, caughtPx - 28));
  const netBarW = caughtDay !== null ? Math.max(4, fX - caughtPx) : 0;
  const netFitsInside = netBarW >= 54;

  const missedBadgeCenter = Math.min(520, Math.max(78, fX));

  const statusColor = missed
    ? '#dc2626'
    : !isRuleCompliant
      ? '#d97706'
      : isOverInspecting
        ? '#0284c7'
        : '#16a34a';

  const statusText = isAr
    ? missed
      ? `تم تفويت العطل! بدأ الخلل في اليوم ${pointP} وانهارت المعدة في اليوم ${pointF} قبل وصول جولة التفتيش التالية.`
      : !isRuleCompliant
        ? `تم التقاطه بالصدفة في اليوم ${caughtDay} (مهلة صافية ${netLeadTime} يوماً)، لكن التردد (${inspectDays} يوماً) أطول من P-F / 2 = ${maxRecommended} يوماً — أي تأخير طفيف سيؤدي لتفويته!`
        : isOverInspecting
          ? `فحص مفرط (Over-Inspection): تردد ${inspectDays} يوماً يلتقط العطل مبكراً (${netLeadTime} يوماً مهلة صافية)، لكنه يستهلك ساعات الفنيين بلا عائد إضافي مبرر.`
          : `مطابق لقاعدة نصف الفاصل: جولة اليوم ${caughtDay} التقطت الخلل حتماً، ويتبقى للمخطط ${netLeadTime} يوماً صافية لتجهيز قطع الغيار والجدولة الهادئة.`
    : missed
      ? `Defect Missed! Fault started on Day ${pointP} and reached Functional Failure (F) on Day ${pointF} before the next inspection ping arrived.`
      : !isRuleCompliant
        ? `Caught by luck on Day ${caughtDay} (${netLeadTime}d net window), yet your ${inspectDays}d interval exceeds P-F / 2 = ${maxRecommended}d — risky!`
        : isOverInspecting
          ? `Over-Inspection: ${inspectDays}d catches faults very early (${netLeadTime}d net lead time) but consumes extra crew hours unnecessarily.`
          : `Compliant with Half-Interval Rule: Day ${caughtDay} ping catches the defect safely with ${netLeadTime} net days for planned repair.`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الهدف التعليمي: إثبات قاعدة نصف الفاصل (Interval ≤ P-F / 2) رياضياً وبصرياً عبر مقارنة تردد الجولات بموعد بدء العطل.'
            : 'Learning objective: Prove the Half-Interval Rule (Interval ≤ P-F / 2) visually against moving defect onset days.'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setInspectDays(maxRecommended);
              setOnsetOffset(1);
            }}
            className="cursor-pointer rounded border border-emerald-700 bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-emerald-800"
          >
            {isAr ? 'P-F / 2 (مثالي)' : 'P-F / 2 (Safe)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setInspectDays(Math.max(5, Math.floor(pfDays / 3)));
              setOnsetOffset(1);
            }}
            className="cursor-pointer rounded border border-sky-700 bg-sky-700 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-sky-800"
          >
            {isAr ? 'P-F / 3 (مهلة أكبر)' : 'P-F / 3 (Extra Lead)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setInspectDays(pfDays);
              setOnsetOffset(1);
            }}
            className="cursor-pointer rounded border border-rose-700 bg-rose-700 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-rose-800"
          >
            {isAr ? 'تساوي P-F (خطر!)' : 'Equal to P-F (Risk!)'}
          </button>
        </div>
      </div>

      <div className="space-y-4 p-5">
        {/* Drafting-paper SVG Timeline */}
        <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60">
          <svg
            viewBox="0 0 600 232"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مخطط زمني تفاعلي يوضح قاعدة نصف الفاصل P-F / 2 والتقاط العطل'
                : 'Interactive timeline simulator proving the P-F / 2 half-interval rule'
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
                  stroke="rgba(100,116,139,0.14)"
                  strokeWidth="0.7"
                />
              </pattern>
              <linearGradient id={wedgeId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#d97706" stopOpacity="0.30" />
                <stop offset="100%" stopColor="#dc2626" stopOpacity="0.44" />
              </linearGradient>
            </defs>

            <rect width="600" height="232" fill={`url(#${gridId})`} rx="6" />

            {/* Reference healthy condition band */}
            <rect
              x="42"
              y="74"
              width={Math.max(0, pX - 42)}
              height="86"
              fill="#16a34a"
              fillOpacity="0.06"
            />

            {/* P-F Degradation Wedge with smooth area fill */}
            <path
              d={`M ${pX} 74 Q ${(pX + fX) / 2} 84 ${fX} 160 L ${pX} 160 Z`}
              fill={`url(#${wedgeId})`}
              stroke={missed ? '#dc2626' : '#0284c7'}
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />

            {/* Vertical subtle baseline grid ticks */}
            {axisTicks.map((t) => {
              const tx = mapX(t);
              return (
                <g key={t}>
                  <line
                    x1={tx}
                    y1="156"
                    x2={tx}
                    y2="164"
                    stroke="#64748b"
                    strokeWidth="1.2"
                  />
                  <line
                    x1={tx}
                    y1="74"
                    x2={tx}
                    y2="156"
                    stroke="rgba(100,116,139,0.12)"
                    strokeWidth="0.8"
                    strokeDasharray="2 3"
                  />
                </g>
              );
            })}

            {/* Degradation Curve Line */}
            <path
              d={`M 42 74 L ${pX} 74 Q ${(pX + fX) / 2} 84 ${fX} 160`}
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Main horizontal time axis */}
            <line
              x1="42"
              y1="160"
              x2="564"
              y2="160"
              stroke="#334155"
              strokeWidth="2"
            />
            <polygon points="564,160 558,156.5 558,163.5" fill="#334155" />

            {/* Left Y-axis condition label */}
            <text
              x="36"
              y="77"
              textAnchor="end"
              fontSize="7.5"
              fontFamily="monospace"
              fontWeight="700"
              fill="#475569"
            >
              OK
            </text>
            <text
              x="36"
              y="163"
              textAnchor="end"
              fontSize="7.5"
              fontFamily="monospace"
              fontWeight="700"
              fill="#dc2626"
            >
              FAIL
            </text>

            {/* Point P vertical marker & guarded label */}
            <line
              x1={pX}
              y1="28"
              x2={pX}
              y2="160"
              stroke="#0284c7"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <circle cx={pX} cy="74" r="8.5" fill="#0284c7" fillOpacity="0.2" />
            <circle
              cx={pX}
              cy="74"
              r="5.5"
              fill="#0284c7"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
            <text
              x={pLabelX}
              y="22"
              textAnchor={pLabelAnchor}
              fontSize="10.5"
              fontFamily="monospace"
              fontWeight="800"
              fill="#0284c7"
            >
              P (D{pointP})
            </text>

            {/* Point F vertical marker & guarded label */}
            <line
              x1={fX}
              y1="28"
              x2={fX}
              y2="160"
              stroke="#dc2626"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <circle cx={fX} cy="160" r="8.5" fill="#dc2626" fillOpacity="0.2" />
            <circle
              cx={fX}
              cy="160"
              r="5.5"
              fill="#dc2626"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
            <text
              x={fLabelX}
              y="22"
              textAnchor={fLabelAnchor}
              fontSize="10.5"
              fontFamily="monospace"
              fontWeight="800"
              fill="#dc2626"
            >
              F (D{pointF})
            </text>

            {/* P-F Interval bracket above curve — guarded against overlap */}
            <line
              x1={pX}
              y1="44"
              x2={fX}
              y2="44"
              stroke="#475569"
              strokeWidth="1.5"
            />
            <line
              x1={pX}
              y1="40"
              x2={pX}
              y2="48"
              stroke="#475569"
              strokeWidth="1.4"
            />
            <line
              x1={fX}
              y1="40"
              x2={fX}
              y2="48"
              stroke="#475569"
              strokeWidth="1.4"
            />
            <rect
              x={pillCenter - pillWidth / 2}
              y="35"
              width={pillWidth}
              height="16"
              rx="3"
              fill="#0f172a"
            />
            <text
              x={pillCenter}
              y="46"
              textAnchor="middle"
              fontSize={pfDays < 20 ? '8.5' : '9.5'}
              fontFamily="monospace"
              fontWeight="700"
              fill="#f8fafc"
            >
              P-F = {pfDays}d
            </text>

            {/* Inspection Pings along timeline */}
            {pings.map((d) => {
              const px = mapX(d);
              const isCatch = caughtDay === d;
              return (
                <g key={d}>
                  <line
                    x1={px}
                    y1={isCatch ? 82 : 149}
                    x2={px}
                    y2="170"
                    stroke={isCatch ? '#16a34a' : '#64748b'}
                    strokeWidth={isCatch ? 2.6 : 1.7}
                  />
                  <polygon
                    points={`${px},169 ${px - 5.5},180 ${px + 5.5},180`}
                    fill={isCatch ? '#16a34a' : '#334155'}
                  />
                  <text
                    x={px}
                    y="194"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="monospace"
                    fontWeight={isCatch ? '800' : '600'}
                    fill={isCatch ? '#15803d' : '#475569'}
                  >
                    D{d}
                  </text>
                  {isCatch && (
                    <g>
                      <rect
                        x={caughtPillX}
                        y="61"
                        width="56"
                        height="17"
                        rx="3"
                        fill="#15803d"
                        stroke="#ffffff"
                        strokeWidth="1"
                      />
                      <text
                        x={caughtPillX + 28}
                        y="72.5"
                        textAnchor="middle"
                        fontSize="8.5"
                        fontFamily="monospace"
                        fontWeight="800"
                        fill="#ffffff"
                      >
                        CAUGHT
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Net Lead Time highlight bar when caught */}
            {caughtDay !== null && (
              <g>
                <rect
                  x={caughtPx}
                  y="206"
                  width={netBarW}
                  height="13"
                  rx="2.5"
                  fill="#16a34a"
                  opacity="0.9"
                />
                {netFitsInside ? (
                  <text
                    x={(caughtPx + fX) / 2}
                    y="215.5"
                    textAnchor="middle"
                    fontSize="8"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    NET: {netLeadTime}d
                  </text>
                ) : (
                  <g>
                    <rect
                      x={Math.min(526, fX + 6)}
                      y="206"
                      width="52"
                      height="13"
                      rx="2.5"
                      fill="#15803d"
                    />
                    <text
                      x={Math.min(526, fX + 6) + 26}
                      y="215.5"
                      textAnchor="middle"
                      fontSize="7.8"
                      fontFamily="monospace"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      NET: {netLeadTime}d
                    </text>
                  </g>
                )}
              </g>
            )}

            {/* Missed badge if failed before next ping */}
            {missed && (
              <g>
                <rect
                  x={missedBadgeCenter - 38}
                  y="112"
                  width="76"
                  height="22"
                  rx="4"
                  fill="#dc2626"
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
                <text
                  x={missedBadgeCenter}
                  y="126.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  MISSED F!
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Sliders + Compact KPI strip */}
        <div className="grid gap-4 md:grid-cols-3">
          <label className="rounded-lg border border-slate-300 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span>{isAr ? 'الفاصل الزمني P-F' : 'P-F Interval'}</span>
              <span dir="ltr" className="font-mono text-[#1482DB]">
                {pfDays}d
              </span>
            </div>
            <input
              type="range"
              min={12}
              max={90}
              step={2}
              value={pfDays}
              onChange={(e) => setPfDays(Number(e.target.value))}
              className="w-full cursor-pointer accent-[#1482DB]"
            />
          </label>

          <label className="rounded-lg border border-slate-300 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span>
                {isAr ? 'تردد التفتيش الفعلي' : 'Inspection Interval'}
              </span>
              <span
                dir="ltr"
                className="font-mono"
                style={{ color: statusColor }}
              >
                {inspectDays}d
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={90}
              step={1}
              value={inspectDays}
              onChange={(e) => setInspectDays(Number(e.target.value))}
              className="w-full cursor-pointer accent-amber-600"
            />
          </label>

          <label className="rounded-lg border border-slate-300 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span>{isAr ? 'يوم بدء العطل (P)' : 'Defect Onset Day (P)'}</span>
              <span
                dir="ltr"
                className="font-mono text-slate-700 dark:text-slate-200"
              >
                D{onsetOffset}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={28}
              step={1}
              value={onsetOffset}
              onChange={(e) => setOnsetOffset(Number(e.target.value))}
              className="w-full cursor-pointer accent-slate-600"
            />
          </label>
        </div>

        {/* Compact Dark Readout Strip */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            {
              label: isAr ? 'الحد الأقصى الآمن (P-F/2)' : 'Safe Max (P-F/2)',
              val: `${maxRecommended}d`,
              col: 'text-sky-400',
            },
            {
              label: isAr ? 'النسبة الحالية' : 'Ratio (Insp / P-F)',
              val: `${Math.round((inspectDays / pfDays) * 100)}%`,
              col: isRuleCompliant ? 'text-emerald-400' : 'text-rose-400',
            },
            {
              label: isAr ? 'المهلة الصافية المتبقية' : 'Net Planning Window',
              val: missed ? 'MISSED' : `${netLeadTime}d`,
              col: missed ? 'text-rose-400' : 'text-emerald-400',
            },
          ].map((k) => (
            <div
              key={k.label}
              className="rounded-lg bg-[#0f172a] px-3 py-2.5 text-center text-white"
            >
              <div className="text-[10px] text-slate-400">{k.label}</div>
              <div
                dir="ltr"
                className={`mt-0.5 font-mono text-sm font-extrabold ${k.col}`}
              >
                {k.val}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-3 text-xs font-semibold leading-relaxed dark:border-slate-700 dark:bg-slate-800/80"
        style={{
          borderInlineStartWidth: 4,
          borderInlineStartColor: statusColor,
        }}
      >
        {statusText}
      </div>
    </figure>
  );
}
