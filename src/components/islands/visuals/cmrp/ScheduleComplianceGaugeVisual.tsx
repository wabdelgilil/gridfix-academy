import { useId, useState } from 'react';

interface ScheduleComplianceGaugeVisualProps {
  lang?: 'ar' | 'en';
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 180) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function arcPath(
  cx: number,
  cy: number,
  r: number,
  startPct: number,
  endPct: number
) {
  const start = polarToCartesian(cx, cy, r, (startPct / 100) * 180);
  const end = polarToCartesian(cx, cy, r, (endPct / 100) * 180);
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 0 1 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

export default function ScheduleComplianceGaugeVisual({
  lang = 'ar',
}: ScheduleComplianceGaugeVisualProps) {
  const [scheduledWos, setScheduledWos] = useState(25);
  const [completedWos, setCompletedWos] = useState(21);

  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;

  const safeCompleted = Math.min(completedWos, scheduledWos);
  const pct =
    scheduledWos > 0 ? Math.round((safeCompleted / scheduledWos) * 100) : 0;
  const cx = 380;
  const cy = 224;
  const r = 152;
  const needleAngle = -90 + (pct / 100) * 180;

  let zoneColor = '#be123c';
  let zoneLabelEn = 'REACTIVE CHAOS (<70%)';
  let zoneDescAr =
    'طوارئ متكررة تزيح الخطة الأسبوعية؛ راجع حراسة بوابة التخطيط (RTS) واجتماع الخميس قبل تحميل مزيد من الأعمال.';
  let zoneDescEn =
    'Chronic break-ins are displacing planned work; tighten the RTS planning gate and Thursday Operations handshake.';

  if (pct >= 95) {
    zoneColor = '#7c3aed';
    zoneLabelEn = 'SANDBAGGING TRAP (>95%)';
    zoneDescAr =
      'تحذير Doc Palmer: بلوغ 95%–100% غالباً يكشف حشواً مبالغاً فيه لتقديرات الوقت (Padding) أو جدولة أقل من صافي الطاقة!';
    zoneDescEn =
      'Doc Palmer warning: sustained 95%–100% compliance usually masks padded estimates (sandbagging) or under-scheduling net capacity!';
  } else if (pct >= 80 && pct <= 90) {
    zoneColor = '#047857';
    zoneLabelEn = 'DOC PALMER SWEET SPOT (80–90%)';
    zoneDescAr =
      'النطاق العالمي المستهدف: التزام عالٍ بالجدول مع تحميل 100% من صافي الطاقة دون تجميل الأرقام.';
    zoneDescEn =
      'World-class target band: strong execution discipline while still scheduling a full 100% of net craft capacity.';
  } else if (pct > 90) {
    zoneColor = '#0f766e';
    zoneLabelEn = 'HIGH — CHECK ESTIMATES (91–94%)';
    zoneDescAr =
      'أداء قوي، لكن راجع دقة الساعات المقدّرة للتأكد من أن الفريق لا يوسّع الأزمنة احترازياً.';
    zoneDescEn =
      'Strong execution; verify estimated hours remain realistic rather than inflated for safety.';
  } else if (pct >= 70) {
    zoneColor = '#d97706';
    zoneLabelEn = 'DEVELOPING (70–79%)';
    zoneDescAr =
      'انضباط ناشئ؛ استهدف خفض الطوارئ الدخيلة وتثبيت نوافذ التسليم مع العمليات للوصول إلى 80%–90%.';
    zoneDescEn =
      'Developing discipline; trim unplanned break-ins and lock Operations release windows to climb into 80%–90%.';
  }

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'اللوحة 5: عداد الالتزام بالجدول — المنطقة الذهبية وفخ التحفظ المبالغ'
            : 'Plate 5: Schedule Compliance Radial Gauge — Sweet Spot & Sandbagging Trap'}
        </span>
        <div className="flex items-center gap-1.5">
          {[
            { label: '62%', s: 26, c: 16, cls: 'bg-rose-700 text-white' },
            { label: '84%', s: 25, c: 21, cls: 'bg-emerald-700 text-white' },
            { label: '98%', s: 50, c: 49, cls: 'bg-violet-700 text-white' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setScheduledWos(preset.s);
                setCompletedWos(preset.c);
              }}
              dir="ltr"
              className={`rounded px-2.5 py-1 font-mono text-[11px] font-bold transition-colors motion-reduce:transition-none ${
                Math.abs(pct - Number(preset.label.replace('%', ''))) <= 1
                  ? preset.cls
                  : 'border border-slate-400/60 bg-[#F7F5F0] text-slate-700 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-2 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 278"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'عداد نصف دائري يوضح نسبة الالتزام بالجدول مع تلوين المنطقة الحمراء والصفراء والخضراء والبنفسجية لتحذير الحشو'
              : 'Radial semicircle gauge displaying schedule compliance percentage across reactive, developing, sweet-spot, and sandbagging zones'
          }
        >
          <defs>
            <pattern
              id={gridId}
              width="26"
              height="26"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 26 0 L 0 0 0 26"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="0.5"
                opacity="0.45"
              />
            </pattern>
          </defs>

          <rect width="760" height="278" fill={`url(#${gridId})`} />

          {/* Outer sculpted bezel */}
          <path
            d={arcPath(cx, cy, r + 24, 0, 100)}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="6"
          />

          {/* Color-coded compliance zones */}
          <path
            d={arcPath(cx, cy, r, 0, 70)}
            fill="none"
            stroke="#be123c"
            strokeWidth="26"
          />
          <path
            d={arcPath(cx, cy, r, 70, 80)}
            fill="none"
            stroke="#d97706"
            strokeWidth="26"
          />
          <path
            d={arcPath(cx, cy, r, 80, 90)}
            fill="none"
            stroke="#047857"
            strokeWidth="30"
          />
          <path
            d={arcPath(cx, cy, r, 90, 95)}
            fill="none"
            stroke="#0f766e"
            strokeWidth="26"
          />
          <path
            d={arcPath(cx, cy, r, 95, 100)}
            fill="none"
            stroke="#7c3aed"
            strokeWidth="30"
          />

          {/* Graduated ticks */}
          {[0, 20, 40, 60, 70, 80, 90, 95, 100].map((t) => {
            const inner = polarToCartesian(cx, cy, r - 22, (t / 100) * 180);
            const outer = polarToCartesian(cx, cy, r + 20, (t / 100) * 180);
            const labelPos = polarToCartesian(cx, cy, r - 38, (t / 100) * 180);
            return (
              <g key={t}>
                <line
                  x1={inner.x}
                  y1={inner.y}
                  x2={outer.x}
                  y2={outer.y}
                  stroke="#0f172a"
                  strokeWidth={t === 80 || t === 90 || t === 95 ? '2' : '1'}
                  opacity="0.7"
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y + 4}
                  textAnchor="middle"
                  fill="#334155"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {t}
                </text>
              </g>
            );
          })}

          {/* Zone callout labels outside arc */}
          <text
            x="176"
            y="112"
            textAnchor="end"
            fill="#be123c"
            fontSize="10"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            REACTIVE &lt;70%
          </text>
          <text
            x="534"
            y="62"
            textAnchor="start"
            fill="#047857"
            fontSize="10"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            SWEET SPOT 80–90%
          </text>
          <text
            x="570"
            y="206"
            textAnchor="start"
            fill="#6d28d9"
            fontSize="10"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            SANDBAGGING &gt;95%
          </text>

          {/* Tapered steel needle */}
          <g transform={`rotate(${needleAngle} ${cx} ${cy})`}>
            <polygon
              points={`${cx - 5},${cy} ${cx},${cy - r + 10} ${cx + 5},${cy}`}
              fill="#0f172a"
            />
          </g>
          <circle cx={cx} cy={cy} r="14" fill="#334155" />
          <circle cx={cx} cy={cy} r="7" fill="#f8fafc" />

          {/* Digital readout plate */}
          <rect x="294" y="236" width="172" height="32" rx="6" fill="#0f172a" />
          <text
            x="380"
            y="257"
            textAnchor="middle"
            fill={zoneColor === '#7c3aed' ? '#ddd6fe' : '#f8fafc'}
            fontSize="14"
            fontWeight="900"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {pct}% · {safeCompleted}/{scheduledWos} WOs
          </text>
        </svg>

        {/* Compact sliders bar */}
        <div className="mt-2 grid gap-4 border-t border-slate-300/80 px-2 pt-3 text-xs sm:grid-cols-2 dark:border-slate-700/80">
          <label className="space-y-1">
            <span className="flex justify-between font-semibold text-slate-700 dark:text-slate-300">
              <span>{isAr ? 'الأوامر المجدولة' : 'Scheduled WOs'}</span>
              <span dir="ltr" className="font-mono font-bold">
                {scheduledWos} WOs
              </span>
            </span>
            <input
              type="range"
              min={10}
              max={50}
              value={scheduledWos}
              onChange={(e) => {
                const next = Number(e.target.value);
                setScheduledWos(next);
                if (completedWos > next) setCompletedWos(next);
              }}
              className="w-full cursor-pointer accent-slate-700"
            />
          </label>
          <label className="space-y-1">
            <span className="flex justify-between font-semibold text-slate-700 dark:text-slate-300">
              <span>{isAr ? 'المنجز في موعده' : 'Completed On-Time'}</span>
              <span
                dir="ltr"
                className="font-mono font-bold"
                style={{ color: zoneColor }}
              >
                {safeCompleted} WOs ({pct}%)
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={scheduledWos}
              value={safeCompleted}
              onChange={(e) => setCompletedWos(Number(e.target.value))}
              className="w-full cursor-pointer accent-emerald-600"
            />
          </label>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
        <span
          dir="ltr"
          className="font-mono font-extrabold"
          style={{ color: zoneColor }}
        >
          {zoneLabelEn}
        </span>
        {' — '}
        {isAr ? zoneDescAr : zoneDescEn}
      </figcaption>
    </figure>
  );
}
