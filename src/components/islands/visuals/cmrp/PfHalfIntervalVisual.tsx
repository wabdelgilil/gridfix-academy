import { useId, useState } from 'react';

interface PfHalfIntervalVisualProps {
  lang?: 'ar' | 'en';
}

export default function PfHalfIntervalVisual({
  lang = 'ar',
}: PfHalfIntervalVisualProps) {
  const [pfDays, setPfDays] = useState(40);
  const [inspectDays, setInspectDays] = useState(20);
  const [onsetOffset, setOnsetOffset] = useState(1); // Days after inspection #1
  const isAr = lang === 'ar';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const wedgeId = `${uid}-wedge`;

  const maxRecommended = Math.floor(pfDays / 2);
  const totalHorizon = Math.max(100, pfDays + inspectDays + 20);

  // Inspection pings starting at day 0
  const pings: number[] = [];
  for (let d = 0; d <= totalHorizon; d += inspectDays) {
    pings.push(d);
  }

  const pointP = onsetOffset;
  const pointF = pointP + pfDays;

  // First inspection strictly at or after Point P and strictly before Point F
  const caughtDay = pings.find((d) => d >= pointP && d < pointF) ?? null;
  const missed = caughtDay === null;
  const netLeadTime = caughtDay !== null ? pointF - caughtDay : 0;

  const isRuleCompliant = inspectDays <= maxRecommended;
  const isOverInspecting = inspectDays < Math.max(3, Math.floor(pfDays / 4));

  const mapX = (d: number) => 42 + (d / totalHorizon) * 516;
  const pX = mapX(pointP);
  const fX = mapX(pointF);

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
            viewBox="0 0 600 220"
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
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.28" />
                <stop offset="55%" stopColor="#d97706" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#dc2626" stopOpacity="0.48" />
              </linearGradient>
            </defs>

            <rect width="600" height="220" fill={`url(#${gridId})`} rx="6" />

            {/* P-F Degradation Wedge */}
            <path
              d={`M ${pX} 74 Q ${(pX + fX) / 2} 84 ${fX} 152 L ${pX} 152 Z`}
              fill={`url(#${wedgeId})`}
              stroke={missed ? '#dc2626' : '#0284c7'}
              strokeWidth="1.6"
            />
            {/* Degradation Curve Line */}
            <path
              d={`M 42 74 L ${pX} 74 Q ${(pX + fX) / 2} 84 ${fX} 152`}
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Main horizontal time axis */}
            <line
              x1="42"
              y1="152"
              x2="564"
              y2="152"
              stroke="#334155"
              strokeWidth="2"
            />

            {/* Point P vertical marker */}
            <line
              x1={pX}
              y1="44"
              x2={pX}
              y2="152"
              stroke="#0284c7"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <circle
              cx={pX}
              cy="74"
              r="6"
              fill="#0284c7"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
            <text
              x={pX}
              y="36"
              textAnchor="middle"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="800"
              fill="#0284c7"
            >
              P (D{pointP})
            </text>

            {/* Point F vertical marker */}
            <line
              x1={fX}
              y1="44"
              x2={fX}
              y2="152"
              stroke="#dc2626"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <circle
              cx={fX}
              cy="152"
              r="6"
              fill="#dc2626"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
            <text
              x={fX}
              y="36"
              textAnchor="middle"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="800"
              fill="#dc2626"
            >
              F (D{pointF})
            </text>

            {/* P-F Interval bracket above curve */}
            <line
              x1={pX}
              y1="54"
              x2={fX}
              y2="54"
              stroke="#475569"
              strokeWidth="1.4"
            />
            <rect
              x={(pX + fX) / 2 - 36}
              y="45"
              width="72"
              height="16"
              rx="3"
              fill="#1e293b"
            />
            <text
              x={(pX + fX) / 2}
              y="56"
              textAnchor="middle"
              fontSize="9.5"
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
                    y1={isCatch ? 82 : 142}
                    x2={px}
                    y2="162"
                    stroke={isCatch ? '#16a34a' : '#64748b'}
                    strokeWidth={isCatch ? 2.8 : 1.8}
                  />
                  <polygon
                    points={`${px},162 ${px - 6},174 ${px + 6},174`}
                    fill={isCatch ? '#16a34a' : '#334155'}
                  />
                  <text
                    x={px}
                    y="188"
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
                        x={px - 28}
                        y="62"
                        width="56"
                        height="16"
                        rx="3"
                        fill="#16a34a"
                      />
                      <text
                        x={px}
                        y="73"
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
                  x={mapX(caughtDay)}
                  y="198"
                  width={Math.max(4, fX - mapX(caughtDay))}
                  height="11"
                  rx="2"
                  fill="#16a34a"
                  opacity="0.85"
                />
                <text
                  x={(mapX(caughtDay) + fX) / 2}
                  y="206.5"
                  textAnchor="middle"
                  fontSize="8"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  NET: {netLeadTime}d
                </text>
              </g>
            )}

            {/* Missed badge if failed before next ping */}
            {missed && (
              <g>
                <rect
                  x={Math.min(480, Math.max(42, fX - 36))}
                  y="108"
                  width="72"
                  height="20"
                  rx="4"
                  fill="#dc2626"
                />
                <text
                  x={Math.min(516, Math.max(78, fX))}
                  y="121.5"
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
