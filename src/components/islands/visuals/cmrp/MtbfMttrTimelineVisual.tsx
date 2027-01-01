import { useState } from 'react';

interface MtbfMttrTimelineVisualProps {
  lang?: 'ar' | 'en';
}

const TOTAL_HOURS = 720;
const AXIS_X0 = 56;
const AXIS_W = 708;

export default function MtbfMttrTimelineVisual({
  lang = 'ar',
}: MtbfMttrTimelineVisualProps) {
  const isAr = lang === 'ar';
  const [failures, setFailures] = useState(4);
  const [avgRepair, setAvgRepair] = useState(5);

  const totalDowntime = Math.min(failures * avgRepair, TOTAL_HOURS - 24);
  const totalUptime = TOTAL_HOURS - totalDowntime;
  const mtbf = totalUptime / failures;
  const mttr = totalDowntime / failures;
  const availability = (mtbf / (mtbf + mttr)) * 100;
  const isWorldClass = availability >= 98;

  // Build alternating RUN / REPAIR segments spanning exactly 720 hrs
  const segments: Array<{
    type: 'run' | 'repair';
    startHr: number;
    durHr: number;
  }> = [];
  let cursor = 0;
  for (let i = 0; i < failures; i++) {
    segments.push({ type: 'run', startHr: cursor, durHr: mtbf });
    cursor += mtbf;
    segments.push({ type: 'repair', startHr: cursor, durHr: mttr });
    cursor += mttr;
  }

  const toX = (hr: number) => AXIS_X0 + (hr / TOTAL_HOURS) * AXIS_W;
  const firstRun = segments[0];
  const firstRepair = segments[1];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'شريط نبض التشغيل والإصلاح الحي (0 → 720 ساعة شهرياً)'
            : 'Live Alternating Uptime / Repair Timeline (0 → 720 hrs)'}
        </span>
        <span
          dir="ltr"
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
            isWorldClass
              ? 'bg-emerald-700 text-white'
              : availability >= 95
                ? 'bg-amber-600 text-white'
                : 'bg-rose-700 text-white'
          }`}
        >
          Ai = {availability.toFixed(1)}%
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 230"
          className="mx-auto h-auto w-full max-w-[820px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'خط زمني متناوب يوضح فترات التشغيل بالأخضر وفترات الإصلاح بالأحمر لحساب MTBF و MTTR والإتاحة'
              : 'Alternating pulse timeline showing emerald RUN blocks and crimson REPAIR blocks across 720 hours'
          }
        >
          {/* Baseline */}
          <line
            x1={AXIS_X0}
            y1="138"
            x2={AXIS_X0 + AXIS_W}
            y2="138"
            stroke="#64748b"
            strokeWidth="2"
          />

          {/* Alternating RUN & REPAIR pulse blocks */}
          {segments.map((seg, idx) => {
            const x = toX(seg.startHr);
            const w = Math.max(
              seg.type === 'repair' ? 4 : 6,
              (seg.durHr / TOTAL_HOURS) * AXIS_W
            );
            if (seg.type === 'run') {
              return (
                <rect
                  key={`run-${idx}`}
                  x={x}
                  y="72"
                  width={w}
                  height="66"
                  rx="4"
                  fill="#10b981"
                  fillOpacity="0.88"
                  stroke="#047857"
                  strokeWidth="1.5"
                />
              );
            }
            return (
              <rect
                key={`rep-${idx}`}
                x={x}
                y="138"
                width={w}
                height="42"
                rx="3"
                fill="#e11d48"
                fillOpacity="0.9"
                stroke="#9f1239"
                strokeWidth="1.5"
              />
            );
          })}

          {/* Highlighted MTBF bracket over first RUN block */}
          {firstRun && (
            <g>
              <path
                d={`M ${toX(firstRun.startHr) + 2} 62 V 54 H ${toX(firstRun.startHr + firstRun.durHr) - 2} V 62`}
                fill="none"
                stroke="#047857"
                strokeWidth="2"
              />
              <text
                x={
                  (toX(firstRun.startHr) +
                    toX(firstRun.startHr + firstRun.durHr)) /
                  2
                }
                y="46"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill="#065f46"
              >
                {`MTBF = ${mtbf.toFixed(0)} hrs`}
              </text>
            </g>
          )}

          {/* Highlighted MTTR bracket under first REPAIR block */}
          {firstRepair && (
            <g>
              <path
                d={`M ${toX(firstRepair.startHr)} 188 V 196 H ${Math.max(toX(firstRepair.startHr) + 8, toX(firstRepair.startHr + firstRepair.durHr))} V 188`}
                fill="none"
                stroke="#9f1239"
                strokeWidth="2"
              />
              <text
                x={Math.min(
                  AXIS_X0 + AXIS_W - 44,
                  Math.max(
                    AXIS_X0 + 44,
                    (toX(firstRepair.startHr) +
                      toX(firstRepair.startHr + firstRepair.durHr)) /
                      2
                  )
                )}
                y="212"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill="#9f1239"
              >
                {`MTTR = ${mttr.toFixed(1)} hrs`}
              </text>
            </g>
          )}

          {/* Legend tags left margin */}
          <text
            x="48"
            y="110"
            textAnchor="end"
            fontSize="10"
            fontWeight="800"
            fill="#047857"
          >
            RUN
          </text>
          <text
            x="48"
            y="163"
            textAnchor="end"
            fontSize="10"
            fontWeight="800"
            fill="#be123c"
          >
            FIX
          </text>

          {/* Hour tick marks */}
          {[0, 180, 360, 540, 720].map((hr) => (
            <g key={hr}>
              <line
                x1={toX(hr)}
                y1="133"
                x2={toX(hr)}
                y2="143"
                stroke="#334155"
                strokeWidth="1.5"
              />
              <text
                x={toX(hr)}
                y="28"
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill="#64748b"
              >
                {`${hr}h`}
              </text>
            </g>
          ))}
        </svg>

        {/* Clean inline sliders (zero heavy card grid) */}
        <div className="mt-3 grid gap-4 border-t border-slate-200 pt-3 sm:grid-cols-2 dark:border-slate-800">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
            <span className="mb-1 flex items-center justify-between">
              <span>
                {isAr ? 'عدد الأعطال خلال الشهر' : 'Failures Count (per month)'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-rose-700 dark:text-rose-400"
              >
                {failures} {isAr ? 'أعطال' : 'failures'}
              </span>
            </span>
            <input
              type="range"
              min={1}
              max={12}
              value={failures}
              onChange={(e) => setFailures(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
          </label>

          <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
            <span className="mb-1 flex items-center justify-between">
              <span>
                {isAr ? 'متوسط زمن الإصلاح (MTTR)' : 'Avg Repair Time (MTTR)'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-sky-700 dark:text-sky-400"
              >
                {avgRepair} hrs
              </span>
            </span>
            <input
              type="range"
              min={1}
              max={24}
              value={avgRepair}
              onChange={(e) => setAvgRepair(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </label>
        </div>

        {/* Single clean inline equation readout strip */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-300/80 bg-[#EFECE4] px-4 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <span dir="ltr" className="font-mono">
            {`Uptime ${totalUptime.toFixed(0)} hrs  •  Downtime ${totalDowntime.toFixed(0)} hrs`}
          </span>
          <span
            dir="ltr"
            className="font-mono font-bold text-emerald-800 dark:text-emerald-400"
          >
            {`Ai = ${mtbf.toFixed(0)} ÷ (${mtbf.toFixed(0)} + ${mttr.toFixed(1)}) = ${availability.toFixed(2)}%`}
          </span>
        </div>
      </div>
    </figure>
  );
}
