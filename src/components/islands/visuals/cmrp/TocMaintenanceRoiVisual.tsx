import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface TocMaintenanceRoiVisualProps {
  lang?: 'ar' | 'en';
}

const THROUGHPUT_PER_HOUR = 24000;
const BUDGET = 10000;

export default function TocMaintenanceRoiVisual({
  lang = 'ar',
}: TocMaintenanceRoiVisualProps) {
  const [target, setTarget] = useState<'non-bottleneck' | 'bottleneck'>(
    'bottleneck'
  );
  const [hoursSaved, setHoursSaved] = useState(4);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const isAr = lang === 'ar';
  const isBottleneck = target === 'bottleneck';
  const washerFailed = !isBottleneck;
  const fillerFailed = isBottleneck;

  const gainedDollars = isBottleneck ? hoursSaved * THROUGHPUT_PER_HOUR : 0;
  const roiPct = isBottleneck
    ? Math.round(((gainedDollars - BUDGET) / BUDGET) * 100)
    : -100;

  const gridId = `${uid}-grid`;
  const skidGradId = `${uid}-skid`;
  const pipeShellId = `${uid}-pipe-shell`;
  const flowGreenId = `${uid}-flow-green`;
  const tankGlassId = `${uid}-tank-glass`;
  const clampGradId = `${uid}-clamp`;

  const bufferFillHeight = washerFailed ? 32 : 50;
  const bufferFillY = 146 - bufferFillHeight;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Header bar with fixed ($10,000) and live failure toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 3.1.E — أين تنفق ميزانية الصيانة ($10,000)؟ تعطيل غير الاختناق مقابل نقطة الاختناق'
            : 'Figure 3.1.E — Maintenance Budget ROI ($10,000): Failing Non-Bottleneck vs. Bottleneck'}
        </span>

        <div
          role="tablist"
          aria-label={isAr ? 'اختيار المعدة المتوقفة' : 'Select failed asset'}
          className="inline-flex rounded-lg border border-slate-300 bg-[#F7F5F0] p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-900"
        >
          <button
            type="button"
            role="tab"
            aria-selected={washerFailed}
            onClick={() => setTarget('non-bottleneck')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors motion-reduce:transition-none ${
              washerFailed
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {isAr
              ? 'تعطيل الغسالة (غير اختناق)'
              : 'Fail Washer (Non-Bottleneck)'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={fillerFailed}
            onClick={() => setTarget('bottleneck')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors motion-reduce:transition-none ${
              fillerFailed
                ? 'bg-rose-700 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {isAr
              ? 'تعطيل التعبئة (نقطة الاختناق)'
              : 'Fail Filler (Bottleneck)'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* Single horizontal bottling line SVG */}
        <div className="overflow-hidden rounded-xl border border-slate-300 bg-[#F7F5F0] dark:border-slate-700 dark:bg-slate-900/90">
          <svg
            viewBox="0 0 760 220"
            className="block h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? washerFailed
                  ? 'خط تعبئة أفقي: توقف الغسالة والمخزن المؤقت يغذي خط الشحن بتدفق أخضر كامل وخسارة $0/hr'
                  : 'خط تعبئة أفقي: توقف ماكينة التعبئة يفرّغ أنبوب الشحن ويتوقف التدفق بخسارة -$24,000/hr'
                : washerFailed
                  ? 'Horizontal bottling line: Washer stopped while buffer feeds shipping pipe at 100% emerald flow, $0/hr loss'
                  : 'Horizontal bottling line: Bottleneck filler stopped, shipping pipe drains empty to STOPPED, -$24,000/hr loss'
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
                  stroke="#cbd5e1"
                  strokeWidth="0.5"
                  opacity="0.45"
                />
              </pattern>

              <linearGradient id={skidGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="35%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              <linearGradient id={pipeShellId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>

              <linearGradient id={flowGreenId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#059669" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>

              <linearGradient id={tankGlassId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.92" />
                <stop offset="30%" stopColor="#ffffff" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.92" />
              </linearGradient>

              <linearGradient id={clampGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>

            {/* Drafting grid */}
            <rect width="760" height="220" fill={`url(#${gridId})`} />

            {/* Steel skid deck (top surface strictly at y = 148) */}
            <rect
              x="22"
              y="148"
              width="716"
              height="14"
              rx="3"
              fill={`url(#${skidGradId})`}
              stroke="#1e293b"
              strokeWidth="1.5"
            />
            <line
              x1="26"
              y1="150.5"
              x2="734"
              y2="150.5"
              stroke="#e2e8f0"
              strokeWidth="1.2"
              opacity="0.5"
            />
            {/* Skid support legs */}
            {[56, 294, 449, 692].map((lx) => (
              <rect
                key={lx}
                x={lx}
                y="162"
                width="14"
                height="8"
                rx="1"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="1"
              />
            ))}

            {/* ── PIPE 1: Wide inlet into Washer (120 bpm) ── */}
            <rect
              x="16"
              y="108"
              width="48"
              height="28"
              rx="2"
              fill={`url(#${pipeShellId})`}
              stroke="#334155"
              strokeWidth="1.4"
            />
            <rect
              x="18"
              y="112"
              width="46"
              height="20"
              fill={washerFailed ? '#cbd5e1' : `url(#${flowGreenId})`}
            />
            {!washerFailed && (
              <line
                x1="20"
                y1="122"
                x2="62"
                y2="122"
                stroke="#d1fae5"
                strokeWidth="3"
                strokeDasharray="6 6"
                className="gf-flow-dash motion-reduce:animate-none"
              />
            )}

            {/* ── PIPE 2: Wide pipe Washer -> Buffer (120 bpm, spare cap) ── */}
            <rect
              x="164"
              y="108"
              width="94"
              height="28"
              fill={`url(#${pipeShellId})`}
              stroke="#334155"
              strokeWidth="1.4"
            />
            <rect
              x="164"
              y="112"
              width="94"
              height="20"
              fill={washerFailed ? '#f1f5f9' : `url(#${flowGreenId})`}
            />
            {washerFailed ? (
              <line
                x1="170"
                y1="122"
                x2="252"
                y2="122"
                stroke="#dc2626"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            ) : (
              <line
                x1="168"
                y1="122"
                x2="254"
                y2="122"
                stroke="#d1fae5"
                strokeWidth="3.2"
                strokeDasharray="8 6"
                className="gf-flow-dash motion-reduce:animate-none"
              />
            )}
            {/* Wide flange collar */}
            <rect
              x="252"
              y="104"
              width="7"
              height="36"
              rx="1"
              fill="#64748b"
              stroke="#1e293b"
              strokeWidth="1"
            />

            {/* ── BUFFER TANK (feeds Filler during short Washer stop) ── */}
            <rect
              x="258"
              y="84"
              width="74"
              height="64"
              rx="6"
              fill={`url(#${tankGlassId})`}
              stroke="#1e293b"
              strokeWidth="1.8"
            />
            {/* Liquid inside buffer */}
            <rect
              x="261"
              y={bufferFillY}
              width="68"
              height={bufferFillHeight}
              rx="4"
              fill="#10b981"
              opacity={washerFailed ? 0.82 : 0.92}
              style={{ transition: 'all 320ms ease' }}
              className="motion-reduce:transition-none"
            />
            {/* Liquid surface highlight */}
            <line
              x1="263"
              y1={bufferFillY + 1}
              x2="327"
              y2={bufferFillY + 1}
              stroke="#a7f3d0"
              strokeWidth="2"
              style={{ transition: 'all 320ms ease' }}
              className="motion-reduce:transition-none"
            />
            {/* Level graduation ticks */}
            {[98, 112, 126, 140].map((ty) => (
              <line
                key={ty}
                x1="261"
                y1={ty}
                x2="269"
                y2={ty}
                stroke="#0f172a"
                strokeWidth="1"
                opacity="0.45"
              />
            ))}
            {/* Buffer pill label */}
            <rect
              x="264"
              y="56"
              width="62"
              height="20"
              rx="10"
              fill="#0f172a"
            />
            <text
              x="295"
              y="69.5"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="9.5"
              fontWeight="700"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'مخزن مؤقت' : 'BUFFER'}
            </text>
            {/* Buffer fill readout */}
            <text
              x="295"
              y="138"
              textAnchor="middle"
              fill="#022c22"
              fontSize="10"
              fontWeight="800"
              fontFamily="monospace"
            >
              {washerFailed ? '64%' : '96%'}
            </text>

            {/* ── PIPE 3: Narrow choke pipe Buffer -> Filler (80 bpm) ── */}
            <rect
              x="332"
              y="114"
              width="68"
              height="18"
              fill={`url(#${pipeShellId})`}
              stroke="#334155"
              strokeWidth="1.4"
            />
            <rect
              x="332"
              y="117"
              width="68"
              height="12"
              fill={`url(#${flowGreenId})`}
            />
            {!fillerFailed && (
              <line
                x1="336"
                y1="123"
                x2="396"
                y2="123"
                stroke="#d1fae5"
                strokeWidth="2.4"
                strokeDasharray="6 5"
                className="gf-flow-dash motion-reduce:animate-none"
              />
            )}
            {/* Amber bottleneck choke clamp */}
            <rect
              x="354"
              y="107"
              width="18"
              height="32"
              rx="2"
              fill={`url(#${clampGradId})`}
              stroke="#78350f"
              strokeWidth="1.2"
            />
            <line
              x1="363"
              y1="110"
              x2="363"
              y2="136"
              stroke="#78350f"
              strokeWidth="1"
              opacity="0.6"
            />

            {/* ── PIPE 4: Downstream Shipping Pipe -> Customer Sales ── */}
            <rect
              x="502"
              y="114"
              width="140"
              height="18"
              fill={`url(#${pipeShellId})`}
              stroke={fillerFailed ? '#b91c1c' : '#047857'}
              strokeWidth="1.6"
            />
            <rect
              x="502"
              y="117"
              width="140"
              height="12"
              fill={fillerFailed ? '#fee2e2' : `url(#${flowGreenId})`}
              style={{ transition: 'fill 260ms ease' }}
              className="motion-reduce:transition-none"
            />
            {fillerFailed ? (
              <line
                x1="508"
                y1="123"
                x2="636"
                y2="123"
                stroke="#dc2626"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
            ) : (
              <line
                x1="506"
                y1="123"
                x2="638"
                y2="123"
                stroke="#d1fae5"
                strokeWidth="2.8"
                strokeDasharray="8 6"
                className="gf-flow-dash motion-reduce:animate-none"
              />
            )}

            {/* Shipping nozzle arrow */}
            <polygon
              points="642,107 664,123 642,139"
              fill={fillerFailed ? '#dc2626' : '#059669'}
              stroke={fillerFailed ? '#7f1d1d' : '#064e3b'}
              strokeWidth="1.4"
            />

            {/* Downstream live label above shipping pipe */}
            <rect
              x="520"
              y="84"
              width="104"
              height="20"
              rx="10"
              fill={fillerFailed ? '#991b1b' : '#065f46'}
            />
            <text
              x="572"
              y="97.5"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="9.5"
              fontWeight="800"
              fontFamily={fillerFailed ? 'monospace' : undefined}
              style={
                !fillerFailed && isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {fillerFailed ? 'STOPPED' : isAr ? 'تدفق 100%' : '100% FLOW'}
            </text>

            {/* Output sales loss/safe badge at right */}
            <rect
              x="668"
              y="98"
              width="78"
              height="44"
              rx="8"
              fill={fillerFailed ? '#991b1b' : '#065f46'}
              stroke={fillerFailed ? '#450a0a' : '#022c22'}
              strokeWidth="1.4"
            />
            <text
              x="707"
              y="114"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="8.5"
              fontWeight="700"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'أثر المبيعات' : 'SALES IMPACT'}
            </text>
            <text
              x="707"
              y="132"
              textAnchor="middle"
              fill={fillerFailed ? '#fef08a' : '#a7f3d0'}
              fontSize="11.5"
              fontWeight="900"
              fontFamily="monospace"
            >
              {fillerFailed ? '-$24k/hr' : '$0/hr'}
            </text>

            {/* ── MOTOR 1: Washer (reused RibbedMotorUnitSvg, feet flush at y=148) ── */}
            <svg x="54" y="72.4" width="114" height="90">
              <RibbedMotorUnitSvg
                failed={washerFailed}
                label={isAr ? 'محرك الغسالة' : 'Washer Motor'}
                className="h-full w-full"
              />
            </svg>
            {/* Washer header pill */}
            <rect
              x="44"
              y="22"
              width="134"
              height="36"
              rx="8"
              fill={washerFailed ? '#fef2f2' : '#ffffff'}
              stroke={washerFailed ? '#dc2626' : '#64748b'}
              strokeWidth="1.4"
            />
            <text
              x="111"
              y="37"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="10.5"
              fontWeight="800"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'الغسالة (واسعة)' : 'WASHER (WIDE)'}
            </text>
            <text
              x="111"
              y="51"
              textAnchor="middle"
              fill={washerFailed ? '#b91c1c' : '#0369a1'}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              120 bpm
            </text>

            {/* ── MOTOR 2: Bottleneck Filler (reused RibbedMotorUnitSvg, feet flush at y=148) ── */}
            <svg x="392" y="72.4" width="114" height="90">
              <RibbedMotorUnitSvg
                failed={fillerFailed}
                label={isAr ? 'محرك التعبئة' : 'Filler Motor'}
                className="h-full w-full"
              />
            </svg>
            {/* Filler header pill */}
            <rect
              x="380"
              y="22"
              width="138"
              height="36"
              rx="8"
              fill={fillerFailed ? '#fef2f2' : '#fffbeb'}
              stroke={fillerFailed ? '#dc2626' : '#d97706'}
              strokeWidth="1.6"
            />
            <text
              x="449"
              y="37"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="10.5"
              fontWeight="800"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? 'التعبئة (اختناق)' : 'FILLER (BOTTLENECK)'}
            </text>
            <text
              x="449"
              y="51"
              textAnchor="middle"
              fill={fillerFailed ? '#b91c1c' : '#b45309'}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              80 bpm
            </text>

            {/* Bottom status bar inside SVG */}
            <rect
              x="22"
              y="180"
              width="716"
              height="26"
              rx="6"
              fill={fillerFailed ? '#fef2f2' : '#ecfdf5'}
              stroke={fillerFailed ? '#fca5a5' : '#6ee7b7'}
              strokeWidth="1.2"
            />
            <text
              x="380"
              y="196.5"
              textAnchor="middle"
              fill={fillerFailed ? '#991b1b' : '#065f46'}
              fontSize="10.5"
              fontWeight="700"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {fillerFailed
                ? isAr
                  ? 'توقف التعبئة يفرّغ أنبوب الشحن فوراً: خسارة -$24,000/hr من مبيعات المصنع.'
                  : 'Filler trip drains the shipping pipe immediately: -$24,000/hr lost plant sales.'
                : isAr
                  ? 'توقف الغسالة لا يمسّ أنبوب الشحن: المخزن المؤقت يعوّض التدفق بخسارة $0/hr.'
                  : 'Washer trip leaves shipping pipe 100% flowing: buffer absorbs interruption at $0/hr loss.'}
            </text>
          </svg>
        </div>

        {/* Downtime hours prevented slider */}
        <label className="mt-4 block rounded-lg border border-slate-300 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span>
              {isAr
                ? 'ساعات التوقف التي منعتها الصيانة التنبؤية (CBM) شهرياً'
                : 'Monthly Unplanned Downtime Prevented by CBM'}
            </span>
            <span
              dir="ltr"
              className="font-mono text-amber-700 dark:text-amber-400"
            >
              {hoursSaved} hr
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={hoursSaved}
            onChange={(e) => setHoursSaved(Number(e.target.value))}
            className="mt-2 w-full cursor-pointer accent-amber-600"
            aria-label={isAr ? 'ساعات التوقف التي تم تفاديها' : 'Hours saved'}
          />
        </label>

        {/* Financial KPI strip */}
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الميزانية المستثمرة' : 'Allocated Budget'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-xl font-extrabold text-sky-400"
            >
              ${BUDGET.toLocaleString('en-US')}
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'مبيعات المصنع المحمية' : 'Protected Plant Sales'}
            </div>
            <div
              dir="ltr"
              className={`mt-1 font-mono text-xl font-extrabold ${
                isBottleneck ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              ${gainedDollars.toLocaleString('en-US')}
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'العائد المالي التقديري (ROI)' : 'Estimated Net ROI'}
            </div>
            <div
              dir="ltr"
              className={`mt-1 font-mono text-xl font-extrabold ${
                isBottleneck ? 'text-amber-400' : 'text-rose-400'
              }`}
            >
              {roiPct > 0
                ? `+${roiPct.toLocaleString('en-US')}%`
                : `${roiPct}%`}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr ? (
          <>
            حساب توضيحي مبني على خط <span dir="ltr">80 bpm</span> وهامش مساهمة{' '}
            <span dir="ltr">$5</span>/زجاجة (<span dir="ltr">$24,000/hr</span>)
            — يتطابق مع قاعدة SMRP المالية.
          </>
        ) : (
          'Illustrative calculation on an 80 bpm line at $5 contribution margin/bottle ($24,000/hr) — aligned with SMRP process reliability economics.'
        )}
      </figcaption>
    </figure>
  );
}
