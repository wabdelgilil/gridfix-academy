import { useId, useState } from 'react';

interface OvertimeFatigueBalanceVisualProps {
  lang?: 'ar' | 'en';
}

export default function OvertimeFatigueBalanceVisual({
  lang = 'ar',
}: OvertimeFatigueBalanceVisualProps) {
  const [otPct, setOtPct] = useState(5);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const bgGradId = `${uid}-bg`;
  const batteryShellId = `${uid}-shell`;
  const flameGradId = `${uid}-flame`;

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  // Battery drains from 100% at 0% OT down to 16% at 25% OT
  const energyPct = Math.round(Math.max(16, 100 - otPct * 3.36));
  const maxBarH = 148;
  const fillH = Math.round((energyPct / 100) * maxBarH);
  const fillY = 82 + (maxBarH - fillH);

  // Cost multiplier grows smoothly from 1.0x -> 1.5x -> 2.0x+
  const costMultiplier = +(1.0 + (otPct / 25) * 1.0).toFixed(2);
  const flameH = 26 + (otPct / 25) * 124;
  const flameTopY = 230 - flameH;

  const isElite = otPct <= 5;
  const isHealthy = otPct > 5 && otPct <= 10;

  const stateColor = isElite ? '#047857' : isHealthy ? '#D97706' : '#BE123C';
  const stateFill = isElite ? '#10B981' : isHealthy ? '#F59E0B' : '#E11D48';
  const stateLabel = isElite
    ? isAr
      ? 'طاقة ممتازة (≤5%)'
      : 'WORLD-CLASS (≤5%)'
    : isHealthy
      ? isAr
        ? 'حد التنبيه (6–10%)'
        : 'HEALTHY LIMIT (6–10%)'
      : isAr
        ? 'إرهاق وخطر حوادث (>10%)'
        : 'BURNOUT & RISK (>10%)';

  const sparkPositions = [
    { x: 520, y: flameTopY - 12, r: 4 },
    { x: 576, y: flameTopY - 22, r: 3.5 },
    { x: 548, y: flameTopY - 30, r: 4.5 },
    { x: 506, y: flameTopY + 4, r: 3 },
    { x: 590, y: flameTopY + 6, r: 3.2 },
  ];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex items-center justify-between border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'بطارية الفريق مقابل لهب التكلفة (العمل الإضافي)'
            : 'Crew Battery vs. Cost-Multiplier Flame (Overtime)'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          OT: {otPct}% · {costMultiplier.toFixed(2)}× Rate
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 295"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `بطارية طاقة الفنيين عند ${energyPct}% ومقياس مضاعف التكلفة عند ${costMultiplier}x مقابل نسبة عمل إضافي ${otPct}%`
              : `Crew energy battery at ${energyPct}% and cost-multiplier flame gauge at ${costMultiplier}x for ${otPct}% overtime`
          }
        >
          <defs>
            <linearGradient id={bgGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#ECE6D8" />
            </linearGradient>

            <linearGradient id={batteryShellId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="28%" stopColor="#94A3B8" />
              <stop offset="72%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            <linearGradient id={flameGradId} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="55%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>

          {/* Warm paper canvas */}
          <rect width="760" height="295" fill={`url(#${bgGradId})`} />
          <line
            x1="0"
            y1="242"
            x2="760"
            y2="242"
            stroke="#CFC7B4"
            strokeWidth="1.2"
          />

          {/* Status Pill top-center */}
          <rect
            x="265"
            y="16"
            width="230"
            height="30"
            rx="15"
            fill={isElite ? '#ECFDF5' : isHealthy ? '#FFFBEB' : '#FFF1F2'}
            stroke={stateColor}
            strokeWidth="1.6"
          />
          <text
            x="380"
            y="35"
            textAnchor="middle"
            fill={stateColor}
            fontSize="11.5"
            fontWeight="900"
            style={arabicTextStyle}
          >
            {stateLabel}
          </text>

          {/* LEFT: 3D Cylindrical Technician Battery */}
          <g transform="translate(215, 0)">
            <ellipse
              cx="0"
              cy="244"
              rx="68"
              ry="8"
              fill="#475569"
              opacity="0.16"
            />

            {/* Top brass terminal cap */}
            <rect
              x="-24"
              y="60"
              width="48"
              height="14"
              rx="4"
              fill={`url(#${batteryShellId})`}
              stroke="#1E293B"
              strokeWidth="1.2"
            />
            {/* Battery outer glass-metal cylinder */}
            <rect
              x="-58"
              y="74"
              width="116"
              height="164"
              rx="18"
              fill="#E2E8F0"
              stroke="#334155"
              strokeWidth="2.5"
            />
            {/* Liquid charge fill */}
            <rect
              x="-50"
              y={fillY}
              width="100"
              height={fillH}
              rx="12"
              fill={stateFill}
              className="transition-all duration-300 motion-reduce:transition-none"
            />
            {/* Glossy vertical cylinder reflection */}
            <rect
              x="-42"
              y="84"
              width="14"
              height="142"
              rx="7"
              fill="#FFFFFF"
              opacity="0.34"
            />
            {/* Charge readout */}
            <text
              x="0"
              y="162"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="24"
              fontWeight="900"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              {energyPct}%
            </text>
            <text
              x="0"
              y="181"
              textAnchor="middle"
              fill="#1E293B"
              fontSize="10"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr ? 'التركيز والسلامة' : 'FOCUS & SAFETY'}
            </text>

            {/* Bottom caption plaque */}
            <text
              x="0"
              y="268"
              textAnchor="middle"
              fill="#1E293B"
              fontSize="12"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr ? 'بطارية طاقة الفنيين' : 'Crew Energy Battery'}
            </text>
          </g>

          {/* CENTER: Subtle Balance Arrow */}
          <g transform="translate(380, 156)" opacity="0.55">
            <line
              x1="-38"
              y1="0"
              x2="38"
              y2="0"
              stroke="#64748B"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <text
              x="0"
              y="-10"
              textAnchor="middle"
              fill="#475569"
              fontSize="10"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              OT {otPct}%
            </text>
          </g>

          {/* RIGHT: Cost-Multiplier Flame Gauge */}
          <g transform="translate(545, 0)">
            <ellipse
              cx="0"
              cy="244"
              rx="68"
              ry="8"
              fill="#475569"
              opacity="0.16"
            />

            {/* Gauge glass backing tube */}
            <rect
              x="-52"
              y="74"
              width="104"
              height="164"
              rx="18"
              fill="#F1EDE2"
              stroke="#94A3B8"
              strokeWidth="2"
            />
            {/* Horizontal scale ticks */}
            {[1.0, 1.5, 2.0].map((m) => {
              const ty = 230 - ((m - 1.0) / 1.0) * 140;
              return (
                <g key={m}>
                  <line
                    x1="-52"
                    y1={ty}
                    x2="52"
                    y2={ty}
                    stroke="#CBD5E1"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="60"
                    y={ty + 4}
                    fill="#475569"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {m.toFixed(1)}×
                  </text>
                </g>
              );
            })}

            {/* Stylized rising flame silhouette */}
            <path
              d={`M -34 230 Q -36 ${flameTopY + 34}, 0 ${flameTopY} Q 36 ${flameTopY + 34}, 34 230 Z`}
              fill={`url(#${flameGradId})`}
              opacity="0.92"
              className="transition-all duration-300 motion-reduce:transition-none"
            />
            {/* Inner bright flame core */}
            <path
              d={`M -16 230 Q -14 ${flameTopY + 52}, 0 ${flameTopY + 26} Q 14 ${flameTopY + 52}, 16 230 Z`}
              fill="#FEF08A"
              opacity="0.72"
            />

            {/* Multiplier readout badge */}
            <rect
              x="-34"
              y="200"
              width="68"
              height="26"
              rx="13"
              fill="#FFFFFF"
              stroke={stateColor}
              strokeWidth="1.6"
            />
            <text
              x="0"
              y="218"
              textAnchor="middle"
              fill={stateColor}
              fontSize="13.5"
              fontWeight="900"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              {costMultiplier.toFixed(2)}×
            </text>

            {/* Bottom caption plaque */}
            <text
              x="0"
              y="268"
              textAnchor="middle"
              fill="#1E293B"
              fontSize="12"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr ? 'مضاعف تكلفة الساعة' : 'Wage Cost Multiplier'}
            </text>
          </g>

          {/* Rework sparks popping above flame when OT > 10% */}
          {otPct > 10 &&
            sparkPositions.map((sp, i) => (
              <g key={i}>
                <circle
                  cx={sp.x}
                  cy={sp.y}
                  r={sp.r}
                  fill="#F43F5E"
                  opacity="0.85"
                />
                <circle cx={sp.x} cy={sp.y} r={sp.r * 0.45} fill="#FEF08A" />
              </g>
            ))}

          {otPct > 10 && (
            <text
              x="545"
              y="56"
              textAnchor="middle"
              fill="#BE123C"
              fontSize="10"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr ? 'شرارات أخطاء وإعادة عمل!' : 'Rework & error sparks!'}
            </text>
          )}
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="flex min-w-[210px] flex-1 items-center gap-3 text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="whitespace-nowrap">
              {isAr ? 'نسبة العمل الإضافي:' : 'Overtime %:'}
            </span>
            <input
              type="range"
              min={0}
              max={25}
              step={1}
              value={otPct}
              onChange={(e) => setOtPct(Number(e.target.value))}
              aria-label={isAr ? 'نسبة العمل الإضافي' : 'Overtime percentage'}
              className="h-2 flex-1 cursor-pointer accent-rose-600 dark:accent-rose-500"
            />
            <span
              dir="ltr"
              className="min-w-[44px] text-right font-mono text-sm font-black text-slate-900 dark:text-white"
            >
              {otPct}%
            </span>
          </label>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOtPct(4)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                otPct === 4
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'عالمي 4%' : 'Elite 4%'}
            </button>
            <button
              type="button"
              onClick={() => setOtPct(10)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                otPct === 10
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-amber-50 hover:text-amber-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'الحد 10%' : 'Limit 10%'}
            </button>
            <button
              type="button"
              onClick={() => setOtPct(22)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                otPct === 22
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-rose-50 hover:text-rose-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'طوارئ 22%' : 'Crisis 22%'}
            </button>
          </div>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr
            ? 'العمل الإضافي المستمر فوق 10% ليس بطولة — بل إرهاق يرفع تكلفة الساعة ومعدلات إعادة العمل وحوادث السلامة.'
            : 'Chronic overtime above 10% is not dedication — it exhausts crews, multiplies wage cost, and drives rework and safety incidents.'}
        </figcaption>
      </div>
    </figure>
  );
}
