import { useEffect, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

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
          className="grid grid-cols-2 gap-3 rounded-md border border-slate-300 bg-[#F8F6F1] p-3.5 shadow-inner sm:grid-cols-5 dark:border-slate-700 dark:bg-[#11151d]"
        >
          {times.map((failH, idx) => {
            const dead = failH <= hours;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center rounded-md border p-2.5 transition-all duration-300 sm:p-3 ${
                  dead
                    ? 'border-rose-400 bg-rose-50/90 shadow-sm dark:border-rose-800 dark:bg-rose-950/40'
                    : 'border-emerald-400/90 bg-white shadow-sm dark:border-emerald-800 dark:bg-slate-800/85'
                }`}
              >
                <RibbedMotorUnitSvg
                  failed={dead}
                  label={`Pump P-${idx + 1}`}
                  className="h-auto w-full max-w-[160px]"
                />
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      dead ? 'bg-rose-500 gf-pulse-heat' : 'bg-emerald-500'
                    }`}
                  />
                  <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                    P-{idx + 1}
                  </span>
                </div>
                <span
                  className={`mt-0.5 font-mono text-[10px] font-bold ${
                    dead
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {dead ? `FAIL ${failH.toLocaleString()}h` : 'RUN'}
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
