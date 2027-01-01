import { useId, useMemo, useState } from 'react';

interface ExamReadinessCompassVisualProps {
  lang?: 'ar' | 'en';
}

const PILLAR_META = [
  {
    id: 'P1',
    weight: 0.2,
    pct: 20,
    ar: 'الأعمال والإدارة',
    en: 'Business & Mgmt',
    color: '#d97706',
  },
  {
    id: 'P2',
    weight: 0.14,
    pct: 14,
    ar: 'موثوقية العمليات',
    en: 'Process Reliability',
    color: '#4f46e5',
  },
  {
    id: 'P3',
    weight: 0.3,
    pct: 30,
    ar: 'موثوقية المعدات',
    en: 'Equipment Reliability',
    color: '#0284c7',
  },
  {
    id: 'P4',
    weight: 0.13,
    pct: 13,
    ar: 'التنظيم والقيادة',
    en: 'Org & Leadership',
    color: '#e11d48',
  },
  {
    id: 'P5',
    weight: 0.23,
    pct: 23,
    ar: 'إدارة العمل',
    en: 'Work Management',
    color: '#059669',
  },
] as const;

type PillarId = (typeof PILLAR_META)[number]['id'];

export default function ExamReadinessCompassVisual({
  lang = 'ar',
}: ExamReadinessCompassVisualProps) {
  const isAr = lang === 'ar';
  const [scores, setScores] = useState<Record<PillarId, number>>({
    P1: 72,
    P2: 68,
    P3: 60,
    P4: 78,
    P5: 70,
  });

  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const { weightedScore, topLeverage } = useMemo(() => {
    let total = 0;
    let best = { id: 'P3' as PillarId, gain: 0 };
    for (const p of PILLAR_META) {
      const s = scores[p.id];
      total += s * p.weight;
      const gain = (100 - s) * p.weight;
      if (gain > best.gain) {
        best = { id: p.id, gain };
      }
    }
    return {
      weightedScore: Math.round(total * 10) / 10,
      topLeverage: best,
    };
  }, [scores]);

  const bestMeta =
    PILLAR_META.find((p) => p.id === topLeverage.id) ?? PILLAR_META[2];

  const status =
    weightedScore >= 75
      ? {
          color: '#059669',
          ar: 'جاهز لحجز الامتحان',
          en: 'Ready to Book Exam',
          bg: 'bg-emerald-50 border-emerald-300 text-emerald-950 dark:bg-emerald-950/40 dark:border-emerald-600 dark:text-emerald-100',
        }
      : weightedScore >= 65
        ? {
            color: '#d97706',
            ar: 'قريب — ركّز على أضعف ركيزة',
            en: 'Close — Drill Weak Pillars',
            bg: 'bg-amber-50 border-amber-300 text-amber-950 dark:bg-amber-950/40 dark:border-amber-600 dark:text-amber-100',
          }
        : {
            color: '#e11d48',
            ar: 'يحتاج مراجعة عميقة',
            en: 'Needs Deep Review',
            bg: 'bg-rose-50 border-rose-300 text-rose-950 dark:bg-rose-950/40 dark:border-rose-600 dark:text-rose-100',
          };

  // Needle rotates from -90deg (0%) to +90deg (100%)
  const needleDeg = -90 + (weightedScore / 100) * 180;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'بوصلة الجاهزية وخطة المذاكرة الموزونة بأوزان SMRP'
            : 'Study-Plan Readiness Compass (SMRP-Weighted)'}
        </span>
        <span
          dir="ltr"
          className="rounded px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white"
          style={{ backgroundColor: status.color }}
        >
          {weightedScore.toFixed(1)}%
        </span>
      </div>

      <div className="grid gap-6 bg-[#FAF7F0] p-5 sm:grid-cols-[260px_1fr] sm:p-6 dark:bg-slate-950/60">
        {/* Semicircular Readiness Gauge SVG */}
        <div className="flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 260 170"
            className="w-full max-w-[260px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? `مؤشر الجاهزية الموزون: ${weightedScore}%`
                : `Weighted readiness dial at ${weightedScore}%`
            }
          >
            <defs>
              <filter
                id={`${uid}-nshadow`}
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feDropShadow
                  dx="0"
                  dy="1.5"
                  stdDeviation="1.5"
                  floodColor="#0f172a"
                  floodOpacity="0.22"
                />
              </filter>
            </defs>

            {/* Red Zone: 0% - 65% */}
            <path
              d="M 32 136 A 98 98 0 0 1 174 48"
              fill="none"
              stroke="#fda4af"
              strokeWidth="18"
            />
            {/* Amber Zone: 65% - 75% */}
            <path
              d="M 174 48 A 98 98 0 0 1 199 67"
              fill="none"
              stroke="#fcd34d"
              strokeWidth="18"
            />
            {/* Green Zone: 75% - 100% */}
            <path
              d="M 199 67 A 98 98 0 0 1 228 136"
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="18"
            />

            {/* Threshold Ticks */}
            <text
              x="26"
              y="156"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#64748b"
            >
              0%
            </text>
            <text
              x="176"
              y="34"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="#b45309"
            >
              65%
            </text>
            <text
              x="212"
              y="54"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="#047857"
            >
              75%
            </text>
            <text
              x="234"
              y="156"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#64748b"
            >
              100%
            </text>

            {/* Brass Pivoting Needle */}
            <g
              transform={`translate(130, 136) rotate(${needleDeg})`}
              filter={`url(#${uid}-nshadow)`}
              style={{
                transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="motion-reduce:transition-none"
            >
              <polygon points="-4,0 0,-84 4,0" fill="#0f172a" />
              <circle
                cx="0"
                cy="0"
                r="9"
                fill={status.color}
                stroke="#faf7f0"
                strokeWidth="3"
              />
            </g>

            {/* Center Digital Score */}
            <text
              x="130"
              y="108"
              textAnchor="middle"
              fontSize="24"
              fontWeight="900"
              fill={status.color}
            >
              {weightedScore.toFixed(1)}%
            </text>
          </svg>

          <div
            className={`mt-2 w-full rounded-lg border px-3 py-2 text-center text-xs font-extrabold ${status.bg}`}
          >
            {isAr ? status.ar : status.en}
          </div>
        </div>

        {/* Weighted Sliders */}
        <div className="space-y-3">
          {PILLAR_META.map((p) => {
            const isTop = p.id === topLeverage.id;
            return (
              <div key={p.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                    <span dir="ltr">{p.id}</span>
                    <span>{isAr ? p.ar : p.en}</span>
                    <span
                      dir="ltr"
                      className="font-mono text-[10px] text-slate-500 dark:text-slate-400"
                    >
                      ({p.pct}%)
                    </span>
                    {isTop && (
                      <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold text-amber-300 dark:bg-amber-500 dark:text-slate-950">
                        {isAr ? 'أولوية قصوى' : 'TOP LEVER'}
                      </span>
                    )}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-xs font-extrabold"
                    style={{ color: p.color }}
                  >
                    {scores[p.id]}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={scores[p.id]}
                  onChange={(e) =>
                    setScores((prev) => ({
                      ...prev,
                      [p.id]: Number(e.target.value),
                    }))
                  }
                  className="h-2 w-full cursor-pointer accent-slate-800 dark:accent-sky-500"
                  aria-label={`${p.id} ${isAr ? p.ar : p.en}`}
                />
              </div>
            );
          })}

          <div className="mt-3 rounded-lg border border-slate-300 bg-[#EFECE4] px-3.5 py-2.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <strong>
              {isAr ? 'أعلى عائد مذاكرة الآن: ' : 'Highest-Leverage Focus: '}
            </strong>
            <span style={{ color: bestMeta.color }} className="font-extrabold">
              <span dir="ltr">{bestMeta.id}</span> (
              {isAr ? bestMeta.ar : bestMeta.en})
            </span>{' '}
            —{' '}
            {isAr ? (
              <>
                تحسينها بالكامل يضيف حتى{' '}
                <span dir="ltr" className="font-mono font-bold">
                  +{topLeverage.gain.toFixed(1)}
                </span>{' '}
                نقطة إلى درجتك النهائية.
              </>
            ) : (
              <>
                closing this gap adds up to{' '}
                <span dir="ltr" className="font-mono font-bold">
                  +{topLeverage.gain.toFixed(1)}
                </span>{' '}
                weighted points to your final score.
              </>
            )}
          </div>
        </div>
      </div>
    </figure>
  );
}
