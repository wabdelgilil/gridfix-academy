import { useId, useState } from 'react';

interface SpanOfControlVisualProps {
  lang?: 'ar' | 'en';
}

const MIN_TECHS = 4;
const MAX_TECHS = 20;
const SUP_X = 380;
const SUP_Y = 66;

export default function SpanOfControlVisual({
  lang = 'ar',
}: SpanOfControlVisualProps) {
  const [techCount, setTechCount] = useState(7);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const paperGradId = `${uid}-paper`;

  const isHealthy = techCount <= 8;
  const isWarning = techCount > 8 && techCount <= 12;
  const isOverload = techCount > 12;

  const lineColor = isHealthy ? '#059669' : isWarning ? '#D97706' : '#BE123C';
  const nodeFill = isHealthy ? '#ECFDF5' : isWarning ? '#FFFBEB' : '#FFF1F2';
  const statusBadgeAr = isHealthy
    ? 'نطاق صحي ومثالي (World-Class)'
    : isWarning
      ? 'منطقة ضغط متوسط (تبدأ الثغرات)'
      : 'إرهاق إشرافي (سقوط السلامة والجودة)';
  const statusBadgeEn = isHealthy
    ? 'Healthy World-Class Span'
    : isWarning
      ? 'Stretched Span (Gaps Start)'
      : 'Overloaded Span (Missed Checks)';

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  // Deterministic semicircle fan coordinates for each technician so lines stay crisp and readable.
  const techs = Array.from({ length: techCount }, (_, i) => {
    const t = techCount === 1 ? 0.5 : i / (techCount - 1);
    const angle = Math.PI * 0.14 + t * Math.PI * 0.72; // gentle wide fan
    const rx = isOverload ? 290 + (i % 2 === 0 ? 18 : -16) : 275;
    const ry = isOverload ? 156 + (i % 3 === 0 ? 16 : -14) : 148;
    const x = SUP_X + Math.cos(Math.PI - angle) * rx;
    const y = SUP_Y + 24 + Math.sin(angle) * ry;
    const isSnapped =
      isOverload &&
      (i === 0 ||
        i === 4 ||
        i === techCount - 1 ||
        (techCount >= 18 && i === 9));
    return { id: i + 1, x, y, isSnapped };
  });

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'نطاق الإشراف الميداني: كم فنياً يستطيع المشرف متابعته؟'
            : "Coach's Tether: How Many Techs Can One Supervisor Guide?"}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          1 : {techCount} (Target 6–8)
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 288"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `رسم تفاعلي لنطاق الإشراف يظهر مشرفاً واحداً متصلاً بـ ${techCount} فنياً`
              : `Interactive span of control tether diagram showing one supervisor connected to ${techCount} technicians`
          }
        >
          <defs>
            <linearGradient id={paperGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#EFEADE" />
            </linearGradient>
          </defs>

          <rect width="760" height="288" fill={`url(#${paperGradId})`} />

          {/* Faint range arc behind crew */}
          <path
            d={`M ${SUP_X - 285} ${SUP_Y + 95} Q ${SUP_X} ${SUP_Y + 250} ${SUP_X + 285} ${SUP_Y + 95}`}
            fill="none"
            stroke="#D4CEC0"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Status badge top-left */}
          <rect
            x="24"
            y="20"
            width="210"
            height="28"
            rx="14"
            fill={nodeFill}
            stroke={lineColor}
            strokeWidth="1.5"
          />
          <text
            x="129"
            y="37.5"
            textAnchor="middle"
            fill={lineColor}
            fontSize="10"
            fontWeight="800"
            style={arabicTextStyle}
          >
            {isAr ? statusBadgeAr : statusBadgeEn}
          </text>

          {/* Numeric ratio badge top-right */}
          <rect
            x="612"
            y="20"
            width="124"
            height="28"
            rx="14"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.4"
          />
          <text
            x="674"
            y="38"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="11.5"
            fontWeight="900"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            1 : {techCount} TECHS
          </text>

          {/* Tethers connecting Supervisor to each Technician */}
          {techs.map((t, idx) => {
            const ctrlOffset = isOverload
              ? idx % 2 === 0
                ? 44
                : -44
              : isWarning
                ? idx % 2 === 0
                  ? 18
                  : -18
                : 0;
            const midX = (SUP_X + t.x) / 2 + ctrlOffset;
            const midY = (SUP_Y + t.y) / 2 - (isHealthy ? 12 : -18);

            return (
              <g key={t.id}>
                <path
                  d={`M ${SUP_X} ${SUP_Y + 24} Q ${midX} ${midY} ${t.x} ${t.y - 16}`}
                  fill="none"
                  stroke={t.isSnapped ? '#BE123C' : lineColor}
                  strokeWidth={isHealthy ? '2.4' : isWarning ? '2' : '1.8'}
                  strokeDasharray={t.isSnapped ? '5 6' : undefined}
                  opacity={t.isSnapped ? 0.55 : 0.85}
                />
                {t.isSnapped && (
                  <g
                    transform={`translate(${(SUP_X + t.x) / 2}, ${(SUP_Y + t.y) / 2})`}
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r="9"
                      fill="#FFF1F2"
                      stroke="#BE123C"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M -3.5 -3.5 L 3.5 3.5 M 3.5 -3.5 L -3.5 3.5"
                      stroke="#BE123C"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
            );
          })}

          {/* Central Supervisor Node (Coach with Whistle Motif) */}
          <g transform={`translate(${SUP_X}, ${SUP_Y})`}>
            <circle
              cx="0"
              cy="0"
              r="34"
              fill={nodeFill}
              stroke={lineColor}
              strokeWidth="2.8"
            />
            <circle cx="0" cy="-7" r="10" fill="#1E293B" />
            <path d="M -16 15 C -16 4, 16 4, 16 15 Z" fill={lineColor} />
            {/* Minimal hard-hat brim */}
            <path
              d="M -11 -10 A 11 11 0 0 1 11 -10 Z"
              fill="#F59E0B"
              stroke="#92400E"
              strokeWidth="1.2"
            />
            <rect
              x="-52"
              y="-52"
              width="104"
              height="18"
              rx="9"
              fill="#0F172A"
            />
            <text
              x="0"
              y="-40"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="800"
              style={arabicTextStyle}
            >
              {isAr ? 'المشرف الميداني' : 'SUPERVISOR'}
            </text>
          </g>

          {/* Technician nodes */}
          {techs.map((t) => (
            <g key={t.id} transform={`translate(${t.x}, ${t.y})`}>
              <circle
                cx="0"
                cy="0"
                r={techCount > 14 ? 14 : 17}
                fill={t.isSnapped ? '#FEE2E2' : '#FFFFFF'}
                stroke={t.isSnapped ? '#BE123C' : lineColor}
                strokeWidth="2.1"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill={t.isSnapped ? '#9F1239' : '#0F172A'}
                fontSize={techCount > 14 ? '9.5' : '10.5'}
                fontWeight="900"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                T{t.id}
              </text>
            </g>
          ))}

          {/* Missed inspection alert ribbon when overloaded */}
          {isOverload && (
            <g transform="translate(216, 248)">
              <rect
                x="0"
                y="0"
                width="328"
                height="26"
                rx="13"
                fill="#FFF1F2"
                stroke="#BE123C"
                strokeWidth="1.5"
              />
              <text
                x="164"
                y="16.5"
                textAnchor="middle"
                fill="#9F1239"
                fontSize="10"
                fontWeight="800"
                style={arabicTextStyle}
              >
                {isAr
                  ? 'انقطاع خطوط المتابعة: فحوصات سلامة مفقودة وإرهاق ميداني'
                  : 'Snapped tethers: missed safety checks & supervisor burnout'}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="flex min-w-[210px] flex-1 items-center gap-3 text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="whitespace-nowrap">
              {isAr ? 'عدد الفنيين لكل مشرف:' : 'Techs per Supervisor:'}
            </span>
            <input
              type="range"
              min={MIN_TECHS}
              max={MAX_TECHS}
              step={1}
              value={techCount}
              onChange={(e) => setTechCount(Number(e.target.value))}
              aria-label={
                isAr
                  ? 'عدد الفنيين لكل مشرف'
                  : 'Number of technicians per supervisor'
              }
              className="h-2 flex-1 cursor-pointer accent-emerald-700 dark:accent-emerald-500"
            />
            <span
              dir="ltr"
              className="min-w-[44px] text-right font-mono text-sm font-black text-slate-900 dark:text-white"
            >
              {techCount}
            </span>
          </label>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTechCount(7)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                techCount === 7
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'المعيار الصحي (7)' : 'World-Class (7)'}
            </button>
            <button
              type="button"
              onClick={() => setTechCount(18)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                techCount === 18
                  ? 'bg-rose-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-rose-50 hover:text-rose-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'إشراف متضخم (18)' : 'Overload (18)'}
            </button>
          </div>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isHealthy
            ? isAr
              ? 'ضمن المعدل الصحي (6–8 فنيين): المشرف حاضر فعلياً في الميدان لمراجعة العزل والجودة وإزالة العوائق.'
              : 'Inside the healthy 6–8 ratio: the supervisor coaches field safety, quality, and blockers directly.'
            : isWarning
              ? isAr
                ? 'فوق 8 وحتى 10 هو السقف العملي؛ بعده يتحول المشرف من قائد ميداني إلى موقّع أوامر شغل.'
                : 'Above 8 approaches the practical ceiling of 10; supervision gradually shifts from coaching to paperwork.'
              : isAr
                ? 'عند 13 فني فأكثر تتقاطع الخطوط وتنقطع المتابعة، فيهبط زمن المفتاح وترتفع حوادث السلامة.'
                : 'At 13+ technicians tethers tangle and snap — field oversight collapses into reactive firefighting.'}
        </figcaption>
      </div>
    </figure>
  );
}
