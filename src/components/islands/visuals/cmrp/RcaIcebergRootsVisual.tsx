import { useId, useState } from 'react';

interface RcaIcebergRootsVisualProps {
  lang?: 'ar' | 'en';
}

type IcebergLevel = 'all' | 'physical' | 'human' | 'latent';

export default function RcaIcebergRootsVisual({
  lang = 'ar',
}: RcaIcebergRootsVisualProps) {
  const [focus, setFocus] = useState<IcebergLevel>('all');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const skyGradId = `${uid}-sky`;
  const waterGradId = `${uid}-water`;
  const tipLightId = `${uid}-tip-light`;
  const tipDarkId = `${uid}-tip-dark`;
  const midGradId = `${uid}-mid`;
  const deepLeftId = `${uid}-deep-l`;
  const deepRightId = `${uid}-deep-r`;

  const infoMap: Record<
    IcebergLevel,
    {
      title: string;
      share: string;
      visibility: string;
      summary: string;
      examples: string[];
      verdict: string;
      accent: string;
      badgeBg: string;
    }
  > = {
    all: {
      title: isAr
        ? 'جبل الجليد للأسباب الجذرية (نموذج المستويات الثلاثة)'
        : 'The 3-Level Root Cause Iceberg',
      share: '100%',
      visibility: isAr ? 'فوق الماء وتحته' : 'Above & Below Waterline',
      summary: isAr
        ? 'ما يراه المدير لحظة التوقف هو قمة الجليد الصغيرة فقط (القطعة المكسورة). أما الكتلة الحقيقية التي تغرّق المصنع بتكرار الأعطال فتستقر تحت السطح في الإجراءات والأدوات والتدريب.'
        : 'What leadership sees on failure day is only the tiny visible tip (broken hardware). The massive mass driving repeat failures sits deep underwater in missing systems, tooling, and training.',
      examples: isAr
        ? [
            '1. مادي (فوق السطح): عمود مكسور أو محمل قافش.',
            '2. بشري (قريب من السطح): شحم خاطئ أو شد غير متوازن.',
            '3. كامن مؤسسي (القاعدة الضخمة): غياب SOP أو أداة ليزر أو سياسة شراء.',
          ]
        : [
            '1. Physical (tip): sheared shaft or seized bearing.',
            '2. Human (shallow): wrong grease or uneven torque.',
            '3. Latent (massive base): missing SOP, tool, or spares spec.',
          ],
      verdict: isAr
        ? 'اللوم يقطع القمة فقط — والإصلاح النظامي يذيب القاعدة.'
        : 'Blame chips the tip — systemic action melts the base.',
      accent: 'text-sky-800 dark:text-sky-300',
      badgeBg: 'bg-sky-100 text-sky-900 dark:bg-sky-950/60 dark:text-sky-200',
    },
    physical: {
      title: isAr ? 'السبب المادي (Physical Root)' : 'Physical Root Cause',
      share: '~10%',
      visibility: isAr ? 'مرئي فوراً فوق الماء' : 'Immediately Visible',
      summary: isAr
        ? 'يجيب عن سؤال: «ماذا انكسر؟». هو القطعة التالفة أو الأثر الميكانيكي والكهربائي الواضح للعين المجردة أو جهاز الفحص.'
        : 'Answers "What broke?". It is the tangible damaged component visible at the scene or during teardown inspection.',
      examples: isAr
        ? [
            'تآكل كرات المحمل نتيجة الاحتكاك الجاف.',
            'شرخ إجهاد في عمود الدوران.',
            'احتراق ملفات المحرك الكهربائي.',
          ]
        : [
            'Bearing raceways galled from dry friction.',
            'Fatigue crack across the pump shaft.',
            'Overheated motor stator windings.',
          ],
      verdict: isAr
        ? 'إصلاحه يعيد التشغيل اليوم فقط — ولا يمنع التكرار غداً.'
        : 'Fixing it restarts production today — but never stops repeats.',
      accent: 'text-rose-700 dark:text-rose-300',
      badgeBg:
        'bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200',
    },
    human: {
      title: isAr ? 'السبب البشري (Human Root)' : 'Human Root Cause',
      share: '~20%',
      visibility: isAr ? 'تحت السطح مباشرة' : 'Just Below Waterline',
      summary: isAr
        ? 'يجيب عن سؤال: «ما التصرف غير الصحيح الذي وقع؟». هنا يسقط كثير من المديرين في فخ العقاب واللوم بدلاً من سؤال «لماذا أمكن وقوع هذا الخطأ؟».'
        : 'Answers "Which human action or omission triggered it?". Many managers fall into the blame trap here instead of asking why the error was possible.',
      examples: isAr
        ? [
            'تخطي نقطة تشحيم مخفية خلف الغطاء.',
            'استخدام مفتاح عادي بدل مفتاح العزم.',
            'ضخ نوع شحم غير متوافق في المضخة.',
          ]
        : [
            'Skipping a concealed grease nipple.',
            'Using an open-end wrench instead of torque wrench.',
            'Pumping an incompatible grease grade.',
          ],
      verdict: isAr
        ? 'تغيير الفني أو معاقبته يبقي الفخ مفتوحاً لزميله التالي!'
        : 'Reprimanding the tech leaves the exact same trap for the next shift!',
      accent: 'text-amber-800 dark:text-amber-300',
      badgeBg:
        'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200',
    },
    latent: {
      title: isAr
        ? 'السبب الكامن المؤسسي (Latent Root)'
        : 'Latent Organizational Root',
      share: '~70%',
      visibility: isAr ? 'مخفي في الأعماق' : 'Hidden Deep Below',
      summary: isAr
        ? 'يجيب عن سؤال: «أي خلل في النظام سمح بوقوع الخطأ؟». هذا هو الهدف الذهبي لـ RCA؛ لأن تصحيحه يحمي كل الورديات وكل المعدات المماثلة.'
        : 'Answers "Which management system gap allowed the error?". This is the gold target of RCA—fixing it protects every shift and sister asset.',
      examples: isAr
        ? [
            'غياب إجراء عمل قياسي مكتوب (SOP) وقائمة تحقق.',
            'عدم توفير جهاز محاذاة بالليزر أو مفتاح عزم معتمد.',
            'نقص تدريب عملي أو غياب مواصفة قطع الغيار الأصلية.',
          ]
        : [
            'No written SOP or pre-start verification checklist.',
            'No stocked laser alignment kit or calibrated torque tool.',
            'Missing hands-on training or weak spare-parts spec.',
          ],
      verdict: isAr
        ? 'إصلاح القاعدة الكامنة يقتلع العطل من جذوره على مستوى المصنع كله.'
        : 'Fixing the latent base eliminates the failure class plant-wide.',
      accent: 'text-emerald-800 dark:text-emerald-300',
      badgeBg:
        'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200',
    },
  };

  const active = infoMap[focus];
  const dim = (target: IcebergLevel) =>
    focus === 'all' || focus === target ? 1 : 0.28;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'جبل الجليد للأسباب الجذرية: لماذا لا يوقف لوم الفني تكرار الأعطال؟'
          : 'Root Cause Iceberg: Why Blaming the Technician Never Stops Repeat Failures'}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/80 bg-[#ECE8DF] px-4 py-2.5 dark:border-slate-700/80 dark:bg-slate-900">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          {isAr ? 'الطبقة المعروضة:' : 'Active Layer:'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', isAr ? 'الكل (3 مستويات)' : 'All 3 Levels'],
              ['physical', isAr ? '1. مادي' : '1. Physical'],
              ['human', isAr ? '2. بشري' : '2. Human'],
              ['latent', isAr ? '3. كامن مؤسسي' : '3. Latent System'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFocus(key)}
              className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[11px] font-bold transition motion-reduce:transition-none ${
                focus === key
                  ? key === 'latent'
                    ? 'border-emerald-800 bg-emerald-700 text-white'
                    : key === 'human'
                      ? 'border-amber-800 bg-amber-700 text-white'
                      : key === 'physical'
                        ? 'border-rose-800 bg-rose-700 text-white'
                        : 'border-slate-800 bg-slate-800 text-white'
                  : 'border-slate-300 bg-[#F7F5F0] text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 bg-[#F7F5F0] p-4 sm:grid-cols-12 sm:p-5 dark:bg-slate-950/60">
        {/* 3D Sculpted Iceberg SVG */}
        <div className="sm:col-span-6 overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 420 310"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'جبل جليد ثلاثي الأبعاد يوضح السبب المادي والبشري والكامن المؤسسي'
                : '3D iceberg showing physical, human, and latent organizational root causes'
            }
          >
            <defs>
              <linearGradient id={skyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#dbeafe" />
                <stop offset="100%" stopColor="#f1f5f9" />
              </linearGradient>
              <linearGradient
                id={waterGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.88" />
                <stop offset="42%" stopColor="#0369a1" stopOpacity="0.94" />
                <stop offset="100%" stopColor="#082f49" />
              </linearGradient>
              <linearGradient
                id={tipLightId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fff1f2" />
                <stop offset="100%" stopColor="#fda4af" />
              </linearGradient>
              <linearGradient
                id={tipDarkId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#be123c" />
              </linearGradient>
              <linearGradient
                id={midGradId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="60%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
              <linearGradient id={deepLeftId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6ee7b7" />
                <stop offset="55%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#065f46" />
              </linearGradient>
              <linearGradient
                id={deepRightId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="60%" stopColor="#059669" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>
            </defs>

            {/* Sky & Water Regions */}
            <rect
              x="0"
              y="0"
              width="420"
              height="96"
              fill={`url(#${skyGradId})`}
            />
            <rect
              x="0"
              y="96"
              width="420"
              height="214"
              fill={`url(#${waterGradId})`}
            />

            {/* Depth grid guides inside water */}
            {[152, 224, 286].map((y) => (
              <line
                key={y}
                x1="12"
                y1={y}
                x2="408"
                y2={y}
                stroke="rgba(186,230,253,0.22)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            ))}

            {/* 1. PHYSICAL TIP (above waterline y=96) */}
            <g
              style={{
                opacity: dim('physical'),
                transition: 'opacity 250ms ease',
              }}
              className="cursor-pointer"
              onClick={() => setFocus('physical')}
            >
              <polygon
                points="178,24 142,96 184,96"
                fill={`url(#${tipLightId})`}
                stroke="#881337"
                strokeWidth="1.4"
              />
              <polygon
                points="178,24 184,96 226,96 202,52"
                fill={`url(#${tipDarkId})`}
                stroke="#881337"
                strokeWidth="1.4"
              />
              {/* Numbered pin */}
              <circle
                cx="178"
                cy="64"
                r="11"
                fill="#881337"
                stroke="#fff"
                strokeWidth="1.8"
              />
              <text
                x="178"
                y="68"
                textAnchor="middle"
                fill="#fff"
                fontSize="11"
                fontWeight="800"
                fontFamily="monospace"
              >
                1
              </text>
              <line
                x1="208"
                y1="58"
                x2="254"
                y2="46"
                stroke="#881337"
                strokeWidth="1.6"
              />
              <rect
                x="254"
                y="32"
                width="146"
                height="28"
                rx="4"
                fill="#881337"
              />
              <text
                x="327"
                y="50"
                textAnchor="middle"
                fill="#fff"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                1. PHYSICAL (~10%)
              </text>
            </g>

            {/* Waterline surface foam */}
            <path
              d="M 0 96 Q 35 90 70 96 T 140 96 T 210 96 T 280 96 T 350 96 T 420 96"
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="3"
              opacity="0.92"
            />
            <text
              x="16"
              y="88"
              fill="#0c4a6e"
              fontSize="9"
              fontWeight="700"
              fontFamily="monospace"
            >
              WATERLINE
            </text>

            {/* 2. HUMAN ROOT (just below waterline: y 96..158) */}
            <g
              style={{
                opacity: dim('human'),
                transition: 'opacity 250ms ease',
              }}
              className="cursor-pointer"
              onClick={() => setFocus('human')}
            >
              <polygon
                points="142,96 108,158 176,158 184,96"
                fill={`url(#${midGradId})`}
                stroke="#78350f"
                strokeWidth="1.4"
              />
              <polygon
                points="184,96 176,158 258,158 226,96"
                fill="#d97706"
                stroke="#78350f"
                strokeWidth="1.4"
              />
              <circle
                cx="182"
                cy="128"
                r="11"
                fill="#78350f"
                stroke="#fff"
                strokeWidth="1.8"
              />
              <text
                x="182"
                y="132"
                textAnchor="middle"
                fill="#fff"
                fontSize="11"
                fontWeight="800"
                fontFamily="monospace"
              >
                2
              </text>
              <line
                x1="242"
                y1="128"
                x2="262"
                y2="128"
                stroke="#fef3c7"
                strokeWidth="1.6"
              />
              <rect
                x="262"
                y="114"
                width="142"
                height="28"
                rx="4"
                fill="#92400e"
                stroke="#fde68a"
                strokeWidth="1"
              />
              <text
                x="333"
                y="132"
                textAnchor="middle"
                fill="#fff"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                2. HUMAN (~20%)
              </text>
            </g>

            {/* 3. LATENT ORGANIZATIONAL BASE (massive deep mass: y 158..292) */}
            <g
              style={{
                opacity: dim('latent'),
                transition: 'opacity 250ms ease',
              }}
              className="cursor-pointer"
              onClick={() => setFocus('latent')}
            >
              <polygon
                points="108,158 58,218 112,286 172,294 176,158"
                fill={`url(#${deepLeftId})`}
                stroke="#064e3b"
                strokeWidth="1.5"
              />
              <polygon
                points="176,158 172,294 246,274 282,216 258,158"
                fill={`url(#${deepRightId})`}
                stroke="#064e3b"
                strokeWidth="1.5"
              />
              {/* Facet highlight line */}
              <polyline
                points="112,218 174,234 242,212"
                fill="none"
                stroke="rgba(236,253,245,0.45)"
                strokeWidth="1.6"
              />
              <circle
                cx="174"
                cy="212"
                r="12"
                fill="#064e3b"
                stroke="#fff"
                strokeWidth="1.8"
              />
              <text
                x="174"
                y="216"
                textAnchor="middle"
                fill="#fff"
                fontSize="11"
                fontWeight="800"
                fontFamily="monospace"
              >
                3
              </text>
              {/* Short sub-tags on base facets */}
              <text
                x="172"
                y="256"
                textAnchor="middle"
                fill="#ecfdf5"
                fontSize="9"
                fontWeight="700"
                fontFamily="monospace"
              >
                SOP • TOOLING • TRAINING
              </text>
              <line
                x1="274"
                y1="210"
                x2="288"
                y2="210"
                stroke="#a7f3d0"
                strokeWidth="1.6"
              />
              <rect
                x="288"
                y="192"
                width="122"
                height="36"
                rx="4"
                fill="#065f46"
                stroke="#6ee7b7"
                strokeWidth="1"
              />
              <text
                x="349"
                y="208"
                textAnchor="middle"
                fill="#fff"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
              >
                3. LATENT
              </text>
              <text
                x="349"
                y="222"
                textAnchor="middle"
                fill="#a7f3d0"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                SYSTEM (~70%)
              </text>
            </g>
          </svg>
        </div>

        {/* Explanation Panel */}
        <div className="sm:col-span-6 flex flex-col justify-between rounded-lg border border-slate-300 bg-[#FBF9F4] p-4 dark:border-slate-700 dark:bg-slate-900/90">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded px-2 py-0.5 text-[10px] font-bold ${active.badgeBg}`}
              >
                {active.visibility}
              </span>
              <span
                dir="ltr"
                className="rounded border border-slate-600 bg-[#0f172a] px-2.5 py-0.5 font-mono text-xs font-bold text-slate-100"
              >
                {active.share}
              </span>
            </div>

            <h4 className={`mt-2.5 text-base font-extrabold ${active.accent}`}>
              {active.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {active.summary}
            </p>

            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              {active.examples.map((ex) => (
                <li
                  key={ex}
                  className="rounded-md border border-slate-300/80 bg-[#EFECE4] px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800/70"
                >
                  {ex}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 rounded-md border border-slate-600 bg-[#0f172a] px-3.5 py-2.5 text-xs font-bold text-slate-200">
            {active.verdict}
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'النسب تقريبية للتوضيح المفاهيمي لنموذج المستويات الثلاثة (Okes / Latino) لإظهار أين يكمن التأثير الحقيقي للتحقيق.'
          : 'Illustrative conceptual proportions of the 3-level model (Okes / Latino) showing where permanent leverage actually lives.'}
      </figcaption>
    </figure>
  );
}
