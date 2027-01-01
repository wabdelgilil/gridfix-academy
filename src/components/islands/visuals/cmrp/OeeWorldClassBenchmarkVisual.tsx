import { useMemo, useState } from 'react';

interface OeeWorldClassBenchmarkVisualProps {
  lang?: 'ar' | 'en';
}

type CellStatus = 'unscheduled' | 'productive' | 'loss-slow' | 'loss-down';

interface HoveredCell {
  day: number;
  hour: number;
  status: CellStatus;
}

const DAYS_COUNT = 7;
const HOURS_COUNT = 24;
const TOTAL_WEEK_HOURS = DAYS_COUNT * HOURS_COUNT; // 168 calendar hours

const DAY_LABELS_AR = [
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
  'الأحد',
];
const DAY_LABELS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const PRESETS = [
  {
    id: '1shift',
    scheduledHrs: 40,
    oeePct: 85,
    labelAr: 'وردية واحدة × 5 أيام',
    labelEn: '1 Shift × 5d',
  },
  {
    id: '2shifts',
    scheduledHrs: 80,
    oeePct: 80,
    labelAr: 'ورديتان × 5 أيام',
    labelEn: '2 Shifts × 5d',
  },
  {
    id: 'world247',
    scheduledHrs: 160,
    oeePct: 85,
    labelAr: 'مستمر 24/7 عالمي',
    labelEn: '24/7 World-Class',
  },
] as const;

/** Deterministic shift-hour ordering centered around daytime production. */
function buildShiftHourOrder(hoursPerDay: number): number[] {
  let startHour = 8;
  if (hoursPerDay >= 24) {
    startHour = 0;
  } else if (hoursPerDay >= 16) {
    startHour = 6;
  } else if (hoursPerDay > 8) {
    startHour = Math.max(0, 8 - Math.floor((hoursPerDay - 8) / 2));
  } else if (hoursPerDay < 8) {
    startHour = 8;
  }

  const ordered: number[] = [];
  for (let offset = 0; offset < hoursPerDay; offset += 1) {
    ordered.push((startHour + offset) % HOURS_COUNT);
  }
  return ordered;
}

/** Deterministic integer hash so SSR and client hydration render identical loss patterns. */
function cellLossPriority(day: number, hour: number): number {
  const seed = (day * 31 + hour * 17 + day * hour * 7 + 13) % 168;
  return seed;
}

function buildWeekMatrix(scheduledHrs: number, oeePct: number): CellStatus[][] {
  const grid: CellStatus[][] = Array.from({ length: DAYS_COUNT }, () =>
    Array.from({ length: HOURS_COUNT }, () => 'unscheduled' as CellStatus)
  );

  const scheduledCoords: Array<{ day: number; hour: number }> = [];

  if (scheduledHrs <= 120) {
    const baseHours = Math.floor(scheduledHrs / 5);
    const remainder = scheduledHrs % 5;
    for (let day = 0; day < 5; day += 1) {
      const target = baseHours + (day < remainder ? 1 : 0);
      const hours = buildShiftHourOrder(target);
      for (const hour of hours) {
        scheduledCoords.push({ day, hour });
      }
    }
  } else {
    for (let day = 0; day < 5; day += 1) {
      for (let hour = 0; hour < HOURS_COUNT; hour += 1) {
        scheduledCoords.push({ day, hour });
      }
    }
    let remaining = scheduledHrs - 120;
    for (let day = 5; day < DAYS_COUNT && remaining > 0; day += 1) {
      for (let hour = 0; hour < HOURS_COUNT && remaining > 0; hour += 1) {
        scheduledCoords.push({ day, hour });
        remaining -= 1;
      }
    }
  }

  for (const { day, hour } of scheduledCoords) {
    grid[day][hour] = 'productive';
  }

  const productiveCount = Math.round((scheduledCoords.length * oeePct) / 100);
  const lossCount = Math.max(0, scheduledCoords.length - productiveCount);

  if (lossCount > 0) {
    const ranked = [...scheduledCoords].sort(
      (a, b) =>
        cellLossPriority(a.day, a.hour) - cellLossPriority(b.day, b.hour)
    );
    const breakdownCount = Math.round(lossCount * 0.45);
    for (let i = 0; i < lossCount; i += 1) {
      const coord = ranked[i];
      grid[coord.day][coord.hour] =
        i < breakdownCount ? 'loss-down' : 'loss-slow';
    }
  }

  return grid;
}

function formatHour(hour: number): string {
  return `${String(hour).padStart(2, '0')}:00`;
}

export default function OeeWorldClassBenchmarkVisual({
  lang = 'ar',
}: OeeWorldClassBenchmarkVisualProps) {
  const [scheduledHrs, setScheduledHrs] = useState(40);
  const [oeePct, setOeePct] = useState(85);
  const [hovered, setHovered] = useState<HoveredCell | null>(null);
  const isAr = lang === 'ar';

  const utilPct = (scheduledHrs / TOTAL_WEEK_HOURS) * 100;
  const teepPct = (scheduledHrs / TOTAL_WEEK_HOURS) * oeePct;
  const productiveCells = Math.round((scheduledHrs * oeePct) / 100);
  const lossCells = scheduledHrs - productiveCells;
  const unscheduledCells = TOTAL_WEEK_HOURS - scheduledHrs;
  const fullyProdHrs = (scheduledHrs * oeePct) / 100;

  const matrix = useMemo(
    () => buildWeekMatrix(scheduledHrs, oeePct),
    [scheduledHrs, oeePct]
  );

  const scheduledBounds = useMemo(() => {
    let minDay = DAYS_COUNT;
    let maxDay = -1;
    let minHour = HOURS_COUNT;
    let maxHour = -1;
    for (let d = 0; d < DAYS_COUNT; d += 1) {
      for (let h = 0; h < HOURS_COUNT; h += 1) {
        if (matrix[d][h] !== 'unscheduled') {
          if (d < minDay) minDay = d;
          if (d > maxDay) maxDay = d;
          if (h < minHour) minHour = h;
          if (h > maxHour) maxHour = h;
        }
      }
    }
    if (maxDay === -1) {
      return { minDay: 0, maxDay: 0, minHour: 8, maxHour: 15 };
    }
    return { minDay, maxDay, minHour, maxHour };
  }, [matrix]);

  const dayLabels = isAr ? DAY_LABELS_AR : DAY_LABELS_EN;

  const activePresetId = PRESETS.find(
    (p) => p.scheduledHrs === scheduledHrs && p.oeePct === oeePct
  )?.id;

  const statusLabel = (status: CellStatus): string => {
    if (status === 'productive') {
      return isAr ? 'إنتاج سليم (عائد فعلي)' : 'Fully Productive (Revenue)';
    }
    if (status === 'loss-slow') {
      return isAr
        ? 'خسارة أداء/توقف طفيف (OEE)'
        : 'Slowdown / Minor Stop (OEE Loss)';
    }
    if (status === 'loss-down') {
      return isAr ? 'عطل/مرفوضات (OEE)' : 'Breakdown / Scrap (OEE Loss)';
    }
    return isAr
      ? 'غير مجدول (خارج OEE، داخل TEEP)'
      : 'Unscheduled (Outside OEE, Inside TEEP)';
  };

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80">
        <span className="text-xs font-bold text-slate-800 dark:text-sky-200">
          {isAr
            ? 'خريطة أسبوع المصنع (7 أيام × 24 ساعة = 168 ساعة): OEE مقابل TEEP'
            : '168-Hour Factory Calendar Heatmap (7 Days × 24 Hours): OEE vs. TEEP'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            const isWorldClass = preset.id === 'world247';
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setScheduledHrs(preset.scheduledHrs);
                  setOeePct(preset.oeePct);
                }}
                aria-pressed={isActive}
                className={`cursor-pointer rounded border px-2.5 py-1 text-[11px] font-bold transition-colors motion-reduce:transition-none ${
                  isActive
                    ? isWorldClass
                      ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600'
                      : 'border-slate-800 bg-slate-800 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                    : isWorldClass
                      ? 'border-emerald-600/60 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-500/60 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:bg-emerald-900/60'
                      : 'border-slate-400/70 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {isAr ? preset.labelAr : preset.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Drafting Canvas */}
      <div className="bg-[#F7F5F0] p-4 dark:bg-slate-950/60 sm:p-5">
        {/* Calendar Heatmap Card */}
        <div className="rounded-lg border border-slate-300 bg-white p-3.5 shadow-inner dark:border-slate-700 dark:bg-slate-900 sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
              {isAr
                ? 'تقويم التشغيل الأسبوعي الكامل (كل خلية = ساعة واحدة من أصل 168 ساعة)'
                : 'Full Weekly Operating Calendar (1 cell = 1 hour of 168 total)'}
            </div>
            <div
              dir="ltr"
              className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {productiveCells} + {lossCells} + {unscheduledCells} = 168 hr
            </div>
          </div>

          {/* 7 × 24 Matrix framed by TWO crystal-clear denominator brackets */}
          <div className="overflow-x-auto pb-1">
            <div dir="ltr" className="min-w-[580px] pt-3">
              {/* OUTER SLATE BRACKET: TEEP = ALL 7×24 (168 h) */}
              <div className="relative rounded-lg border-2 border-slate-500/80 bg-slate-100/50 px-3 pt-5 pb-3 dark:border-slate-400/70 dark:bg-slate-800/30">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-600 bg-slate-700 px-3 py-0.5 text-[11px] font-extrabold text-white shadow-sm dark:border-slate-400 dark:bg-slate-200 dark:text-slate-900">
                  <span dir={isAr ? 'rtl' : 'ltr'}>
                    {isAr
                      ? 'TEEP = إجمالي ساعات الأسبوع (168 ساعة)'
                      : 'TEEP = Total Week Hours (168 hr)'}
                  </span>
                </div>

                {/* Hour Axis */}
                <div className="mb-1.5 grid grid-cols-[58px_1fr] items-end gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {isAr ? 'اليوم / الساعة' : 'Day / Hr'}
                  </span>
                  <div className="grid grid-cols-24 gap-[2px]">
                    {Array.from({ length: HOURS_COUNT }, (_, hour) => (
                      <span
                        key={hour}
                        className={`text-center font-mono text-[9px] leading-none ${
                          hour % 3 === 0 || hour === 23
                            ? 'font-bold text-slate-600 dark:text-slate-300'
                            : 'text-transparent select-none'
                        }`}
                      >
                        {String(hour).padStart(2, '0')}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Day Rows + INNER GLOWING OEE HIGHLIGHT BRACKET */}
                <div className="relative space-y-[3px]">
                  {/* Dynamic Inner Glowing Emerald/Sky Bracket wrapping scheduled shifts ONLY */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-[66px] right-0 z-10"
                  >
                    <div
                      className="absolute rounded-[5px] border-2 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.45)] transition-all duration-300 motion-reduce:transition-none dark:border-sky-400 dark:shadow-[0_0_14px_rgba(56,189,248,0.5)]"
                      style={{
                        top: `calc(${(scheduledBounds.minDay / DAYS_COUNT) * 100}% - 2px)`,
                        height: `calc(${((scheduledBounds.maxDay - scheduledBounds.minDay + 1) / DAYS_COUNT) * 100}% + 4px)`,
                        left: `calc(${(scheduledBounds.minHour / HOURS_COUNT) * 100}% - 2px)`,
                        width: `calc(${((scheduledBounds.maxHour - scheduledBounds.minHour + 1) / HOURS_COUNT) * 100}% + 4px)`,
                      }}
                    >
                      <span
                        dir={isAr ? 'rtl' : 'ltr'}
                        className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-600 bg-emerald-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950"
                      >
                        {isAr
                          ? `OEE = الساعات المجدولة فقط (${scheduledHrs} ساعة)`
                          : `OEE = Scheduled Hours Only (${scheduledHrs} hr)`}
                      </span>
                    </div>
                  </div>

                  {matrix.map((row, dayIdx) => {
                    const isWeekend = dayIdx >= 5;
                    return (
                      <div
                        key={dayIdx}
                        className="grid grid-cols-[58px_1fr] items-center gap-2"
                      >
                        <span
                          className={`truncate text-[11px] font-bold ${
                            isWeekend
                              ? 'text-slate-500 dark:text-slate-400'
                              : 'text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {dayLabels[dayIdx]}
                        </span>
                        <div className="grid grid-cols-24 gap-[2px]">
                          {row.map((status, hourIdx) => {
                            const isHovered =
                              hovered?.day === dayIdx &&
                              hovered?.hour === hourIdx;
                            let cellClasses = '';
                            let inlineStyle: React.CSSProperties | undefined;

                            if (status === 'productive') {
                              cellClasses =
                                'border-emerald-700/60 bg-emerald-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] dark:border-emerald-400/60 dark:bg-emerald-500/90';
                            } else if (status === 'loss-slow') {
                              cellClasses =
                                'border-amber-600/70 bg-amber-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] dark:border-amber-400/70 dark:bg-amber-500/90';
                            } else if (status === 'loss-down') {
                              cellClasses =
                                'border-rose-700/70 bg-rose-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] dark:border-rose-400/70 dark:bg-rose-500/90';
                            } else {
                              cellClasses =
                                'border-slate-300/90 bg-slate-200/80 dark:border-slate-700 dark:bg-slate-800/80';
                              inlineStyle = {
                                backgroundImage:
                                  'repeating-linear-gradient(-45deg, rgba(100,116,139,0.24) 0px, rgba(100,116,139,0.24) 2px, transparent 2px, transparent 6px)',
                              };
                            }

                            return (
                              <button
                                key={hourIdx}
                                type="button"
                                aria-label={`${dayLabels[dayIdx]} ${formatHour(hourIdx)} - ${statusLabel(status)}`}
                                onMouseEnter={() =>
                                  setHovered({
                                    day: dayIdx,
                                    hour: hourIdx,
                                    status,
                                  })
                                }
                                onMouseLeave={() => setHovered(null)}
                                onFocus={() =>
                                  setHovered({
                                    day: dayIdx,
                                    hour: hourIdx,
                                    status,
                                  })
                                }
                                onBlur={() => setHovered(null)}
                                style={inlineStyle}
                                className={`h-5 w-full rounded-[3px] border transition-colors duration-150 motion-reduce:transition-none sm:h-[22px] ${cellClasses} ${
                                  isHovered
                                    ? 'z-20 ring-2 ring-slate-900 dark:ring-white'
                                    : ''
                                }`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Extra bottom clearance for the floating OEE pill when scheduled rows hit bottom */}
                <div className="h-5" />
              </div>
            </div>
          </div>

          {/* Legend & Live Inspection Strip */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 text-[11px] dark:border-slate-700">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-semibold">
              <span className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                <span className="inline-block h-3 w-3 rounded-[2px] border border-emerald-700/60 bg-emerald-500" />
                {isAr
                  ? `منتج سليم (${productiveCells} س)`
                  : `Productive (${productiveCells} hr)`}
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-800 dark:text-amber-300">
                <span className="inline-block h-3 w-3 rounded-[2px] border border-amber-600/70 bg-amber-400" />
                {isAr ? 'تباطؤ/توقف طفيف' : 'Slowdown / Minor Stop'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-rose-800 dark:text-rose-300">
                <span className="inline-block h-3 w-3 rounded-[2px] border border-rose-700/70 bg-rose-500" />
                {isAr ? 'عطل/مرفوضات' : 'Breakdown / Scrap'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span
                  className="inline-block h-3 w-3 rounded-[2px] border border-slate-400/70 bg-slate-200 dark:border-slate-600 dark:bg-slate-800"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, rgba(100,116,139,0.35) 0px, rgba(100,116,139,0.35) 1.5px, transparent 1.5px, transparent 4px)',
                  }}
                />
                {isAr
                  ? `غير مجدول (${unscheduledCells} س)`
                  : `Unscheduled (${unscheduledCells} hr)`}
              </span>
            </div>

            <div className="min-h-[18px] text-[11px] font-bold text-slate-700 dark:text-slate-200">
              {hovered ? (
                <span>
                  {dayLabels[hovered.day]}{' '}
                  <span dir="ltr" className="font-mono">
                    {formatHour(hovered.hour)}–
                    {formatHour((hovered.hour + 1) % 24)}
                  </span>{' '}
                  • {statusLabel(hovered.status)}
                </span>
              ) : isAr ? (
                <span>
                  نسبة المصنع المطفأ أسبوعيًا:{' '}
                  <span
                    dir="ltr"
                    className="font-mono text-rose-700 dark:text-rose-400"
                  >
                    {((unscheduledCells / TOTAL_WEEK_HOURS) * 100).toFixed(0)}%
                  </span>
                </span>
              ) : (
                <span>
                  Plant dark / unscheduled:{' '}
                  <span
                    dir="ltr"
                    className="font-mono text-rose-700 dark:text-rose-400"
                  >
                    {((unscheduledCells / TOTAL_WEEK_HOURS) * 100).toFixed(0)}%
                  </span>{' '}
                  of week
                </span>
              )}
            </div>
          </div>
        </div>

        {/* #0f172a High-Contrast KPI Strip */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'الاستغلال الزمني (Util)' : 'Asset Utilization'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-xl font-extrabold text-sky-400"
            >
              {utilPct.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'كفاءة المعدات (OEE)' : 'OEE (Scheduled)'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-xl font-extrabold ${
                oeePct >= 85 ? 'text-emerald-300' : 'text-amber-300'
              }`}
            >
              {oeePct}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'TEEP = الاستغلال × OEE' : 'TEEP = Util × OEE'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-xl font-extrabold text-amber-300"
            >
              {teepPct.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'ساعات إنتاج فعلية/أسبوع' : 'Productive hrs/wk'}
            </div>
            <div
              dir="ltr"
              className="mt-0.5 font-mono text-xl font-extrabold text-slate-200"
            >
              {fullyProdHrs.toFixed(1)} hr
            </div>
          </div>
        </div>

        {/* Sliders */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex justify-between gap-2 text-xs font-bold">
              <span>
                {isAr
                  ? 'الساعات المجدولة من الأسبوع (Loading Time)'
                  : 'Scheduled Hours (of 168 hr/wk)'}
              </span>
              <span
                dir="ltr"
                className="shrink-0 font-mono text-sky-700 dark:text-sky-400"
              >
                {scheduledHrs} hr ({utilPct.toFixed(1)}%)
              </span>
            </div>
            <input
              type="range"
              min={24}
              max={168}
              step={1}
              value={scheduledHrs}
              onChange={(e) => setScheduledHrs(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-sky-600"
            />
          </label>
          <label className="rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex justify-between gap-2 text-xs font-bold">
              <span>
                {isAr
                  ? 'كفاءة OEE أثناء الوقت المجدول'
                  : 'OEE During Scheduled Time'}
              </span>
              <span
                dir="ltr"
                className={`shrink-0 font-mono ${
                  oeePct >= 85
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {oeePct}%
              </span>
            </div>
            <input
              type="range"
              min={30}
              max={100}
              step={1}
              value={oeePct}
              onChange={(e) => setOeePct(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-emerald-600"
            />
          </label>
        </div>
      </div>
    </figure>
  );
}
