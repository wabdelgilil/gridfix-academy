import { useId, useState } from 'react';

interface TocFiveStepsVisualProps {
  lang?: 'ar' | 'en';
}

interface StepSpec {
  id: number;
  labelAr: string;
  labelEn: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  rates: [number, number, number, number];
  constraintIdx: number;
  wipLevel: 'high' | 'medium' | 'low';
  actionNoteAr: string;
  actionNoteEn: string;
}

const STEPS: StepSpec[] = [
  {
    id: 1,
    labelAr: '1. حدّد',
    labelEn: '1. Identify',
    titleAr: 'تحديد نقطة الاختناق الحقيقية في الخط',
    titleEn: 'Identify the Single System Constraint',
    descAr:
      'نمسح الخط كاملاً فنجد طابور زجاجات دائماً أمام محطة التعبئة (80/دقيقة). هي أضعف حلقة تحكم مبيعات المصنع بأكمله.',
    descEn:
      'Scanning the line reveals a standing WIP queue right before Filling (80 bpm). That single station governs plant-wide revenue.',
    rates: [120, 80, 110, 130],
    constraintIdx: 1,
    wipLevel: 'high',
    actionNoteAr: 'القيد المرصود: التعبئة (80 زجاجة/دقيقة)',
    actionNoteEn: 'Detected Constraint: Filling (80 bpm)',
  },
  {
    id: 2,
    labelAr: '2. استغل',
    labelEn: '2. Exploit',
    titleAr: 'استغلال القيد لأقصى طاقة دون استثمار رأسمالي ضخم',
    titleEn: 'Exploit the Constraint Before Spending Capital',
    descAr:
      'منعنا توقف التعبئة وقت تبديل الورديات والاستراحات، وحميناها بصيانة تنبؤية مركزة؛ فارتفعت طاقتها الفعلية من 80 إلى 95/دقيقة.',
    descEn:
      'Eliminating meal/shift breaks, streamlining changeovers, and applying targeted CBM lift effective Filling output from 80 to 95 bpm with minimal capex.',
    rates: [120, 95, 110, 130],
    constraintIdx: 1,
    wipLevel: 'medium',
    actionNoteAr: 'مكسب سريع: +15 زجاجة/دقيقة دون شراء آلات',
    actionNoteEn: 'Quick Win: +15 bpm without buying new machines',
  },
  {
    id: 3,
    labelAr: '3. أخضع',
    labelEn: '3. Subordinate',
    titleAr: 'إخضاع بقية المحطات لإيقاع نقطة الاختناق',
    titleEn: 'Subordinate Every Non-Constraint to the Drum',
    descAr:
      'ضبطنا سرعة الغسيل عند 95/دقيقة بدلاً من 120؛ فاختفى التكدس العشوائي في الممرات وتحولت السيولة المجمدة إلى تدفق سلس.',
    descEn:
      'Throttling Washing from 120 down to 95 bpm stops upstream WIP flooding, clearing plant aisles and freeing working capital.',
    rates: [95, 95, 110, 130],
    constraintIdx: 1,
    wipLevel: 'low',
    actionNoteAr: 'توازن كامل: اختفاء التكدس وحماية التدفق',
    actionNoteEn: 'Balanced Flow: Zero Excess WIP Buildup',
  },
  {
    id: 4,
    labelAr: '4. ارفع',
    labelEn: '4. Elevate',
    titleAr: 'الاستثمار الهندسي لكسر القيد الحالي',
    titleEn: 'Elevate the Constraint Through Targeted Capital',
    descAr:
      'بعد استنفاد الاستغلال والإخضاع، أضفنا فوهة تعبئة موازية ومحرّك سيرفو؛ فقفزت طاقة التعبئة من 95 إلى 150 زجاجة/دقيقة.',
    descEn:
      'Only after exploiting and subordinating do we invest in a parallel filling head and servo drive, lifting Filling from 95 to 150 bpm.',
    rates: [120, 150, 110, 130],
    constraintIdx: 2,
    wipLevel: 'low',
    actionNoteAr: 'انكسر قيد التعبئة (150) — انتبه للمحطة التالية!',
    actionNoteEn: 'Filling broken (150) — watch the next station!',
  },
  {
    id: 5,
    labelAr: '5. كرّر',
    labelEn: '5. Repeat',
    titleAr: 'كسر الجمود والانتقال إلى القيد الجديد',
    titleEn: 'Repeat the Cycle & Guard Against Inertia',
    descAr:
      'بمجرد رفع التعبئة إلى 150/دقيقة، انتقل الاختناق فوراً إلى محطة التغطية (110/دقيقة). نعيد توجيه الصيانة والأولويات إليها الآن.',
    descEn:
      'With Filling at 150 bpm, Capping (110 bpm) immediately becomes the new system constraint. Reliability priorities shift right away to prevent inertia.',
    rates: [120, 150, 110, 130],
    constraintIdx: 2,
    wipLevel: 'medium',
    actionNoteAr: 'القيد الجديد: التغطية (110 زجاجة/دقيقة)',
    actionNoteEn: 'New Constraint: Capping (110 bpm)',
  },
];

const STATION_NAMES_AR = ['الغسيل', 'التعبئة', 'التغطية', 'التغليف'];
const STATION_NAMES_EN = ['Wash', 'Fill', 'Cap', 'Pack'];

export default function TocFiveStepsVisual({
  lang = 'ar',
}: TocFiveStepsVisualProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const isAr = lang === 'ar';
  const step = STEPS[stepIdx];
  const throughput = Math.min(...step.rates);

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الشكل 3.1.C — خطوات التركيز الخمس لغولدرات: كيف يتحرك الاختناق داخل المصنع مع كل خطوة؟'
          : 'Figure 3.1.C — Goldratt’s Five Focusing Steps: Live Constraint Migration Across the Line'}
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* Step selector pills */}
        <div className="mb-4 flex flex-wrap gap-2">
          {STEPS.map((s, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                  active
                    ? 'border-amber-700 bg-amber-600 text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {isAr ? s.labelAr : s.labelEn}
              </button>
            );
          })}
        </div>

        {/* Bar chart SVG showing line profile */}
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 800 264"
            className="mx-auto block h-auto w-full min-w-[620px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'رسم بياني تفاعلي يوضح سرعة كل محطة في الخط وانتقال نقطة الاختناق'
                : 'Interactive chart showing each station rate and how the constraint shifts'
            }
          >
            <defs>
              <pattern
                id={gridId}
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#94a3b8"
                  strokeOpacity="0.16"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>

            <rect
              x="0"
              y="0"
              width="800"
              height="264"
              fill={`url(#${gridId})`}
            />

            {/* Throughput horizontal ceiling line */}
            <line
              x1="64"
              y1={216 - throughput * 1.15}
              x2="740"
              y2={216 - throughput * 1.15}
              stroke="#b45309"
              strokeWidth="2"
              strokeDasharray="8 5"
            />
            <rect
              x="560"
              y={192 - throughput * 1.15}
              width="178"
              height="20"
              rx="4"
              fill="#fef3c7"
              stroke="#b45309"
              strokeWidth="1.2"
            />
            <text
              x="649"
              y={206 - throughput * 1.15}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#78350f"
              style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
            >
              {isAr
                ? `سقف الإنتاج: ${throughput}/د`
                : `Line Output: ${throughput} bpm`}
            </text>

            {/* Y-axis baseline */}
            <line
              x1="64"
              y1="28"
              x2="64"
              y2="216"
              stroke="#334155"
              strokeWidth="2"
            />
            <line
              x1="64"
              y1="216"
              x2="744"
              y2="216"
              stroke="#334155"
              strokeWidth="2"
            />
            {[40, 80, 120, 160].map((tick) => {
              const ty = 216 - tick * 1.15;
              return (
                <g key={tick}>
                  <line
                    x1="58"
                    y1={ty}
                    x2="64"
                    y2={ty}
                    stroke="#334155"
                    strokeWidth="1.5"
                  />
                  <text
                    x="52"
                    y={ty + 4}
                    textAnchor="end"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#475569"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Four Station Capacity Bars */}
            {step.rates.map((rate, idx) => {
              const barW = 104;
              const bx = 112 + idx * 156;
              const barH = rate * 1.15;
              const by = 216 - barH;
              const isConstraint = idx === step.constraintIdx;
              return (
                <g key={idx}>
                  <rect
                    x={bx}
                    y={by}
                    width={barW}
                    height={barH}
                    rx="6"
                    fill={isConstraint ? '#d97706' : '#0284c7'}
                    stroke="#0f172a"
                    strokeWidth="2"
                    style={{ transition: 'all 320ms ease' }}
                  />
                  {/* Rate readout inside bar top */}
                  <text
                    x={bx + barW / 2}
                    y={by + 20}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    {rate} bpm
                  </text>
                  {/* Constraint badge above bar */}
                  {isConstraint && (
                    <g>
                      <rect
                        x={bx + 8}
                        y={Math.max(10, by - 26)}
                        width={barW - 16}
                        height="20"
                        rx="4"
                        fill="#78350f"
                      />
                      <text
                        x={bx + barW / 2}
                        y={Math.max(24, by - 12)}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="800"
                        fill="#fef3c7"
                        style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
                      >
                        {isAr ? 'القيد الحاكم' : 'CONSTRAINT'}
                      </text>
                    </g>
                  )}
                  {/* Numbered pin below axis + Arabic/EN short name */}
                  <text
                    x={bx + barW / 2}
                    y="238"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#1e293b"
                    style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
                  >
                    {isAr ? STATION_NAMES_AR[idx] : STATION_NAMES_EN[idx]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active step explanation card */}
        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center rounded-lg border border-slate-300 bg-white/90 p-4 dark:border-slate-700 dark:bg-slate-900">
          <div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              {isAr ? step.titleAr : step.titleEn}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {isAr ? step.descAr : step.descEn}
            </p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-center text-slate-100 sm:min-w-[180px]">
            <div className="text-[10.5px] font-semibold text-slate-400">
              {isAr ? 'صافي مخرجات الخط' : 'Line Throughput'}
            </div>
            <div className="mt-0.5 font-mono text-2xl font-extrabold text-amber-400">
              {throughput}{' '}
              <span className="text-xs font-normal text-slate-300">bpm</span>
            </div>
            <div className="mt-1 text-[10.5px] font-semibold text-emerald-400">
              {isAr ? step.actionNoteAr : step.actionNoteEn}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'المصدر: خطوات التركيز الخمس لنظرية القيود (Goldratt, The Goal). لاحظ كيف ينتقل القيد من التعبئة (80←95←150) إلى التغطية (110).'
          : 'Source: Goldratt’s Five Focusing Steps (The Goal). Observe how breaking Filling (80→95→150) shifts the constraint straight to Capping (110).'}
      </figcaption>
    </figure>
  );
}
