import { useState } from 'react';

interface CriticalityMatrixProps {
  lang?: 'ar' | 'en';
}

type DimensionKey = 'ehs' | 'operations' | 'cost' | 'reputation';

const PROBABILITY_LABELS = {
  ar: ['نادر جداً', 'غير محتمل', 'محتمل', 'مرتفع', 'مستمر ومتكرر'],
  en: ['Very Rare', 'Unlikely', 'Possible', 'Likely', 'Frequent'],
};

const PROBABILITY_HINTS = {
  ar: [
    'أقل من مرة كل 5 إلى 10 سنوات',
    'مرة كل 2 إلى 5 سنوات',
    'مرة سنوياً',
    'مرة كل بضعة أشهر',
    'يتكرر شهرياً أو أسبوعياً',
  ],
  en: [
    'Less than once in 5–10 years',
    'Once every 2–5 years',
    'Roughly once per year',
    'Once every few months',
    'Monthly or weekly',
  ],
};

const CONSEQUENCE_LABELS = {
  ar: ['ضئيل', 'بسيط', 'متوسط', 'كبير وحرج', 'كارثي'],
  en: ['Negligible', 'Minor', 'Moderate', 'Major', 'Catastrophic'],
};

const CONSEQUENCE_HINTS = {
  ar: [
    'لا توقف للإنتاج ولا أثر على السلامة',
    'توقف جزئي محدود وتكلفة إصلاح منخفضة',
    'توقف خط لعدة ساعات وتكلفة متوسطة',
    'توقف خط كامل لأيام وتكلفة إصلاح باهظة',
    'خسائر بشرية أو حريق كبير أو إغلاق المنشأة',
  ],
  en: [
    'No stoppage and zero safety impact',
    'Minor partial slowdown, low repair cost',
    'Line stopped for hours, moderate cost',
    'Full line down for days, heavy cost',
    'Fatalities, major fire, or plant shutdown',
  ],
};

const DIMENSIONS: Record<
  DimensionKey,
  { ar: string; en: string; overrideAr: string; overrideEn: string }
> = {
  ehs: {
    ar: 'السلامة والبيئة (EHS)',
    en: 'EHS (Safety & Environment)',
    overrideAr: 'أولوية قصوى غير قابلة للتفاوض — المستوى 5 يفرض فئة A تلقائياً.',
    overrideEn:
      'Non-negotiable priority — level 5 forces Tier A automatically.',
  },
  operations: {
    ar: 'الإنتاج والعمليات',
    en: 'Operations & Production',
    overrideAr: 'يُقيّم بناءً على توقف الخط ووجود بديل احتياطي (Redundancy).',
    overrideEn: 'Scored by line stoppage duration and installed redundancy.',
  },
  cost: {
    ar: 'تكلفة الإصلاح المباشرة',
    en: 'Direct Repair Cost',
    overrideAr: 'يشمل قطع الغيار والعمالة والمعدات التخصصية والرافعات.',
    overrideEn: 'Includes spare parts, labor, and specialized contractors.',
  },
  reputation: {
    ar: 'العملاء والسمعة',
    en: 'Customers & Reputation',
    overrideAr: 'يشمل غرامات تأخير التسليم وخسارة الجودة والعقود.',
    overrideEn:
      'Covers late delivery penalties, quality losses, and contracts.',
  },
};

function getTier(probability: number, consequence: number): 'A' | 'B' | 'C' {
  const score = probability * consequence;
  // Non-negotiable rule: catastrophic consequence (5) always classifies as Tier A
  if (consequence === 5 || score >= 15) return 'A';
  if (score >= 6 || consequence >= 3) return 'B';
  return 'C';
}

function classify(
  probability: number,
  consequence: number,
  isAr: boolean,
  dimension: DimensionKey
) {
  const tier = getTier(probability, consequence);
  const ehsOverride = consequence === 5 && probability * consequence < 15;

  if (tier === 'A') {
    return {
      assetClass: 'A' as const,
      title: isAr ? 'فئة A: أصل حرج للغاية' : 'Tier A: Highly Critical Asset',
      bg: 'bg-rose-50 dark:bg-rose-950/35',
      text: 'text-rose-900 dark:text-rose-100',
      ring: 'ring-rose-500',
      strategy: isAr
        ? 'صيانة تنبؤية مشروطة متقدمة (CBM): اهتزازات وزيوت وحرارة مستمرة، مع دراسة إضافة نظام بديل (Redundancy) وتطبيق الصيانة الدقيقة.'
        : 'Advanced Condition-Based Maintenance (CBM): continuous vibration, oil, and thermal monitoring, plus precision maintenance and redundancy review.',
      spares: isAr
        ? 'قطع غيار تأمينية مخصصة محجوزة في المستودع (Insurance Spares) مع مراقبة صلاحية التخزين.'
        : 'Dedicated Insurance Spares reserved in the storeroom with shelf-life preservation checks.',
      note: ehsOverride
        ? isAr
          ? dimension === 'ehs'
            ? 'تم تفعيل قاعدة السلامة القاطعة: رغم انخفاض الاحتمالية، شدة العواقب 5 فرضت فئة A تلقائياً.'
            : 'شدة العواقب 5 فرضت فئة A تلقائياً مهما كانت ندرة الاحتمالية.'
          : dimension === 'ehs'
            ? 'Safety Override Active: despite low probability, consequence level 5 forced Tier A automatically.'
            : 'Consequence level 5 forced Tier A automatically regardless of low probability.'
        : isAr
          ? 'درجة الخطر مرتفعة (≥ 15) وتتطلب حماية قصوى ومراقبة مستمرة.'
          : 'Risk score is elevated (≥ 15) and demands peak protection and monitoring.',
    };
  }

  if (tier === 'C') {
    return {
      assetClass: 'C' as const,
      title: isAr ? 'فئة C: أصل غير حرج' : 'Tier C: Non-Critical Asset',
      bg: 'bg-emerald-50 dark:bg-emerald-950/30',
      text: 'text-emerald-900 dark:text-emerald-100',
      ring: 'ring-emerald-500',
      strategy: isAr
        ? 'مرشح مثالي للتشغيل حتى العطل (Run to Failure) كقرار هندسي واعٍ، أو فحص بصري بسيط بتكلفة لا تذكر.'
        : 'Prime candidate for deliberate Run-to-Failure (RTF) or low-cost basic visual rounds.',
      spares: isAr
        ? 'لا يُجمَّد رأس المال في التخزين — الشراء عند الطلب من السوق المحلي (Free Stock / JIT).'
        : 'Do not freeze working capital on shelves — purchase on demand locally (Free Stock / JIT).',
      note: isAr
        ? 'توجيه ميزانية الصيانة التنبؤية هنا يهدر موارد المصنع دون عائد حقيقي.'
        : 'Spending heavy CBM budgets on Tier C wastes resources with negligible return.',
    };
  }

  return {
    assetClass: 'B' as const,
    title: isAr ? 'فئة B: أصل أساسي متوسط الحرجية' : 'Tier B: Essential Asset',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    text: 'text-amber-900 dark:text-amber-100',
    ring: 'ring-amber-500',
    strategy: isAr
      ? 'صيانة وقائية دورية (PM) مع تشحيم منتظم وفحص اهتزازات محمول شهرياً، وتدخل مشروط عند توفر المؤشرات.'
      : 'Periodic Preventive Maintenance (PM) with structured lubrication and monthly portable vibration routes.',
    spares: isAr
      ? 'مخزون قياسي بنظام الحد الأدنى والأعلى (Min/Max) مع استعواض دوري.'
      : 'Standard Min/Max stock policy with scheduled replenishment.',
    note: isAr
      ? 'تأثير متوسط على العمليات — يمكن تخفيضه أكثر إذا أُضيف بديل احتياطي جاهز.'
      : 'Moderate operational impact — can drop further if backed up by installed redundancy.',
  };
}

function cellStyle(probability: number, consequence: number) {
  const tier = getTier(probability, consequence);
  if (tier === 'A') {
    return 'bg-rose-100 text-rose-900 hover:bg-rose-200 dark:bg-rose-900/50 dark:text-rose-100 dark:hover:bg-rose-800/60';
  }
  if (tier === 'B') {
    return 'bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-900/45 dark:text-amber-100 dark:hover:bg-amber-800/55';
  }
  return 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-100 dark:hover:bg-emerald-800/50';
}

export default function CriticalityMatrix({
  lang = 'ar',
}: CriticalityMatrixProps) {
  const [probability, setProbability] = useState(3);
  const [consequence, setConsequence] = useState(4);
  const [dimension, setDimension] = useState<DimensionKey>('ehs');
  const isAr = lang === 'ar';

  const score = probability * consequence;
  const r = classify(probability, consequence, isAr, dimension);
  const pLabels = isAr ? PROBABILITY_LABELS.ar : PROBABILITY_LABELS.en;
  const pHints = isAr ? PROBABILITY_HINTS.ar : PROBABILITY_HINTS.en;
  const cLabels = isAr ? CONSEQUENCE_LABELS.ar : CONSEQUENCE_LABELS.en;
  const cHints = isAr ? CONSEQUENCE_HINTS.ar : CONSEQUENCE_HINTS.en;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="card my-6 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] shadow-sm dark:border-slate-700 dark:bg-slate-900"
    >
      {/* Single learning objective banner */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: قيّم أي أصل على مصفوفة 5×5 واختبر كيف تفرض عواقب المستوى 5 فئة A حتى لو كانت الاحتمالية 1.'
          : 'Learning objective: Score any asset on the 5×5 matrix and test how consequence level 5 forces Tier A even at probability 1.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Dimension selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
            {isAr ? 'محور العواقب:' : 'Consequence dimension:'}
          </span>
          {(['ehs', 'operations', 'cost', 'reputation'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setDimension(key)}
              className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
                dimension === key
                  ? 'border-brand-600 bg-brand-600 text-white dark:border-sky-500 dark:bg-sky-600'
                  : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {isAr ? DIMENSIONS[key].ar : DIMENSIONS[key].en}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400">
          {isAr
            ? DIMENSIONS[dimension].overrideAr
            : DIMENSIONS[dimension].overrideEn}
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-ink-700 dark:text-slate-200">
              {isAr ? 'احتمالية الفشل (Probability)' : 'Failure Probability'}
            </label>
            <select
              value={probability}
              onChange={(e) => setProbability(Number(e.target.value))}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            >
              {pLabels.map((label, i) => (
                <option key={label} value={i + 1}>
                  {i + 1} — {label}: {pHints[i]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-ink-700 dark:text-slate-200">
              {isAr ? 'شدة العواقب (Consequence)' : 'Consequence Severity'}
            </label>
            <select
              value={consequence}
              onChange={(e) => setConsequence(Number(e.target.value))}
              className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            >
              {cLabels.map((label, i) => (
                <option key={label} value={i + 1}>
                  {i + 1} — {label}: {cHints[i]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div dir="ltr">
          <p className="mb-2 rounded bg-slate-100 px-3 py-1.5 text-center text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {isAr
              ? 'احتمالية الفشل (أفقياً 1→5) × شدة العواقب (رأسياً 1→5) — انقر أي خلية'
              : 'Probability (horizontal 1→5) × Consequence (vertical 1→5) — click any cell'}
          </p>
          <div className="grid grid-cols-5 gap-1.5">
            {Array.from({ length: 25 }, (_, idx) => {
              const row = 4 - Math.floor(idx / 5);
              const col = (idx % 5) + 1;
              const pVal = col;
              const cVal = row + 1;
              const cellScore = pVal * cVal;
              const tier = getTier(pVal, cVal);
              const isSelected = probability === pVal && consequence === cVal;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setProbability(pVal);
                    setConsequence(cVal);
                  }}
                  className={`flex h-12 cursor-pointer flex-col items-center justify-center rounded-lg text-xs font-bold transition ${
                    isSelected
                      ? 'ring-2 ring-slate-900 ring-offset-2 dark:ring-white dark:ring-offset-slate-900'
                      : ''
                  } ${cellStyle(pVal, cVal)}`}
                  title={`P=${pVal} × C=${cVal} = ${cellScore} (Tier ${tier})`}
                >
                  <span>{cellScore}</span>
                  <span className="text-[10px] opacity-80">{tier}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-[11px] font-bold text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded bg-rose-600" />
              {isAr
                ? 'فئة A: حرج (≥15 أو عواقب 5)'
                : 'Tier A: Critical (≥15 or C=5)'}
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded bg-amber-500" />
              {isAr
                ? 'فئة B: أساسي (6–12 أو عواقب ≥3)'
                : 'Tier B: Essential (6–12 or C≥3)'}
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded bg-emerald-500" />
              {isAr
                ? 'فئة C: غير حرج (1–5 وعواقب ≤2)'
                : 'Tier C: Non-critical (1–5, C≤2)'}
            </span>
          </div>
        </div>

        <div
          className={`rounded-xl p-4 text-sm ring-2 ${r.ring} ${r.bg} ${r.text}`}
        >
          <p className="font-bold">
            {isAr ? 'درجة الخطر:' : 'Risk Score:'}{' '}
            <strong dir="ltr">{score} / 25</strong> —{' '}
            {isAr ? 'التصنيف:' : 'Classification:'} <strong>{r.title}</strong>
          </p>
          <p className="mt-2 text-xs font-normal leading-relaxed opacity-95">
            <strong>{isAr ? 'التكتيك:' : 'Tactic:'}</strong> {r.strategy}
          </p>
          <p className="mt-1 text-xs font-normal leading-relaxed opacity-95">
            <strong>{isAr ? 'قطع الغيار:' : 'Spares:'}</strong> {r.spares}
          </p>
          <p className="mt-2 border-t border-current/15 pt-2 text-xs font-semibold">
            {r.note}
          </p>
        </div>
      </div>
    </div>
  );
}
