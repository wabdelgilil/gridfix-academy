import { useId, useState } from 'react';

interface PmComplianceTenPctVisualProps {
  lang?: 'ar' | 'en';
}

type FrequencyKey = 'weekly' | 'monthly' | 'quarterly' | 'annual';

interface FrequencySpec {
  key: FrequencyKey;
  days: number;
  labelAr: string;
  labelEn: string;
  step: number;
  minOffsetPct: number;
  maxOffsetPct: number;
}

const FREQUENCIES: FrequencySpec[] = [
  {
    key: 'weekly',
    days: 7,
    labelAr: 'أسبوعي (7 أيام)',
    labelEn: 'Weekly (7d)',
    step: 0.1,
    minOffsetPct: -25,
    maxOffsetPct: 25,
  },
  {
    key: 'monthly',
    days: 30,
    labelAr: 'شهري (30 يوماً)',
    labelEn: 'Monthly (30d)',
    step: 0.5,
    minOffsetPct: -25,
    maxOffsetPct: 25,
  },
  {
    key: 'quarterly',
    days: 90,
    labelAr: 'ربع سنوي (90 يوماً)',
    labelEn: 'Quarterly (90d)',
    step: 1,
    minOffsetPct: -25,
    maxOffsetPct: 25,
  },
  {
    key: 'annual',
    days: 365,
    labelAr: 'سنوي (365 يوماً)',
    labelEn: 'Annual (365d)',
    step: 1,
    minOffsetPct: -25,
    maxOffsetPct: 25,
  },
];

function fmtDay(v: number): string {
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

const RUNWAY_LEFT = 80;
const RUNWAY_RIGHT = 680;
const RUNWAY_WIDTH = RUNWAY_RIGHT - RUNWAY_LEFT; // 600
const RUNWAY_Y = 166;
const MIN_PCT = -25;
const MAX_PCT = 25;

function pctToX(offsetPct: number): number {
  return (
    RUNWAY_LEFT + ((offsetPct - MIN_PCT) / (MAX_PCT - MIN_PCT)) * RUNWAY_WIDTH
  );
}

export default function PmComplianceTenPctVisual({
  lang = 'ar',
}: PmComplianceTenPctVisualProps) {
  const [freqKey, setFreqKey] = useState<FrequencyKey>('monthly');
  const [actualDayOffsetPct, setActualDayOffsetPct] = useState<number>(0);

  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const skyGradId = `${uid}-sky`;
  const runwayGradId = `${uid}-runway`;
  const safeGlowId = `${uid}-safe`;

  const freq = FREQUENCIES.find((f) => f.key === freqKey) ?? FREQUENCIES[1];
  const toleranceDays = +(freq.days * 0.1).toFixed(1);
  const lowDay = +(freq.days - toleranceDays).toFixed(1);
  const highDay = +(freq.days + toleranceDays).toFixed(1);

  const actualDay = +(freq.days * (1 + actualDayOffsetPct / 100)).toFixed(1);
  const minSliderDay = +(freq.days * 0.75).toFixed(1);
  const maxSliderDay = +(freq.days * 1.25).toFixed(1);

  const isCompliant = Math.abs(actualDayOffsetPct) <= 10.05;
  const isEarly = actualDayOffsetPct < -10.05;

  const markerX = pctToX(
    Math.max(MIN_PCT, Math.min(MAX_PCT, actualDayOffsetPct))
  );
  const safeLeftX = pctToX(-10);
  const safeRightX = pctToX(10);
  const centerX = pctToX(0);

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  const statusColor = isCompliant ? '#047857' : isEarly ? '#B45309' : '#BE123C';
  const statusFill = isCompliant ? '#ECFDF5' : isEarly ? '#FFFBEB' : '#FFF1F2';
  const statusBorder = isCompliant
    ? '#10B981'
    : isEarly
      ? '#F59E0B'
      : '#E11D48';

  const statusText = isCompliant
    ? isAr
      ? 'ملتزم (داخل ±10%)'
      : 'COMPLIANT'
    : isEarly
      ? isAr
        ? 'مبكر زيادة (خارج النطاق)'
        : 'TOO EARLY'
      : isAr
        ? 'متأخر / غير ملتزم'
        : 'LATE / OUT OF SPEC';

  const tickPcts = [-20, -10, 0, 10, 20];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex items-center justify-between border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'مدرج الهبوط الآمن: قاعدة 10% للالتزام بالصيانة الوقائية'
            : 'The ±10% Landing Runway: SMRP PM Compliance Rule'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          Window: Day {fmtDay(lowDay)} – {fmtDay(highDay)}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 280"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `مدرج الهبوط الآمن لقاعدة 10%: نافذة السماح من اليوم ${fmtDay(lowDay)} إلى اليوم ${fmtDay(highDay)}، ويوم التنفيذ الفعلي ${fmtDay(actualDay)}`
              : `Landing runway diagram for the 10% PM compliance rule: safe zone Day ${fmtDay(lowDay)} to Day ${fmtDay(highDay)}, actual completion Day ${fmtDay(actualDay)}`
          }
        >
          <defs>
            <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="70%" stopColor="#F4F0E5" />
              <stop offset="100%" stopColor="#EAE3D3" />
            </linearGradient>

            <linearGradient id={runwayGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>

            <linearGradient id={safeGlowId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Studio sky & floor */}
          <rect width="760" height="280" fill={`url(#${skyGradId})`} />
          <line
            x1="0"
            y1="212"
            x2="760"
            y2="212"
            stroke="#CFC7B4"
            strokeWidth="1.2"
          />

          {/* Status banner pinned cleanly at top center */}
          <rect
            x="255"
            y="18"
            width="250"
            height="34"
            rx="17"
            fill={statusFill}
            stroke={statusBorder}
            strokeWidth="1.8"
          />
          <text
            x="380"
            y="39"
            textAnchor="middle"
            fill={statusColor}
            fontSize="12.5"
            fontWeight="900"
            style={arabicTextStyle}
          >
            {statusText}
          </text>

          {/* Overhead safe landing beam glow */}
          <rect
            x={safeLeftX}
            y="68"
            width={safeRightX - safeLeftX}
            height={RUNWAY_Y - 68}
            fill={`url(#${safeGlowId})`}
          />
          <line
            x1={safeLeftX}
            y1="68"
            x2={safeLeftX}
            y2={RUNWAY_Y}
            stroke="#10B981"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <line
            x1={safeRightX}
            y1="68"
            x2={safeRightX}
            y2={RUNWAY_Y}
            stroke="#10B981"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />

          {/* Safe zone bracket label */}
          <rect
            x={centerX - 88}
            y="66"
            width="176"
            height="22"
            rx="11"
            fill="#047857"
          />
          <text
            x={centerX}
            y="81"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            T ± 10% · Day {fmtDay(lowDay)} – {fmtDay(highDay)}
          </text>

          {/* Left / Right zone labels */}
          <text
            x={(RUNWAY_LEFT + safeLeftX) / 2}
            y="148"
            textAnchor="middle"
            fill="#92400E"
            fontSize="10"
            fontWeight="700"
            opacity="0.85"
            style={arabicTextStyle}
          >
            {isAr ? 'مبكر جداً' : 'TOO EARLY'}
          </text>
          <text
            x={(safeRightX + RUNWAY_RIGHT) / 2}
            y="148"
            textAnchor="middle"
            fill="#9F1239"
            fontSize="10"
            fontWeight="700"
            opacity="0.85"
            style={arabicTextStyle}
          >
            {isAr ? 'متأخر (مخالف)' : 'LATE / FAIL'}
          </text>

          {/* Runway asphalt bed */}
          <rect
            x={RUNWAY_LEFT}
            y={RUNWAY_Y}
            width={RUNWAY_WIDTH}
            height="32"
            rx="8"
            fill={`url(#${runwayGradId})`}
          />

          {/* Left amber shoulder strip */}
          <rect
            x={RUNWAY_LEFT}
            y={RUNWAY_Y}
            width={safeLeftX - RUNWAY_LEFT}
            height="6"
            rx="3"
            fill="#F59E0B"
            opacity="0.85"
          />
          {/* Center emerald landing zone strip */}
          <rect
            x={safeLeftX}
            y={RUNWAY_Y}
            width={safeRightX - safeLeftX}
            height="8"
            fill="#10B981"
          />
          {/* Right crimson danger strip */}
          <rect
            x={safeRightX}
            y={RUNWAY_Y}
            width={RUNWAY_RIGHT - safeRightX}
            height="6"
            rx="3"
            fill="#E11D48"
            opacity="0.9"
          />

          {/* Dashed centerline on runway */}
          <line
            x1={RUNWAY_LEFT + 18}
            y1={RUNWAY_Y + 18}
            x2={RUNWAY_RIGHT - 18}
            y2={RUNWAY_Y + 18}
            stroke="#E2E8F0"
            strokeWidth="2"
            strokeDasharray="14 10"
            opacity="0.5"
          />

          {/* Runway threshold tick labels */}
          {tickPcts.map((p) => {
            const tx = pctToX(p);
            const dayVal = +(freq.days * (1 + p / 100)).toFixed(1);
            const isTarget = p === 0;
            const isBound = Math.abs(p) === 10;
            return (
              <g key={p}>
                <line
                  x1={tx}
                  y1={RUNWAY_Y + 32}
                  x2={tx}
                  y2={isTarget ? RUNWAY_Y + 46 : RUNWAY_Y + 41}
                  stroke={isTarget || isBound ? '#047857' : '#64748B'}
                  strokeWidth={isTarget ? '2.4' : isBound ? '1.8' : '1.2'}
                />
                <text
                  x={tx}
                  y={RUNWAY_Y + 60}
                  textAnchor="middle"
                  fill={isTarget ? '#047857' : isBound ? '#065F46' : '#475569'}
                  fontSize="11"
                  fontWeight={isTarget || isBound ? '800' : '600'}
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  D{fmtDay(dayVal)}
                </text>
                <text
                  x={tx}
                  y={RUNWAY_Y + 75}
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {p > 0 ? `+${p}%` : p === 0 ? 'DUE' : `${p}%`}
                </text>
              </g>
            );
          })}

          {/* Gliding Completion Marker / Pin */}
          <g
            transform={`translate(${markerX}, 0)`}
            className="transition-transform duration-200 motion-reduce:transition-none"
          >
            {/* Vertical landing line */}
            <line
              x1="0"
              y1="106"
              x2="0"
              y2={RUNWAY_Y + 2}
              stroke={statusColor}
              strokeWidth="2.8"
            />
            {/* Sleek diamond/glider puck above runway */}
            <rect
              x="-42"
              y="96"
              width="84"
              height="26"
              rx="13"
              fill={statusColor}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <text
              x="0"
              y="113"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="900"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              Day {fmtDay(actualDay)}
            </text>
            {/* Touchdown circle on runway */}
            <circle
              cx="0"
              cy={RUNWAY_Y + 12}
              r="7.5"
              fill="#FFFFFF"
              stroke={statusColor}
              strokeWidth="3"
            />
          </g>
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          {FREQUENCIES.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setFreqKey(f.key);
                setActualDayOffsetPct(0);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                freqKey === f.key
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-emerald-600'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? f.labelAr : f.labelEn}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-3 text-xs font-bold text-slate-800 dark:text-slate-200">
          <span className="whitespace-nowrap">
            {isAr ? 'يوم التنفيذ الفعلي:' : 'Actual Completion Day:'}
          </span>
          <input
            type="range"
            min={minSliderDay}
            max={maxSliderDay}
            step={freq.step}
            value={actualDay}
            onChange={(e) => {
              const d = Number(e.target.value);
              const pct = ((d - freq.days) / freq.days) * 100;
              setActualDayOffsetPct(pct);
            }}
            aria-label={isAr ? 'يوم التنفيذ الفعلي' : 'Actual completion day'}
            className="h-2 flex-1 cursor-pointer accent-emerald-700 dark:accent-emerald-500"
          />
          <span
            dir="ltr"
            className="min-w-[68px] text-right font-mono text-sm font-black text-slate-900 dark:text-white"
          >
            Day {fmtDay(actualDay)}
          </span>
        </label>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr ? (
            <>
              لمهمة كل{' '}
              <span dir="ltr" className="font-mono font-bold">
                {freq.days} d
              </span>
              ، نافذة السماح{' '}
              <span dir="ltr" className="font-mono font-bold">
                ±{fmtDay(toleranceDays)} d
              </span>{' '}
              (من اليوم{' '}
              <span dir="ltr" className="font-mono font-bold">
                {fmtDay(lowDay)}
              </span>{' '}
              إلى{' '}
              <span dir="ltr" className="font-mono font-bold">
                {fmtDay(highDay)}
              </span>
              ) — أي تنفيذ خارجها يسجَّل في CMMS غير ملتزم فوراً.
            </>
          ) : (
            `For a ${freq.days}-day PM, the grace window is ±${fmtDay(toleranceDays)} days (Day ${fmtDay(lowDay)}–${fmtDay(highDay)}) — missing it logs non-compliant immediately.`
          )}
        </figcaption>
      </div>
    </figure>
  );
}
