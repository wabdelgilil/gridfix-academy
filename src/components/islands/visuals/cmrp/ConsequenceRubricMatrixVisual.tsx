import { useMemo, useState } from 'react';

interface ConsequenceRubricMatrixVisualProps {
  lang?: 'ar' | 'en';
}

type DimensionId = 'ehs' | 'ops' | 'cost' | 'rep';
type SeverityLevel = 1 | 3 | 5;

type ScoreMap = Record<DimensionId, SeverityLevel>;

interface LevelCopy {
  ar: string;
  en: string;
  exampleAr: string;
  exampleEn: string;
}

interface DimensionSpec {
  id: DimensionId;
  shortCode: 'EHS' | 'OPS' | 'COST' | 'REP';
  rank: number;
  labelAr: string;
  labelEn: string;
  levels: Record<SeverityLevel, LevelCopy>;
}

const LEVELS: SeverityLevel[] = [1, 3, 5];

const LEVEL_META: Record<
  SeverityLevel,
  {
    labelAr: string;
    labelEn: string;
    shortAr: string;
    shortEn: string;
    headerCls: string;
    activeCellCls: string;
    inactiveCellCls: string;
    checkCls: string;
    pillActiveCls: string;
    pillInactiveCls: string;
  }
> = {
  1: {
    labelAr: 'مستوى 1 (ضئيل)',
    labelEn: 'Level 1 (Negligible)',
    shortAr: 'ضئيل',
    shortEn: 'Negligible',
    headerCls:
      'border-emerald-300/80 bg-emerald-100/80 text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-200',
    activeCellCls:
      'border-emerald-600 bg-emerald-100 text-emerald-950 ring-2 ring-emerald-500/45 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/75 dark:text-emerald-50 dark:ring-emerald-400/40',
    inactiveCellCls:
      'border-emerald-200/80 bg-emerald-50/60 text-slate-700 hover:bg-emerald-100/70 hover:text-slate-900 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-slate-300 dark:hover:bg-emerald-950/45 dark:hover:text-slate-100',
    checkCls:
      'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950',
    pillActiveCls:
      'border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950',
    pillInactiveCls:
      'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-200 dark:hover:bg-emerald-950/60',
  },
  3: {
    labelAr: 'مستوى 3 (متوسط)',
    labelEn: 'Level 3 (Moderate)',
    shortAr: 'متوسط',
    shortEn: 'Moderate',
    headerCls:
      'border-amber-300/80 bg-amber-100/80 text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200',
    activeCellCls:
      'border-amber-600 bg-amber-100 text-amber-950 ring-2 ring-amber-500/45 shadow-sm dark:border-amber-400 dark:bg-amber-950/75 dark:text-amber-50 dark:ring-amber-400/40',
    inactiveCellCls:
      'border-amber-200/80 bg-amber-50/60 text-slate-700 hover:bg-amber-100/70 hover:text-slate-900 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-slate-300 dark:hover:bg-amber-950/45 dark:hover:text-slate-100',
    checkCls: 'bg-amber-600 text-white dark:bg-amber-400 dark:text-slate-950',
    pillActiveCls:
      'border-amber-600 bg-amber-600 text-white shadow-sm dark:border-amber-400 dark:bg-amber-500 dark:text-slate-950',
    pillInactiveCls:
      'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/60',
  },
  5: {
    labelAr: 'مستوى 5 (كارثي)',
    labelEn: 'Level 5 (Catastrophic)',
    shortAr: 'كارثي',
    shortEn: 'Catastrophic',
    headerCls:
      'border-rose-300/80 bg-rose-100/85 text-rose-950 dark:border-rose-800/70 dark:bg-rose-950/55 dark:text-rose-200',
    activeCellCls:
      'border-rose-600 bg-rose-100 text-rose-950 ring-2 ring-rose-500/50 shadow-sm dark:border-rose-400 dark:bg-rose-950/80 dark:text-rose-50 dark:ring-rose-400/45',
    inactiveCellCls:
      'border-rose-200/80 bg-rose-50/60 text-slate-700 hover:bg-rose-100/75 hover:text-slate-900 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-slate-300 dark:hover:bg-rose-950/45 dark:hover:text-slate-100',
    checkCls: 'bg-rose-600 text-white dark:bg-rose-500 dark:text-slate-950',
    pillActiveCls:
      'border-rose-600 bg-rose-600 text-white shadow-sm dark:border-rose-400 dark:bg-rose-500 dark:text-slate-950',
    pillInactiveCls:
      'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100 dark:border-rose-800/70 dark:bg-rose-950/30 dark:text-rose-200 dark:hover:bg-rose-950/60',
  },
};

const DIMENSIONS: DimensionSpec[] = [
  {
    id: 'ehs',
    shortCode: 'EHS',
    rank: 1,
    labelAr: 'السلامة والبيئة (EHS)',
    labelEn: 'EHS (Safety & Environment)',
    levels: {
      1: {
        ar: 'لا إصابة ولا تسريب',
        en: 'No injury or release',
        exampleAr:
          'احتراق لمبة إضاءة أو تآكل سير في ممر آمن خارج مناطق الضغط أو المواد الكيميائية.',
        exampleEn:
          'Burned-out hallway light or worn belt outside any pressurized or hazardous zone.',
      },
      3: {
        ar: 'إصابة طبية أو تسريب محدود داخل الموقع',
        en: 'Medical case or contained minor spill',
        exampleAr:
          'تسرب زيت تزييت محدود داخل حوض الاحتواء يتطلب تنظيفاً فورياً وإسعافاً أو علاجاً طبياً بسيطاً.',
        exampleEn:
          'Minor lube oil leak inside a containment bund requiring cleanup and a localized medical case.',
      },
      5: {
        ar: 'وفاة/إعاقة دائمة، حريق كبير، أو كارثة بيئية',
        en: 'Fatality/permanent injury, major fire, or major environmental release',
        exampleAr:
          'فشل صمام الأمان (PSV) في الفتح على وعاء غاز طبيعي مضغوط مما يؤدي إلى انفجار وحريق شامل.',
        exampleEn:
          'Pressure safety valve (PSV) failing to lift on a pressurized gas vessel, causing explosion and fire.',
      },
    },
  },
  {
    id: 'ops',
    shortCode: 'OPS',
    rank: 2,
    labelAr: 'الإنتاج والعمليات',
    labelEn: 'Operations & Production',
    levels: {
      1: {
        ar: 'لا توقف للخط',
        en: 'Zero line stoppage',
        exampleAr:
          'توقف مضخة احتياطية جاهزة (1+1) بينما يستمر الخط الرئيسي بكامل طاقته دون فقدان إنتاج.',
        exampleEn:
          'Failure of a standby pump in a 1+1 arrangement while the main line maintains full output.',
      },
      3: {
        ar: 'توقف الخط عدة ساعات أو خفض السرعة',
        en: 'Several hours of outage or slowdown',
        exampleAr:
          'عطل جزئي في خط تعبئة ثانوي يخفض سرعة الإنتاج 30% لمدة وردية عمل واحدة لحين استبدال القطعة.',
        exampleEn:
          'Partial fault on a secondary packaging line cutting throughput by 30% for one shift.',
      },
      5: {
        ar: 'توقف المصنع بالكامل لأيام طويلة',
        en: 'Full plant shutdown lasting multiple days',
        exampleAr:
          'انهيار ضاغط الهواء الرئيسي أو محول التغذية الوحيد بلا بديل مما يوقف كل خطوط الإنتاج أياماً.',
        exampleEn:
          'Main process compressor or single feed transformer failure with no standby, halting the whole plant.',
      },
    },
  },
  {
    id: 'cost',
    shortCode: 'COST',
    rank: 3,
    labelAr: 'تكلفة الإصلاح المباشرة',
    labelEn: 'Direct Repair Cost',
    levels: {
      1: {
        ar: 'أقل من 2,000 دولار',
        en: 'Under $2,000',
        exampleAr:
          'استبدال سير ناقل مساعد أو حساس حرارة رخيص من المخزون المحلي خلال أقل من ساعة عمل.',
        exampleEn:
          'Replacing an auxiliary conveyor belt or local thermocouple from shelf stock in under an hour.',
      },
      3: {
        ar: 'بين 10,000 و50,000 دولار',
        en: '$10,000–$50,000',
        exampleAr:
          'توضيب صندوق تروس متوسط الحجم (Gearbox) مع استبدال رولمان البلي والأختام الميكانيكية ومحاذاة ليزرية.',
        exampleEn:
          'Overhauling a mid-sized gearbox with new bearings, mechanical seals, and laser shaft alignment.',
      },
      5: {
        ar: 'أكثر من 250,000 دولار أو تلف كامل للأصل',
        en: 'Over $250,000 or total asset loss',
        exampleAr:
          'تلف كامل في دوّار توربينة غازية أو احتراق ملفات محول قدرة رئيسي يتطلب استبدالاً وتصنيعاً خاصاً.',
        exampleEn:
          'Catastrophic gas turbine rotor damage or main power transformer winding burn requiring full replacement.',
      },
    },
  },
  {
    id: 'rep',
    shortCode: 'REP',
    rank: 4,
    labelAr: 'العملاء والسمعة',
    labelEn: 'Customers & Reputation',
    levels: {
      1: {
        ar: 'لا أثر على التسليم',
        en: 'No delivery impact',
        exampleAr:
          'مخزون المنتج النهائي يغطي طلبات العملاء بالكامل ولا يشعر العميل بأي تأخير أو تغير في الجودة.',
        exampleEn:
          'Finished goods buffer fully absorbs the event with zero delivery slip or quality variance.',
      },
      3: {
        ar: 'تأخير شحنة أو شكوى عميل محدودة',
        en: 'Delayed shipment or isolated complaint',
        exampleAr:
          'تأخر شحنة فرن حراري 24 ساعة عن موعدها المحدد مع شكوى رسمية واحدة من عميل تجاري.',
        exampleEn:
          '24-hour delay on a furnace batch shipment resulting in one formal customer service complaint.',
      },
      5: {
        ar: 'إلغاء عقود رئيسية أو فقدان جودة يضر السوق',
        en: 'Lost major contracts or severe quality recall',
        exampleAr:
          'شحنة ملوثة أو انقطاع توريد ممتد يتسبب في سحب منتج من السوق وغرامات وإلغاء عقود استراتيجية.',
        exampleEn:
          'Contaminated batch or extended supply failure forcing a market recall and cancelled key contracts.',
      },
    },
  },
];

interface PresetSpec {
  id: 'gas-leak' | 'aux-belt' | 'main-comp';
  labelAr: string;
  labelEn: string;
  scores: ScoreMap;
  focusDimension: DimensionId;
}

const PRESETS: PresetSpec[] = [
  {
    id: 'gas-leak',
    labelAr: 'تسريب غاز نادر',
    labelEn: 'Rare Gas Leak',
    scores: { ehs: 5, ops: 1, cost: 1, rep: 1 },
    focusDimension: 'ehs',
  },
  {
    id: 'aux-belt',
    labelAr: 'سير ناقل مساعد',
    labelEn: 'Auxiliary Belt',
    scores: { ehs: 1, ops: 1, cost: 1, rep: 1 },
    focusDimension: 'cost',
  },
  {
    id: 'main-comp',
    labelAr: 'عطل ضاغط خط رئيسي',
    labelEn: 'Main Compressor',
    scores: { ehs: 1, ops: 5, cost: 3, rep: 5 },
    focusDimension: 'ops',
  },
];

function DimensionIcon({ id }: { id: DimensionId }) {
  const common = {
    viewBox: '0 0 24 24',
    className: 'h-4 w-4 shrink-0',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    style: { direction: 'ltr' as const },
    'aria-hidden': true,
  };

  if (id === 'ehs') {
    return (
      <svg {...common}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </svg>
    );
  }
  if (id === 'ops') {
    return (
      <svg {...common}>
        <path d="M2 20h20" />
        <path d="M5 20V8l5 3V8l5 3V4l4 2v14" />
      </svg>
    );
  }
  if (id === 'cost') {
    return (
      <svg {...common}>
        <path d="M12 2v20" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3 w-3 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ direction: 'ltr' }}
      aria-hidden="true"
    >
      <path d="M3.2 8.4l3 3 6.6-6.8" />
    </svg>
  );
}

function scoresMatchPreset(a: ScoreMap, b: ScoreMap): boolean {
  return (
    a.ehs === b.ehs && a.ops === b.ops && a.cost === b.cost && a.rep === b.rep
  );
}

export default function ConsequenceRubricMatrixVisual({
  lang = 'ar',
}: ConsequenceRubricMatrixVisualProps) {
  const isAr = lang === 'ar';

  const [scores, setScores] = useState<ScoreMap>({
    ehs: 5,
    ops: 1,
    cost: 1,
    rep: 1,
  });
  const [selectedCell, setSelectedCell] = useState<{
    dim: DimensionId;
    level: SeverityLevel;
  }>({ dim: 'ehs', level: 5 });
  const [hoveredCell, setHoveredCell] = useState<{
    dim: DimensionId;
    level: SeverityLevel;
  } | null>(null);

  const values = useMemo(
    () => [scores.ehs, scores.ops, scores.cost, scores.rep],
    [scores]
  );
  const maxC = Math.max(...values) as SeverityLevel;
  const avgC = (scores.ehs + scores.ops + scores.cost + scores.rep) / 4;
  const formattedAvg = Number.isInteger(avgC)
    ? avgC.toFixed(1)
    : avgC.toFixed(2).replace(/0$/, '');
  const isSafetyOverride = scores.ehs === 5;

  const governingDimensions = useMemo(
    () =>
      DIMENSIONS.filter((d) => scores[d.id] === maxC).map((d) => d.shortCode),
    [scores, maxC]
  );

  const activeExampleTarget = hoveredCell ?? selectedCell;
  const activeDimSpec =
    DIMENSIONS.find((d) => d.id === activeExampleTarget.dim) ?? DIMENSIONS[0];
  const activeLevelCopy = activeDimSpec.levels[activeExampleTarget.level];

  const handleSelect = (dim: DimensionId, level: SeverityLevel) => {
    setScores((prev) => ({ ...prev, [dim]: level }));
    setSelectedCell({ dim, level });
  };

  const handleApplyPreset = (preset: PresetSpec) => {
    setScores({ ...preset.scores });
    setSelectedCell({
      dim: preset.focusDimension,
      level: preset.scores[preset.focusDimension],
    });
    setHoveredCell(null);
  };

  const statusBadge = isSafetyOverride
    ? {
        text: isAr
          ? 'تجاوز السلامة ← فئة A تلقائياً'
          : 'Safety Override → Auto Tier A',
        cls: 'border-rose-400 bg-rose-600/25 text-rose-100 ring-1 ring-rose-500/50 motion-safe:animate-pulse',
      }
    : maxC === 5
      ? {
          text: isAr ? 'عاقبة كارثية (C = 5)' : 'Catastrophic (C = 5)',
          cls: 'border-orange-400/70 bg-orange-600/25 text-orange-100',
        }
      : maxC === 3
        ? {
            text: isAr ? 'عاقبة متوسطة (C = 3)' : 'Moderate (C = 3)',
            cls: 'border-amber-400/70 bg-amber-500/20 text-amber-100',
          }
        : {
            text: isAr ? 'عاقبة ضئيلة (C = 1)' : 'Negligible (C = 1)',
            cls: 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100',
          };

  const chipColor = (val: SeverityLevel) =>
    val === 5
      ? 'border-rose-500/60 bg-rose-500/20 text-rose-200'
      : val === 3
        ? 'border-amber-500/60 bg-amber-500/20 text-amber-200'
        : 'border-emerald-500/60 bg-emerald-500/20 text-emerald-200';

  const statusLine = isAr
    ? isSafetyOverride
      ? `الحسم الهندسي: أُقفلت العاقبة عند C = 5 بفعل أولوية السلامة (EHS = 5) — المتوسط الحسابي (${formattedAvg}) لا يدخل في تقييم الأرواح والمخاطر البيئية.`
      : maxC === 5
        ? `الحسم الهندسي: يُعتمد أعلى بُعد (${governingDimensions.join(' / ')} = 5) فتُثبّت العاقبة عند C = 5 بدلاً من المتوسط الخادع (${formattedAvg}).`
        : maxC === 3
          ? `الحسم الهندسي: أعلى أثر متوقع هو (${governingDimensions.join(' / ')} = 3)، لذا تكون العاقبة النهائية C = 3 مقابل متوسط مضلل (${formattedAvg}).`
          : `الحسم الهندسي: جميع الأبعاد الأربعة عند الحد الأدنى (1)، فالأصل محدود الأثر وتكون عاقبته النهائية C = 1.`
    : isSafetyOverride
      ? `Engineering verdict: Consequence locks at C = 5 via EHS Priority 1 override—the misleading average (${formattedAvg}) never dilutes life-safety hazards.`
      : maxC === 5
        ? `Engineering verdict: Governed by highest dimension (${governingDimensions.join(' / ')} = 5), locking C = 5 instead of the misleading average (${formattedAvg}).`
        : maxC === 3
          ? `Engineering verdict: Highest expected impact sits on (${governingDimensions.join(' / ')} = 3), setting C = 3 vs. an understated average (${formattedAvg}).`
          : `Engineering verdict: All four dimensions sit at level 1, so final consequence stays negligible at C = 1.`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Single-line learning objective header */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: مقارنة أبعاد العواقب الأربعة واكتشاف كيف يُحسم C بأعلى بُعد لا بالمتوسط، مع أولوية تجاوز السلامة (EHS = 5).'
          : 'Learning objective: Compare the four consequence dimensions and see how C is governed by the highest dimension—never the average—with EHS = 5 override.'}
      </div>

      {/* Compact Dark Instrument Panel (#0f172a) */}
      <div className="flex flex-col gap-3 border-b border-slate-700 bg-[#0f172a] px-5 py-3.5 text-slate-100 lg:flex-row lg:items-center lg:justify-between">
        {/* 4 dimension score chips */}
        <div className="flex flex-wrap items-center gap-2">
          {DIMENSIONS.map((dim) => {
            const val = scores[dim.id];
            return (
              <div
                key={dim.id}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-bold transition-colors duration-150 ${chipColor(val)}`}
                dir="ltr"
              >
                <span className="opacity-85">{dim.shortCode}</span>
                <span className="rounded bg-slate-950/60 px-1.5 py-0.5 text-white">
                  {val}
                </span>
              </div>
            );
          })}
        </div>

        {/* MAX vs Misleading Avg readout */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex flex-col leading-tight">
            <div className="flex items-baseline gap-1.5 font-mono text-sm font-extrabold text-white">
              <span>{isAr ? 'C النهائي =' : 'Final C ='}</span>
              <span
                className={
                  maxC === 5
                    ? 'text-rose-400'
                    : maxC === 3
                      ? 'text-amber-300'
                      : 'text-emerald-300'
                }
                dir="ltr"
              >
                MAX({values.join(', ')}) = {maxC}
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-400">
              {isAr
                ? `المتوسط الخادع: ${formattedAvg} (لا يُستخدم!)`
                : `Misleading avg: ${formattedAvg} (never used)`}
            </span>
          </div>

          <span
            className={`inline-flex items-center rounded-md border px-3 py-1 text-xs font-extrabold transition-colors duration-150 ${statusBadge.cls}`}
          >
            {statusBadge.text}
          </span>
        </div>
      </div>

      {/* Main Drafting Area */}
      <div className="space-y-4 p-4 sm:p-5">
        {/* Preset strip (1 compact row) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
            {isAr ? 'سيناريوهات سريعة:' : 'Quick presets:'}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESETS.map((preset) => {
              const isActive = scoresMatchPreset(scores, preset.scores);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition-colors duration-150 ${
                    isActive
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-400 dark:bg-sky-500/20 dark:text-sky-200'
                      : 'border-slate-300 bg-[#FAF8F3] text-slate-700 hover:border-slate-500 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white'
                  }`}
                >
                  {isAr ? preset.labelAr : preset.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop 4x3 Heatmap Matrix (>= md) */}
        <div className="hidden overflow-hidden rounded-lg border border-slate-300 bg-[#FAF8F3] md:block dark:border-slate-700 dark:bg-slate-950/60">
          <table className="w-full table-fixed border-collapse text-xs">
            <thead>
              <tr>
                <th className="w-[26%] border-b border-e border-slate-300 bg-[#E6E2D8] px-3.5 py-2.5 text-start text-[11px] font-extrabold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {isAr ? 'البُعد (مرتب بالصرامة)' : 'Dimension (strict order)'}
                </th>
                {LEVELS.map((lvl) => (
                  <th
                    key={lvl}
                    className={`w-[24.66%] border-b border-e px-3 py-2.5 text-start text-[11px] font-extrabold last:border-e-0 ${LEVEL_META[lvl].headerCls}`}
                  >
                    {isAr ? LEVEL_META[lvl].labelAr : LEVEL_META[lvl].labelEn}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DIMENSIONS.map((dim) => {
                const activeLevel = scores[dim.id];
                const isRowFocused = activeExampleTarget.dim === dim.id;
                const isEhsRow = dim.id === 'ehs';
                return (
                  <tr
                    key={dim.id}
                    className={`border-b border-slate-300/80 last:border-b-0 dark:border-slate-700/80 ${
                      isRowFocused ? 'bg-slate-200/35 dark:bg-slate-800/35' : ''
                    }`}
                  >
                    {/* Dimension header cell */}
                    <th
                      scope="row"
                      className={`border-e border-slate-300 px-3.5 py-3 text-start align-top dark:border-slate-700 ${
                        isEhsRow
                          ? 'bg-rose-50/75 dark:bg-rose-950/25'
                          : 'bg-[#F3F0E8] dark:bg-slate-900/70'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                            isEhsRow
                              ? 'border-rose-300 bg-rose-100 text-rose-700 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300'
                              : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          <DimensionIcon id={dim.id} />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold leading-snug text-slate-900 dark:text-slate-100">
                            {dim.rank}. {isAr ? dim.labelAr : dim.labelEn}
                          </div>
                          {isEhsRow && (
                            <span className="mt-1 inline-flex items-center rounded border border-rose-300 bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-800 dark:border-rose-800/80 dark:bg-rose-950/80 dark:text-rose-200">
                              {isAr
                                ? 'الأولوية 1 — يتجاوز الباقي'
                                : 'Priority 1 — Overrides All'}
                            </span>
                          )}
                        </div>
                      </div>
                    </th>

                    {/* 3 clickable heatmap cells */}
                    {LEVELS.map((lvl) => {
                      const isActive = activeLevel === lvl;
                      const meta = LEVEL_META[lvl];
                      const copy = dim.levels[lvl];
                      return (
                        <td
                          key={lvl}
                          className="border-e border-slate-300/70 p-1.5 align-stretch last:border-e-0 dark:border-slate-700/70"
                        >
                          <button
                            type="button"
                            onClick={() => handleSelect(dim.id, lvl)}
                            onMouseEnter={() =>
                              setHoveredCell({ dim: dim.id, level: lvl })
                            }
                            onMouseLeave={() => setHoveredCell(null)}
                            onFocus={() =>
                              setHoveredCell({ dim: dim.id, level: lvl })
                            }
                            onBlur={() => setHoveredCell(null)}
                            aria-pressed={isActive}
                            className={`flex h-full w-full cursor-pointer flex-col justify-between gap-2 rounded-md border p-2.5 text-start transition-colors duration-150 ${
                              isActive
                                ? meta.activeCellCls
                                : `${meta.inactiveCellCls} opacity-75 hover:opacity-100`
                            }`}
                          >
                            <span className="leading-relaxed font-semibold">
                              {isAr ? copy.ar : copy.en}
                            </span>
                            <span className="flex items-center justify-between gap-1 text-[10px] font-bold">
                              <span className="font-mono opacity-80" dir="ltr">
                                C = {lvl}
                              </span>
                              {isActive && (
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${meta.checkCls}`}
                                >
                                  <CheckIcon />
                                  {isAr ? 'مُختار' : 'Selected'}
                                </span>
                              )}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (< md) */}
        <div className="space-y-3 md:hidden">
          {DIMENSIONS.map((dim) => {
            const activeLevel = scores[dim.id];
            const isEhsRow = dim.id === 'ehs';
            const activeMeta = LEVEL_META[activeLevel];
            return (
              <div
                key={dim.id}
                className={`rounded-lg border p-3.5 ${
                  isEhsRow
                    ? 'border-rose-300 bg-rose-50/45 dark:border-rose-800/70 dark:bg-rose-950/20'
                    : 'border-slate-300 bg-[#FAF8F3] dark:border-slate-700 dark:bg-slate-950/60'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                        isEhsRow
                          ? 'border-rose-300 bg-rose-100 text-rose-700 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      <DimensionIcon id={dim.id} />
                    </span>
                    <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                      {dim.rank}. {isAr ? dim.labelAr : dim.labelEn}
                    </span>
                  </div>
                  {isEhsRow && (
                    <span className="rounded border border-rose-300 bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-800 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200">
                      {isAr
                        ? 'الأولوية 1 — يتجاوز الباقي'
                        : 'Priority 1 — Overrides All'}
                    </span>
                  )}
                </div>

                {/* Clickable 1 / 3 / 5 pills */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {LEVELS.map((lvl) => {
                    const isActive = activeLevel === lvl;
                    const meta = LEVEL_META[lvl];
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => handleSelect(dim.id, lvl)}
                        aria-pressed={isActive}
                        className={`cursor-pointer rounded-md border px-2 py-1.5 text-center text-[11px] font-extrabold transition-colors duration-150 ${
                          isActive ? meta.pillActiveCls : meta.pillInactiveCls
                        }`}
                      >
                        <span className="font-mono" dir="ltr">
                          {lvl}
                        </span>{' '}
                        · {isAr ? meta.shortAr : meta.shortEn}
                      </button>
                    );
                  })}
                </div>

                {/* Selected level description */}
                <div
                  className={`mt-2.5 rounded-md border p-2.5 text-xs leading-relaxed font-semibold ${activeMeta.activeCellCls}`}
                >
                  {isAr
                    ? dim.levels[activeLevel].ar
                    : dim.levels[activeLevel].en}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Dimension Factory Example Callout Strip */}
        <div className="rounded-lg border border-slate-300 bg-[#FAF8F3] p-3.5 text-xs dark:border-slate-700 dark:bg-slate-800/70">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-extrabold ${
                LEVEL_META[activeExampleTarget.level].checkCls
              }`}
            >
              {activeDimSpec.shortCode} = {activeExampleTarget.level}
            </span>
            <span className="font-extrabold text-slate-900 dark:text-slate-100">
              {isAr
                ? `مثال مصنعي واقعي — ${activeDimSpec.labelAr}:`
                : `Factory example — ${activeDimSpec.labelEn}:`}
            </span>
          </div>
          <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
            {isAr ? activeLevelCopy.exampleAr : activeLevelCopy.exampleEn}
          </p>
        </div>
      </div>

      {/* Bottom 1-line engineering status bar */}
      <div
        className={`border-t px-5 py-3 text-xs font-semibold leading-relaxed ${
          isSafetyOverride
            ? 'border-rose-300 bg-rose-100/80 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
            : maxC === 5
              ? 'border-orange-300 bg-orange-100/70 text-orange-950 dark:border-orange-800 dark:bg-orange-950/35 dark:text-orange-100'
              : 'border-slate-300 bg-[#E6E2D8] text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'
        }`}
      >
        {statusLine}
      </div>
    </figure>
  );
}
