import { useEffect, useState } from 'react';

interface PfBearingTimelineVisualProps {
  lang?: 'ar' | 'en';
}

interface Stage {
  maxDay: number;
  techAr: string;
  techEn: string;
  cost: string;
  temp: string;
  vib: string;
  color: string;
  bgClass: string;
  descAr: string;
  descEn: string;
}

const STAGES: Stage[] = [
  {
    maxDay: 4,
    techAr: 'حالة طبيعية (قبل النقطة P)',
    techEn: 'Healthy (Before Point P)',
    cost: '1x',
    temp: '54 C',
    vib: '1.6 mm/s',
    color: '#16a34a',
    bgClass: 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40',
    descAr: 'مسار الرولمان أملس ولامع. لا يوجد أي عيب — مجرد تشغيل هادئ.',
    descEn: 'Bearing raceway is smooth and shiny. Normal quiet operation.',
  },
  {
    maxDay: 10,
    techAr: 'الموجات فوق الصوتية (Ultrasound)',
    techEn: 'Ultrasound Detection (Point P)',
    cost: '1x',
    temp: '56 C',
    vib: '1.9 mm/s',
    color: '#0284c7',
    bgClass: 'border-sky-600 bg-sky-50 dark:bg-sky-950/40',
    descAr:
      'بدأ احتكاك ميكروسكوبي غير مسموع. تزييت مضبوط بسيط يعالج المشكلة بتكلفة 1x.',
    descEn:
      'Microscopic friction starts. Simple precision lubrication solves it at 1x cost.',
  },
  {
    maxDay: 17,
    techAr: 'تحليل الاهتزازات (Vibration)',
    techEn: 'Vibration Analysis',
    cost: '2–3x',
    temp: '61 C',
    vib: '3.8 mm/s',
    color: '#1482DB',
    bgClass: 'border-[#1482DB] bg-blue-50 dark:bg-blue-950/40',
    descAr:
      'ظهر نقر دقيق في السطح المعدني. نبدّل المحمل في توقف مخطط بدون تلف العمود.',
    descEn:
      'Micro-pitting appears. Schedule a calm bearing swap without shaft damage.',
  },
  {
    maxDay: 22,
    techAr: 'تحليل الزيوت والبرادة (Oil)',
    techEn: 'Oil & Wear Debris Analysis',
    cost: '5x',
    temp: '69 C',
    vib: '5.1 mm/s',
    color: '#d97706',
    bgClass: 'border-amber-600 bg-amber-50 dark:bg-amber-950/40',
    descAr:
      'شظايا معدنية مجهرية تنفصل داخل الزيت — المهلة تقصر ويجب طلب القطعة فوراً.',
    descEn:
      'Metal wear debris flakes into the oil — lead time shrinks; order parts now.',
  },
  {
    maxDay: 26,
    techAr: 'التصوير الحراري (Thermography)',
    techEn: 'Infrared Thermography',
    cost: '10x',
    temp: '84 C',
    vib: '7.4 mm/s',
    color: '#ea580c',
    bgClass: 'border-orange-600 bg-orange-50 dark:bg-orange-950/40',
    descAr:
      'ارتفاع واضح في الحرارة بسبب الاحتكاك المعدني المتقدم. خطر تلف العمود قريب.',
    descEn:
      'Clear thermal hot spot from severe metal friction. Shaft damage risk looms.',
  },
  {
    maxDay: 29,
    techAr: 'الحواس البشرية (صوت ودخان!)',
    techEn: 'Human Senses (Noise & Smoke)',
    cost: '30x',
    temp: '98 C',
    vib: '11.2 mm/s',
    color: '#dc2626',
    bgClass: 'border-red-600 bg-red-50 dark:bg-red-950/40',
    descAr:
      'صوت طحن مسموع وسخونة ملموسة — ساعات أو دقائق فقط قبل التوقف الكامل!',
    descEn:
      'Audible grinding and hot casing — hours or minutes from sudden failure!',
  },
  {
    maxDay: 30,
    techAr: 'النقطة F — انهيار وتوقف كامل!',
    techEn: 'Point F — Total Seizure!',
    cost: '100x',
    temp: '124 C',
    vib: 'FAULT',
    color: '#991b1b',
    bgClass: 'border-rose-800 bg-rose-100 dark:bg-rose-950/70',
    descAr:
      'تكسر المحمل وتوقف خط الإنتاج بالكامل مع غرامات وإصلاح طارئ مضاعف 100 مرة.',
    descEn:
      'Bearing seized, production halted — emergency repair and penalties hit 100x.',
  },
];

export default function PfBearingTimelineVisual({
  lang = 'ar',
}: PfBearingTimelineVisualProps) {
  const [day, setDay] = useState(1);
  const [playing, setPlaying] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setDay((prev) => {
        if (prev >= 30) {
          setPlaying(false);
          return 30;
        }
        return prev + 1;
      });
    }, 260);
    return () => window.clearInterval(timer);
  }, [playing]);

  const stage =
    STAGES.find((s) => day <= s.maxDay) ?? STAGES[STAGES.length - 1];
  const crackLevel = Math.max(0, Math.min(1, (day - 5) / 25));
  const isSevere = day >= 24;
  const isFailed = day === 30;
  const daysLeft = Math.max(0, 30 - day);

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 1.2 // رحلة 30 يوم داخل المحمل (من P إلى F)'
              : 'FIG 1.2 // 30-Day Bearing Deterioration (P to F)'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'كل يوم تأخير يضاعف الفاتورة ويقصر وقت الإنقاذ'
              : 'Every day of delay multiplies cost and shrinks lead time'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (day >= 30) setDay(1);
            setPlaying((p) => !p);
          }}
          className="cursor-pointer rounded border border-[#1482DB] bg-[#1482DB] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#0f6fc0]"
        >
          {playing
            ? isAr
              ? 'إيقاف الحركة'
              : 'Pause'
            : day >= 30
              ? isAr
                ? 'إعادة الرحلة'
                : 'Replay'
              : isAr
                ? 'شغّل الـ 30 يوم'
                : 'Play 30 Days'}
        </button>
      </div>

      <div className="grid gap-5 p-5 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        {/* 3D Ball Bearing Cutaway */}
        <div className="rounded-md border border-slate-300 bg-[#F8F6F1] p-4 shadow-inner dark:border-slate-700 dark:bg-[#11151d]">
          <div className="mb-2 flex items-center justify-between font-mono text-xs font-bold">
            <span style={{ color: stage.color }} dir="ltr">
              DAY {day} / 30
            </span>
            <span className="text-slate-500 dark:text-slate-400" dir="ltr">
              LEFT: {daysLeft}d
            </span>
          </div>

          <svg
            width="340"
            height="195"
            viewBox="0 0 340 195"
            className="mx-auto h-auto w-full max-w-[340px]"
            style={{ direction: 'ltr' }}
            aria-label="3D Ball Bearing P-F progression"
          >
            <defs>
              <radialGradient id="pfb-outer" cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="48%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </radialGradient>
              <radialGradient id="pfb-inner" cx="36%" cy="30%" r="68%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="55%" stopColor="#475569" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id="pfb-ball" cx="32%" cy="28%" r="68%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id="pfb-heat" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={stage.color} stopOpacity="0.6" />
                <stop offset="100%" stopColor={stage.color} stopOpacity="0" />
              </radialGradient>
            </defs>

            <ellipse
              cx="145"
              cy="176"
              rx="84"
              ry="9"
              fill="rgba(15,23,42,0.22)"
            />

            <g className={isSevere && !isFailed ? 'gf-wobble' : undefined}>
              {day >= 18 && (
                <circle
                  cx="145"
                  cy="96"
                  r={76 + crackLevel * 12}
                  fill="url(#pfb-heat)"
                  className="gf-pulse-heat"
                />
              )}

              {/* Outer Race */}
              <circle
                cx="145"
                cy="96"
                r="74"
                fill="url(#pfb-outer)"
                stroke="#0f172a"
                strokeWidth="2"
              />
              {/* Raceway Channel */}
              <circle
                cx="145"
                cy="96"
                r="59"
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="1.5"
              />

              {/* Spinning Steel Balls */}
              <g
                className={isFailed ? undefined : 'gf-spin'}
                style={{ transformOrigin: '145px 96px' }}
              >
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={145 + Math.cos(rad) * 47}
                      cy={96 + Math.sin(rad) * 47}
                      r="10.2"
                      fill="url(#pfb-ball)"
                      stroke="#0f172a"
                      strokeWidth="1.2"
                    />
                  );
                })}
              </g>

              {/* Inner Race & Shaft */}
              <circle
                cx="145"
                cy="96"
                r="35"
                fill="url(#pfb-inner)"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <circle
                cx="145"
                cy="96"
                r="21"
                fill="#1e293b"
                stroke="#64748b"
                strokeWidth="1.5"
              />

              {/* Growing Spall / Crack */}
              {day >= 6 && (
                <path
                  d={`M 145 ${156 - crackLevel * 4} L ${145 + crackLevel * 16} ${148 + crackLevel * 6} L ${145 + crackLevel * 28} ${138 - crackLevel * 5}`}
                  fill="none"
                  stroke={day >= 22 ? '#fef08a' : '#fb923c'}
                  strokeWidth={1.6 + crackLevel * 2.2}
                  strokeLinecap="round"
                />
              )}
              {isFailed && (
                <path
                  d="M 106 72 L 138 92 L 128 112 L 182 128"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              )}
            </g>

            {/* Right Digital Gauge Card */}
            <rect
              x="234"
              y="34"
              width="96"
              height="124"
              rx="8"
              fill="#0f172a"
              stroke={stage.color}
              strokeWidth="2"
            />
            <text
              x="282"
              y="56"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#94a3b8"
            >
              COST INDEX
            </text>
            <text
              x="282"
              y="84"
              textAnchor="middle"
              fontSize="22"
              fontWeight="700"
              fill={stage.color}
            >
              {stage.cost}
            </text>
            <line
              x1="246"
              y1="96"
              x2="318"
              y2="96"
              stroke="#334155"
              strokeWidth="1"
            />
            <text
              x="282"
              y="118"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#38bdf8"
            >
              {stage.temp}
            </text>
            <text
              x="282"
              y="140"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill={isSevere ? '#f87171' : '#4ade80'}
            >
              {stage.vib}
            </text>
          </svg>
        </div>

        {/* Stage Details & P-F Bar */}
        <div className="space-y-4">
          <div
            className={`rounded-md border-s-4 p-4 transition-colors ${stage.bgClass}`}
          >
            <div className="text-xs font-bold" style={{ color: stage.color }}>
              {isAr
                ? 'التقنية المناسبة في اليوم ده:'
                : 'Active Detection Window:'}
            </div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
              {isAr ? stage.techAr : stage.techEn}
            </div>
            <p className="!mb-0 !mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {isAr ? stage.descAr : stage.descEn}
            </p>
          </div>

          <div className="rounded-md border border-slate-300 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600 dark:text-slate-300">
                {isAr
                  ? 'مضاعف التكلفة عند التدخل الآن:'
                  : 'Intervention Cost Multiplier:'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-sm"
                style={{ color: stage.color }}
              >
                {stage.cost}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, day === 30 ? 100 : (day / 30) * 85)}%`,
                  backgroundColor: stage.color,
                }}
              />
            </div>
            <div
              className="mt-1.5 flex justify-between font-mono text-[10px] font-bold text-slate-500"
              dir="ltr"
            >
              <span>P (DAY 5 • 1x)</span>
              <span>DAY 15 (3x)</span>
              <span>F (DAY 30 • 100x)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Day Slider */}
      <div className="border-t border-slate-300 bg-white/75 px-5 py-3.5 dark:border-slate-700 dark:bg-slate-800/60">
        <label className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <span className="shrink-0 text-xs font-bold text-slate-700 dark:text-slate-200">
            {isAr ? 'اسحب لتجربة يوم الاكتشاف:' : 'Slide detection day:'}
          </span>
          <input
            type="range"
            min={1}
            max={30}
            value={day}
            onChange={(e) => {
              setPlaying(false);
              setDay(Number(e.target.value));
            }}
            className="w-full cursor-pointer accent-[#1482DB]"
          />
          <span
            dir="ltr"
            className="w-16 shrink-0 text-end font-mono text-xs font-bold text-slate-800 dark:text-slate-200"
          >
            Day {day}
          </span>
        </label>
      </div>
    </figure>
  );
}
