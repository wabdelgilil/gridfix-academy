import { useEffect, useState } from 'react';

interface WeibullTenPumpsVisualProps {
  lang?: 'ar' | 'en';
}

type BetaMode = 'infant' | 'random' | 'wearout';

// Failure hours for 10 representative pumps out of 6,000h characteristic life (eta = 4500h)
const FAILURE_HOURS: Record<BetaMode, number[]> = {
  infant: [180, 320, 540, 860, 1450, 2400, 3600, 4800, 5700, 6200],
  random: [420, 980, 1520, 2100, 2650, 3300, 4150, 4950, 5600, 6200],
  wearout: [3250, 3620, 3910, 4120, 4290, 4440, 4580, 4740, 4960, 5280],
};

export default function WeibullTenPumpsVisual({
  lang = 'ar',
}: WeibullTenPumpsVisualProps) {
  const [mode, setMode] = useState<BetaMode>('wearout');
  const [hours, setHours] = useState(2800);
  const [playing, setPlaying] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setHours((prev) => {
        if (prev >= 6000) {
          setPlaying(false);
          return 6000;
        }
        return prev + 150;
      });
    }, 110);
    return () => window.clearInterval(timer);
  }, [playing]);

  const times = FAILURE_HOURS[mode];
  const failedCount = times.filter((t) => t <= hours).length;
  const survivalPct = Math.round(((10 - failedCount) / 10) * 100);

  const info: Record<
    BetaMode,
    {
      label: string;
      beta: string;
      color: string;
      story: string;
      tactic: string;
    }
  > = isAr
    ? {
        infant: {
          label: 'وفيات الرضع',
          beta: 'β = 0.6',
          color: '#D9480F',
          story:
            'لاحظ إزاي أغلب الطلمبات ضربت في أول 1500 ساعة بسبب عيوب تركيب وجودة، وبعدين اللي عاش كمل ثابت!',
          tactic:
            'الصيانة بالزمن هنا ضارة! الحل: جودة التركيب والتدشين والمراقبة.',
        },
        random: {
          label: 'فشل عشوائي',
          beta: 'β = 1.0',
          color: '#d97706',
          story:
            'الطلمبات بتتعطل في أي ساعة بدون نمط واضح — الجديدة ممكن تعطل قبل القديمة عادي!',
          tactic:
            'الاستبدال المجدول هدر مال. الحل: CBM أو تشغيل حتى العطل لغير الحرجة.',
        },
        wearout: {
          label: 'تآكل مع العمر',
          beta: 'β = 3.5',
          color: '#1482DB',
          story:
            'كل الـ 10 طلمبات شغالة زي الفل أول 3000 ساعة — وفجأة عند 4000–4900 ساعة بتقع ورا بعض زي الدومينو!',
          tactic:
            'هنا فقط تنجح الصيانة بالزمن: بدّلها قبل بداية موجة الانهيار (عند 3200 ساعة)!',
        },
      }
    : {
        infant: {
          label: 'Infant Mortality',
          beta: 'β = 0.6',
          color: '#D9480F',
          story:
            'Watch how most pumps fail early in the first 1,500 hours from assembly or quality defects, while survivors run smoothly!',
          tactic:
            'Time-based PM hurts here! Focus on commissioning quality & monitoring.',
        },
        random: {
          label: 'Random Failure',
          beta: 'β = 1.0',
          color: '#d97706',
          story:
            'Pumps fail evenly across all hours with zero wear-out cliff — a new unit fails as easily as an old one!',
          tactic:
            'Scheduled replacement wastes money. Use CBM or run-to-failure if non-critical.',
        },
        wearout: {
          label: 'Wear-Out Zone',
          beta: 'β = 3.5',
          color: '#1482DB',
          story:
            'All 10 pumps survive past 3,000h — then suddenly collapse like dominoes between 4,000 and 4,900h!',
          tactic:
            'ONLY here does time-based PM pay off: replace before the cliff (around 3,200h)!',
        },
      };

  const active = info[mode];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 2.4 // مختبر الـ 10 طلمبات (معنى بيتا بدون معادلات)'
              : 'FIG 2.4 // 10-Pump Lab (Beta Explained Visually)'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'شاهد 10 طلمبات بتشتغل مع الزمن وغيّر قيمة بيتا (β)'
              : 'Watch 10 identical pumps run over time as you switch Beta (β)'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (hours >= 6000) setHours(0);
            setPlaying((p) => !p);
          }}
          className="cursor-pointer rounded border border-[#1482DB] bg-[#1482DB] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#0f6fc0]"
        >
          {playing
            ? isAr
              ? 'إيقاف'
              : 'Pause'
            : hours >= 6000
              ? isAr
                ? 'إعادة التجربة'
                : 'Replay'
              : isAr
                ? 'شغّل الساعات'
                : 'Play Hours'}
        </button>
      </div>

      {/* Mode Selector */}
      <div className="grid grid-cols-3 border-b border-slate-300 dark:border-slate-700">
        {(['infant', 'random', 'wearout'] as const).map((key) => {
          const activeBtn = mode === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setPlaying(false);
                setMode(key);
                setHours(
                  key === 'infant' ? 1500 : key === 'random' ? 3000 : 4500
                );
              }}
              className={`cursor-pointer border-b-2 px-2 py-2.5 text-center text-xs font-bold transition sm:text-sm ${
                activeBtn
                  ? 'bg-white text-slate-900 dark:bg-slate-800 dark:text-white'
                  : 'border-transparent bg-[#E9E5DC]/70 text-slate-600 hover:bg-white/60 dark:bg-slate-900/60 dark:text-slate-400'
              }`}
              style={
                activeBtn ? { borderBottomColor: info[key].color } : undefined
              }
            >
              <span
                dir="ltr"
                className="block font-mono text-[11px]"
                style={{ color: info[key].color }}
              >
                {info[key].beta}
              </span>
              {info[key].label}
            </button>
          );
        })}
      </div>

      {/* 10 Mini 3D Pumps Grid */}
      <div className="p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <span
            className="font-mono text-slate-600 dark:text-slate-300"
            dir="ltr"
          >
            HOURS: {hours.toLocaleString()} h / 6,000 h (η ≈ 4,500 h)
          </span>
          <span
            className="rounded border px-2.5 py-0.5"
            style={{
              borderColor: active.color,
              color: active.color,
            }}
          >
            {isAr
              ? `الشغّال: ${10 - failedCount}/10 (${survivalPct}%) • المعطّل: ${failedCount}`
              : `Alive: ${10 - failedCount}/10 (${survivalPct}%) • Failed: ${failedCount}`}
          </span>
        </div>

        <div
          dir="ltr"
          className="grid grid-cols-5 gap-2.5 rounded-md border border-slate-300 bg-[#F8F6F1] p-3.5 shadow-inner dark:border-slate-700 dark:bg-[#11151d]"
        >
          {times.map((failH, idx) => {
            const dead = failH <= hours;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center rounded-md border p-2 transition-all duration-300 ${
                  dead
                    ? 'border-rose-400 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40'
                    : 'border-emerald-400 bg-white dark:border-emerald-800 dark:bg-slate-800/80'
                }`}
              >
                <svg
                  width="64"
                  height="46"
                  viewBox="0 0 64 46"
                  style={{ direction: 'ltr' }}
                  aria-label={`Pump ${idx + 1}`}
                >
                  <defs>
                    <linearGradient
                      id={`wtp-ok-${idx}`}
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#4ade80" />
                      <stop offset="55%" stopColor="#16a34a" />
                      <stop offset="100%" stopColor="#052e16" />
                    </linearGradient>
                    <linearGradient
                      id={`wtp-dead-${idx}`}
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#fca5a5" />
                      <stop offset="55%" stopColor="#dc2626" />
                      <stop offset="100%" stopColor="#450a0a" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="6"
                    y="34"
                    width="52"
                    height="5"
                    rx="1"
                    fill="#475569"
                  />
                  <rect
                    x="10"
                    y="15"
                    width="24"
                    height="19"
                    rx="3"
                    fill={
                      dead ? `url(#wtp-dead-${idx})` : `url(#wtp-ok-${idx})`
                    }
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="34"
                    y="21"
                    width="9"
                    height="7"
                    fill="#cbd5e1"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  <circle
                    cx="46"
                    cy="24"
                    r="10"
                    fill={dead ? '#7f1d1d' : '#334155'}
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  {dead ? (
                    <path
                      d="M 41 19 L 51 29 M 51 19 L 41 29"
                      stroke="#fef08a"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  ) : (
                    <g
                      className="gf-spin-fast"
                      style={{ transformOrigin: '46px 24px' }}
                    >
                      <line
                        x1="46"
                        y1="17"
                        x2="46"
                        y2="31"
                        stroke="#e2e8f0"
                        strokeWidth="2"
                      />
                      <line
                        x1="39"
                        y1="24"
                        x2="53"
                        y2="24"
                        stroke="#e2e8f0"
                        strokeWidth="2"
                      />
                    </g>
                  )}
                </svg>
                <span className="mt-1 font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300">
                  P-{idx + 1}
                </span>
                <span
                  className={`font-mono text-[9px] font-bold ${
                    dead
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {dead ? `FAIL ${failH}h` : 'RUN'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Hours Slider */}
        <label className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <span className="shrink-0 text-xs font-bold text-slate-700 dark:text-slate-200">
            {isAr ? 'ساعات التشغيل:' : 'Operating hours:'}
          </span>
          <input
            type="range"
            min={0}
            max={6000}
            step={100}
            value={hours}
            onChange={(e) => {
              setPlaying(false);
              setHours(Number(e.target.value));
            }}
            className="w-full cursor-pointer accent-[#1482DB]"
          />
          <span
            dir="ltr"
            className="w-16 shrink-0 text-end font-mono text-xs font-bold"
          >
            {hours} h
          </span>
        </label>

        {/* Explanation Card */}
        <div
          className="mt-3 rounded border-s-4 bg-white p-3.5 text-sm leading-relaxed dark:bg-slate-800/80"
          style={{ borderColor: active.color }}
        >
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            {active.story}
          </div>
          <div
            className="mt-1 text-xs font-bold"
            style={{ color: active.color }}
          >
            {active.tactic}
          </div>
        </div>
      </div>
    </figure>
  );
}
