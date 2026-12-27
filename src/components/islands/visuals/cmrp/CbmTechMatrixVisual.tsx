import { useState } from 'react';

interface CbmTechMatrixVisualProps {
  lang?: 'ar' | 'en';
}

interface TechEntry {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  earliness: number; // 0 (Point P) -> 100 (Point F)
  leadAr: string;
  leadEn: string;
  costAr: string;
  costEn: string;
  color: string;
  bestForAr: string;
  bestForEn: string;
  assetsAr: string;
  assetsEn: string;
  trapAr: string;
  trapEn: string;
}

const TECHS: TechEntry[] = [
  {
    id: 'ultrasound',
    code: 'UT',
    nameAr: 'الموجات فوق الصوتية',
    nameEn: 'Ultrasound',
    earliness: 12,
    leadAr: 'شهور إلى أسابيع',
    leadEn: 'Months to weeks',
    costAr: 'منخفض (1×)',
    costEn: 'Low (1×)',
    color: '#0284c7',
    bestForAr:
      'احتكاك المحامل المبكر، نقص التزييت، تسرب الهواء والغاز، تفريغ كهربائي جزئي (Corona).',
    bestForEn:
      'Early bearing friction, lubrication starvation, air/steam leaks, electrical corona.',
    assetsAr: 'محامل 6312، صمامات، مصائد بخار، قواطع كهربائية',
    assetsEn: 'Bearings 6312, valves, steam traps, switchgear',
    trapAr:
      'لا يعطي تشخيصاً طيفياً لترددات التروس مثل تحليل الاهتزازات، لذا يتكاملان معاً.',
    trapEn:
      'Does not replace FFT frequency spectra for diagnosing exact gear/shaft fault types.',
  },
  {
    id: 'oil',
    code: 'OA',
    nameAr: 'تحليل الزيوت والبرادة',
    nameEn: 'Oil Analysis / Tribology',
    earliness: 26,
    leadAr: 'شهور إلى أسابيع',
    leadEn: 'Months to weeks',
    costAr: 'منخفض–متوسط (2–5×)',
    costEn: 'Low–Mid (2–5×)',
    color: '#059669',
    bestForAr:
      'تآكل التروس الدقيق (Fe/Cu)، تدهور اللزوجة، تلوث الزيت بالماء أو الغبار.',
    bestForEn:
      'Fine gear wear debris (Fe/Cu), viscosity breakdown, water/dust contamination.',
    assetsAr: 'صناديق التروس، الأنظمة الهيدروليكية، التوربينات، الضواغط',
    assetsEn: 'Gearboxes, hydraulic systems, turbines, compressors',
    trapAr:
      'أخذ العينة من قاع الخزان الراكد يضلل التحليل؛ يجب السحب من مسار سريان نشط.',
    trapEn:
      'Sampling stagnant bottom sludge skews results; always pull from an active flow line.',
  },
  {
    id: 'vibration',
    code: 'VA',
    nameAr: 'تحليل الاهتزازات',
    nameEn: 'Vibration Analysis',
    earliness: 36,
    leadAr: 'أسابيع إلى شهور',
    leadEn: 'Weeks to months',
    costAr: 'متوسط (2–3×)',
    costEn: 'Medium (2–3×)',
    color: '#1482DB',
    bestForAr:
      'عدم الاتزان، عدم المحاذاة، التراخي الميكانيكي، عيوب المحامل والتروس (FFT).',
    bestForEn:
      'Unbalance, misalignment, looseness, bearing/gear mesh defects (FFT).',
    assetsAr: 'مضخات، مراوح، محركات، ضواغط دوّارة',
    assetsEn: 'Pumps, fans, motors, rotating compressors',
    trapAr:
      'يحتاج إلى تثبيت نقاط قياس مرجعية موحدة ومقارنة القراءات بخط أساس (Baseline).',
    trapEn:
      'Requires repeatable marked sensor pads and baseline trend comparisons.',
  },
  {
    id: 'mcsa',
    code: 'MCSA',
    nameAr: 'تحليل تيار المحرك',
    nameEn: 'Motor Current (MCSA)',
    earliness: 44,
    leadAr: 'أسابيع',
    leadEn: 'Weeks',
    costAr: 'متوسط (3–5×)',
    costEn: 'Medium (3–5×)',
    color: '#7c3aed',
    bestForAr:
      'كسر قضبان العضو الدوّار (Rotor Bars)، عدم تماثل الفجوة الهوائية، مشاكل الحمل الكهربائي.',
    bestForEn:
      'Broken rotor bars, air-gap eccentricity, stator/load electrical faults.',
    assetsAr: 'محركات الجهد المتوسط والغاطسة والمناطق المغلقة',
    assetsEn: 'MV motors, submersible pumps, inaccessible drives',
    trapAr:
      'ممتاز للأعطال الكهربائية الداخلية لكنه أقل حساسية لعيوب الشحم المبكرة من Ultrasound.',
    trapEn:
      'Excels at internal rotor/stator faults, less sensitive to early bearing lubrication.',
  },
  {
    id: 'thermography',
    code: 'IR',
    nameAr: 'التصوير الحراري',
    nameEn: 'IR Thermography',
    earliness: 68,
    leadAr: 'أيام إلى ساعات',
    leadEn: 'Days to hours',
    costAr: 'مرتفع (10×)',
    costEn: 'Late / High (10×)',
    color: '#d97706',
    bestForAr:
      'وصلات كهربائية مرتخية، نقاط ساخنة بالمحامل، تلف عزل حراري للأفران والمواسير.',
    bestForEn:
      'Loose electrical lugs, hot bearing housings, refractory/insulation breakdown.',
    assetsAr: 'لوحات التوزيع، المحولات، المحامل، الأفران',
    assetsEn: 'Switchgear, transformers, bearings, furnaces',
    trapAr:
      'في الأجزاء الميكانيكية يظهر الخلل حرارياً متأخراً مقارنة بالصوت والاهتزاز.',
    trapEn:
      'For rotating bearings, visible heat appears much later than ultrasound or vibration.',
  },
  {
    id: 'human',
    code: 'HS',
    nameAr: 'الحواس البشرية',
    nameEn: 'Human Senses',
    earliness: 92,
    leadAr: 'ساعات إلى دقائق',
    leadEn: 'Hours to minutes',
    costAr: 'باهظ جداً (25–40×)',
    costEn: 'Very High (25–40×)',
    color: '#dc2626',
    bestForAr:
      'ضوضاء طحن عالية، رائحة احتراق، تسرب واضح، دخان أو سخونة ملموسة.',
    bestForEn:
      'Loud grinding noise, burnt odor, visible leaks, smoke, hot casing.',
    assetsAr: 'آخر خط إنذار قبل النقطة F لكل المعدات',
    assetsEn: 'Last warning line before Point F on all assets',
    trapAr:
      'الاعتماد عليها كخطة صيانة أساسية يعني إدارة المصنع بنمط الطوارئ المكلف.',
    trapEn:
      'Relying on senses as primary CBM guarantees reactive firefighting and high cost.',
  },
];

export default function CbmTechMatrixVisual({
  lang = 'ar',
}: CbmTechMatrixVisualProps) {
  const [activeId, setActiveId] = useState<string>('ultrasound');
  const isAr = lang === 'ar';
  const active = TECHS.find((t) => t.id === activeId) ?? TECHS[0];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: اختيار تقنية الكشف المناسبة وفق موقعها على منحنى P-F ونوع العطل المستهدف.'
          : 'Learning objective: Select the right CBM/PdM technology by matching its P-F earliness with the target failure mode.'}
      </div>

      <div className="grid gap-4 p-5 lg:grid-cols-12">
        {/* Heatmap / Earliness Explorer Rows */}
        <div className="space-y-2 lg:col-span-7">
          <div className="flex items-center justify-between px-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>{isAr ? 'التقنية' : 'Technology'}</span>
            <span dir="ltr">P (Early) ──────► F (Late)</span>
          </div>

          {TECHS.map((t) => {
            const isSel = t.id === activeId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveId(t.id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-start transition motion-reduce:transition-none ${
                  isSel
                    ? 'border-slate-900 bg-white shadow-sm dark:border-sky-400 dark:bg-slate-800'
                    : 'border-slate-300/90 bg-[#F7F5F0] hover:bg-white dark:border-slate-700 dark:bg-slate-950/40 dark:hover:bg-slate-800/70'
                }`}
              >
                <span
                  className="flex h-7 w-11 shrink-0 items-center justify-center rounded font-mono text-[10px] font-extrabold text-white"
                  style={{ backgroundColor: t.color }}
                >
                  {t.code}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="truncate">
                      {isAr ? t.nameAr : t.nameEn}
                    </span>
                    <span
                      dir="ltr"
                      className="shrink-0 font-mono text-[10px]"
                      style={{ color: t.color }}
                    >
                      {isAr ? t.costAr : t.costEn}
                    </span>
                  </div>
                  {/* P-F horizontal position bar */}
                  <div className="relative mt-1.5 h-2 w-full rounded-full bg-gradient-to-r from-sky-200 via-amber-200 to-rose-300 dark:from-sky-900/60 dark:via-amber-900/50 dark:to-rose-900/60">
                    <span
                      className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                      style={{
                        left: `${t.earliness}%`,
                        backgroundColor: t.color,
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Technology Inspector Card */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-300 bg-[#F7F5F0] p-4 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="rounded px-2 py-0.5 font-mono text-xs font-extrabold text-white"
                style={{ backgroundColor: active.color }}
              >
                {active.code}
              </span>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {isAr ? active.nameAr : active.nameEn}
              </h4>
            </div>

            <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
              <div className="rounded-md border border-slate-200 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900">
                <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  {isAr
                    ? 'أفضل أنماط الفشل التي ترصدها'
                    : 'Best Failure Modes Detected'}
                </div>
                <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">
                  {isAr ? active.bestForAr : active.bestForEn}
                </p>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900">
                <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  {isAr ? 'أبرز المعدات المستهدفة' : 'Primary Target Assets'}
                </div>
                <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">
                  {isAr ? active.assetsAr : active.assetsEn}
                </p>
              </div>

              <div
                className="rounded-md border-s-4 bg-white p-2.5 dark:bg-slate-900"
                style={{ borderInlineStartColor: active.color }}
              >
                <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  {isAr
                    ? 'ملاحظة فنية / فخ شائع'
                    : 'Field Limitation / Exam Trap'}
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  {isAr ? active.trapAr : active.trapEn}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#0f172a] p-3 text-center text-white">
            <div>
              <div className="text-[9.5px] text-slate-400">
                {isAr ? 'المهلة الزمنية' : 'Lead Time'}
              </div>
              <div className="mt-0.5 text-xs font-bold text-sky-400">
                {isAr ? active.leadAr : active.leadEn}
              </div>
            </div>
            <div>
              <div className="text-[9.5px] text-slate-400">
                {isAr ? 'مستوى التكلفة' : 'Cost Level'}
              </div>
              <div
                className="mt-0.5 text-xs font-bold"
                style={{ color: active.color }}
              >
                {isAr ? active.costAr : active.costEn}
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
