import { useId, useState } from 'react';

interface RcmProactiveVsDefaultVisualProps {
  lang?: 'ar' | 'en';
}

type ConsequenceKey = 'hidden' | 'safety' | 'operational' | 'nonop';
type PatternKey = 'pf' | 'wearout' | 'random';

interface TaskCell {
  id: string;
  group: 'proactive' | 'default';
  codeAr: string;
  codeEn: string;
  labelAr: string;
  labelEn: string;
  status: 'recommended' | 'conditional' | 'forbidden' | 'not-applicable';
  noteAr: string;
  noteEn: string;
}

const CONSEQUENCES: {
  key: ConsequenceKey;
  ar: string;
  en: string;
  subAr: string;
  subEn: string;
}[] = [
  {
    key: 'hidden',
    ar: 'مخفي (H)',
    en: 'Hidden (H)',
    subAr: 'صمام PRV / مولد طوارئ',
    subEn: 'PRV / Standby Genset',
  },
  {
    key: 'safety',
    ar: 'سلامة وبيئة (S/E)',
    en: 'Safety / Env (S/E)',
    subAr: 'خطر إصابة أو تلوث',
    subEn: 'Injury or Spill Risk',
  },
  {
    key: 'operational',
    ar: 'تشغيلي (O)',
    en: 'Operational (O)',
    subAr: 'خسارة إنتاج وتوقف',
    subEn: 'Downtime / Output Loss',
  },
  {
    key: 'nonop',
    ar: 'غير تشغيلي (N)',
    en: 'Non-Op (N)',
    subAr: 'إصلاح مباشر فقط',
    subEn: 'Direct Repair Cost Only',
  },
];

const PATTERNS: { key: PatternKey; ar: string; en: string }[] = [
  {
    key: 'pf',
    ar: 'نافذة P-F واضحة',
    en: 'Clear P-F Interval',
  },
  {
    key: 'wearout',
    ar: 'تآكل عمر (β > 1)',
    en: 'Wear-Out (β > 1)',
  },
  {
    key: 'random',
    ar: 'عشوائي بلا إنذار (β ≤ 1)',
    en: 'Random / No P-F (β ≤ 1)',
  },
];

function evaluateTasks(c: ConsequenceKey, p: PatternKey): TaskCell[] {
  const isHidden = c === 'hidden';
  const isSafety = c === 'safety';
  const isOp = c === 'operational';
  const isNonOp = c === 'nonop';

  const cbmStatus: TaskCell['status'] =
    p === 'pf' ? (isNonOp ? 'conditional' : 'recommended') : 'not-applicable';

  const restoreStatus: TaskCell['status'] =
    p === 'wearout'
      ? isNonOp
        ? 'conditional'
        : 'recommended'
      : 'not-applicable';

  const discardStatus: TaskCell['status'] =
    p === 'wearout'
      ? isNonOp
        ? 'conditional'
        : 'recommended'
      : 'not-applicable';

  const fftStatus: TaskCell['status'] = isHidden
    ? p === 'random'
      ? 'recommended'
      : 'conditional'
    : 'not-applicable';

  const redesignStatus: TaskCell['status'] = isSafety
    ? p === 'random'
      ? 'recommended'
      : 'conditional'
    : isHidden
      ? 'conditional'
      : 'conditional';

  const rtfStatus: TaskCell['status'] = isSafety
    ? 'forbidden'
    : isHidden
      ? 'forbidden'
      : isNonOp
        ? p === 'random'
          ? 'recommended'
          : 'conditional'
        : isOp && p === 'random'
          ? 'conditional'
          : 'not-applicable';

  return [
    {
      id: 'cbm',
      group: 'proactive',
      codeAr: 'CBM',
      codeEn: 'CBM',
      labelAr: 'مشروطة بالحالة (On-Condition)',
      labelEn: 'On-Condition (CBM)',
      status: cbmStatus,
      noteAr:
        p === 'pf'
          ? isNonOp
            ? 'فعالة تقنياً لكن تُنفَّذ فقط إذا كانت أرخص من تكلفة الإصلاح.'
            : 'الخيار الأول: تعمل مع الأعطال العشوائية والمتآكلة طالما توجد فترة P-F.'
          : 'غير متاحة دون إشارة تدهور قابلة للقياس قبل الفشل الوظيفي.',
      noteEn:
        p === 'pf'
          ? isNonOp
            ? 'Technically valid, apply only if cheaper than direct repair.'
            : 'First choice: works for random or wear-out faults with a clear P-F.'
          : 'Not applicable without a measurable degradation signal before failure.',
    },
    {
      id: 'restore',
      group: 'proactive',
      codeAr: 'SR',
      codeEn: 'SR',
      labelAr: 'إصلاح / عمرة مجدولة',
      labelEn: 'Scheduled Restoration',
      status: restoreStatus,
      noteAr:
        p === 'wearout'
          ? 'فعالة فقط عند إثبات عمر تآكل واضح (β > 1) من بيانات التشغيل.'
          : 'مرفوضة هنا؛ التفكيك الدوري لعطل عشوائي يولّد وفيات رضع.',
      noteEn:
        p === 'wearout'
          ? 'Valid only when data proves a defined wear-out life (β > 1).'
          : 'Ineffective here; periodic teardown of random faults invites infant mortality.',
    },
    {
      id: 'discard',
      group: 'proactive',
      codeAr: 'SD',
      codeEn: 'SD',
      labelAr: 'استبدال مجدول (Discard)',
      labelEn: 'Scheduled Discard',
      status: discardStatus,
      noteAr:
        p === 'wearout'
          ? 'مثالية للأجزاء المستهلكة ذات العمر الثابت (فلاتر، حشوات) قبل B10.'
          : 'تُهدر عمراً متبقياً سليماً ولا ترفع الاعتمادية عند β ≤ 1.',
      noteEn:
        p === 'wearout'
          ? 'Ideal for age-limited consumables (filters, seals) replaced before B10.'
          : 'Wastes healthy remaining life and adds zero reliability when β ≤ 1.',
    },
    {
      id: 'fft',
      group: 'default',
      codeAr: 'FFT',
      codeEn: 'FFT',
      labelAr: 'اختبار اكتشاف العطل',
      labelEn: 'Failure-Finding (FFT)',
      status: fftStatus,
      noteAr: isHidden
        ? p === 'random'
          ? 'إجراء افتراضي إلزامي لجهاز الحماية الساكن وفق معادلة FFI.'
          : 'تُعتمد كخط دفاع تكميلي إذا لم تكفِ المهمة الاستباقية.'
        : 'مخصصة حصرياً للأعطال المخفية في أجهزة الحماية والاحتياط.',
      noteEn: isHidden
        ? p === 'random'
          ? 'Mandatory default proof test for dormant safety gear via FFI math.'
          : 'Used as backup verification if proactive coverage falls short.'
        : 'Reserved strictly for hidden failures in protective/standby devices.',
    },
    {
      id: 'redesign',
      group: 'default',
      codeAr: 'RD',
      codeEn: 'RD',
      labelAr: 'إعادة التصميم الهندسي',
      labelEn: 'Engineering Redesign',
      status: redesignStatus,
      noteAr: isSafety
        ? p === 'random'
          ? 'إلزامية بلا مساومة (Mandatory Redesign) عند غياب مهمة تمنع خطر السلامة.'
          : 'إلزامية إذا لم تخفض المهمة الاستباقية خطر السلامة لحد مقبول.'
        : 'اختيارية ومشروطة بعائد مالي واضح يفوق تكلفة التعديل الهندسي.',
      noteEn: isSafety
        ? p === 'random'
          ? 'Mandatory without compromise when no proactive task reduces S/E risk.'
          : 'Mandatory if proactive tasks still leave unacceptable safety risk.'
        : 'Optional and justified strictly when ROI exceeds modification cost.',
    },
    {
      id: 'rtf',
      group: 'default',
      codeAr: 'RTF',
      codeEn: 'RTF',
      labelAr: 'عدم جدولة صيانة (RTF)',
      labelEn: 'No Scheduled Maint. (RTF)',
      status: rtfStatus,
      noteAr: isSafety
        ? 'محظور تماماً! لا مساومة في الأرواح أو الكوارث البيئية.'
        : isHidden
          ? 'محظور لأجهزة السلامة المخفية لأنه يصنع فشلًا مزدوجاً.'
          : isNonOp
            ? 'قرار اقتصادي واعٍ عندما تكلف الوقاية أكثر من الإصلاح المباشر.'
            : isOp && p === 'random'
              ? 'مسموح فقط إن كانت تكلفة التعديل أعلى من خسارة التوقف.'
              : 'راجع المهام الاستباقية المجدية أولاً قبل اعتماد RTF.',
      noteEn: isSafety
        ? 'Strictly forbidden! Zero compromise on human life or environment.'
        : isHidden
          ? 'Forbidden on safety standby devices — invites multiple failure.'
          : isNonOp
            ? 'Conscious economic choice when prevention costs more than repair.'
            : isOp && p === 'random'
              ? 'Allowed only if redesign costs more than occasional downtime.'
              : 'Evaluate feasible proactive tasks first before accepting RTF.',
    },
  ];
}

export default function RcmProactiveVsDefaultVisual({
  lang = 'ar',
}: RcmProactiveVsDefaultVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const isAr = lang === 'ar';
  const [consequence, setConsequence] = useState<ConsequenceKey>('safety');
  const [pattern, setPattern] = useState<PatternKey>('random');

  const tasks = evaluateTasks(consequence, pattern);
  const proactive = tasks.filter((t) => t.group === 'proactive');
  const defaults = tasks.filter((t) => t.group === 'default');

  const badgeStyle = (status: TaskCell['status']) => {
    switch (status) {
      case 'recommended':
        return {
          card: 'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40',
          pill: 'bg-emerald-700 text-white',
          labelAr: 'معتمد',
          labelEn: 'PRIMARY',
        };
      case 'conditional':
        return {
          card: 'border-amber-400 bg-amber-50/90 dark:border-amber-600 dark:bg-amber-950/30',
          pill: 'bg-amber-600 text-white',
          labelAr: 'مشروط',
          labelEn: 'CONDITIONAL',
        };
      case 'forbidden':
        return {
          card: 'border-rose-500 bg-rose-50 dark:border-rose-600 dark:bg-rose-950/40',
          pill: 'bg-rose-700 text-white',
          labelAr: 'محظور',
          labelEn: 'FORBIDDEN',
        };
      default:
        return {
          card: 'border-slate-300 bg-white/60 opacity-75 dark:border-slate-700 dark:bg-slate-800/40',
          pill: 'bg-slate-500 text-white',
          labelAr: 'غير ملائم',
          labelEn: 'N/A',
        };
    }
  };

  const primaryTask = tasks.find((t) => t.status === 'recommended');
  const gridId = `${uid}-grid`;
  const isProactivePath = pattern === 'pf' || pattern === 'wearout';
  const activeDefaultId = !isProactivePath
    ? consequence === 'hidden'
      ? 'fft'
      : consequence === 'safety'
        ? 'redesign'
        : 'rtf'
    : null;
  const activeConsequenceLabel = isAr
    ? CONSEQUENCES.find((c) => c.key === consequence)?.ar
    : CONSEQUENCES.find((c) => c.key === consequence)?.en;
  const activePatternShort = isAr
    ? pattern === 'pf'
      ? 'نافذة P-F واضحة'
      : pattern === 'wearout'
        ? 'تآكل عمر (β > 1)'
        : 'عشوائي بلا إنذار'
    : pattern === 'pf'
      ? 'Clear P-F Window'
      : pattern === 'wearout'
        ? 'Wear-Out (β > 1)'
        : 'Random (No P-F)';
  const defaultBranchColor =
    consequence === 'safety'
      ? '#be123c'
      : consequence === 'hidden'
        ? '#0284c7'
        : '#d97706';
  const defaultBranchBg =
    consequence === 'safety'
      ? '#fff1f2'
      : consequence === 'hidden'
        ? '#f0f9ff'
        : '#fffbeb';
  const arTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  const headline = isAr
    ? primaryTask
      ? `القرار القياسي (${consequence.toUpperCase()} + ${PATTERNS.find((x) => x.key === pattern)?.ar}): ${primaryTask.labelAr}.`
      : 'لا يوجد خيار واحد تلقائي — قارن الخيارات المشروطة اقتصادياً.'
    : primaryTask
      ? `Standard Verdict (${consequence.toUpperCase()} + ${PATTERNS.find((x) => x.key === pattern)?.en}): ${primaryTask.labelEn}.`
      : 'No single mandatory choice — compare conditional options by ROI.';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Learning objective banner */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: التمييز الفوري بين المهام الاستباقية الثلاث والإجراءات الافتراضية الثلاثة وفق فئة العاقبة ونمط الفشل في معيار SAE JA1011.'
          : 'Learning objective: Distinguish the 3 proactive tasks from the 3 default actions based on consequence category and failure pattern under SAE JA1011.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Controls: Consequence + Pattern */}
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60">
            <div className="mb-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {isAr ? '1. اختر عاقبة الفشل:' : '1. Select Failure Consequence:'}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {CONSEQUENCES.map((c) => {
                const active = consequence === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setConsequence(c.key)}
                    className={`cursor-pointer rounded-md border px-2.5 py-2 text-start text-xs font-bold transition motion-reduce:transition-none ${
                      active
                        ? 'border-sky-700 bg-sky-700 text-white shadow-sm'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div>{isAr ? c.ar : c.en}</div>
                    <div
                      className={`mt-0.5 text-[10px] font-normal ${
                        active
                          ? 'text-sky-100'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isAr ? c.subAr : c.subEn}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60">
            <div className="mb-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {isAr
                ? '2. اختر نمط الفشل وإمكانية الرصد:'
                : '2. Select Failure Pattern & Detectability:'}
            </div>
            <div className="flex flex-col gap-1.5">
              {PATTERNS.map((pt) => {
                const active = pattern === pt.key;
                return (
                  <button
                    key={pt.key}
                    type="button"
                    onClick={() => setPattern(pt.key)}
                    className={`cursor-pointer rounded-md border px-3 py-2 text-start text-xs font-bold transition motion-reduce:transition-none ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white shadow-sm dark:border-sky-500 dark:bg-sky-600'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {isAr ? pt.ar : pt.en}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Crisp 2-step RCM decision-tree SVG */}
        <div className="overflow-hidden rounded-lg border border-slate-300/90 bg-[#FAF7F0] p-2.5 dark:border-slate-700 dark:bg-slate-950/60">
          <svg
            viewBox="0 0 760 236"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'شجرة قرار RCM من خطوتين: هل يمكن التنبؤ أو المنع استباقياً؟ نعم للمهام الاستباقية أو لا للإجراءات الافتراضية'
                : '2-step RCM decision tree: Can we predict or prevent it proactively? Yes to Proactive Tasks or No to Default Actions'
            }
          >
            <defs>
              <pattern
                id={gridId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(100,116,139,0.12)"
                  strokeWidth="0.6"
                />
              </pattern>
            </defs>
            <rect width="760" height="236" fill="#FAF7F0" rx="6" />
            <rect width="760" height="236" fill={`url(#${gridId})`} rx="6" />

            {/* Subtle top caption strip */}
            <text
              x="16"
              y="20"
              fill="#64748b"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
            >
              {isAr
                ? 'STEP 1 → STEP 2 // SAE JA1011 GATE'
                : 'STEP 1 → STEP 2 // SAE JA1011 DECISION TREE'}
            </text>

            {/* Step 1 Node: Consequence + Failure Pattern */}
            <rect
              x="16"
              y="72"
              width="160"
              height="92"
              rx="8"
              fill="#EFECE4"
              stroke="#475569"
              strokeWidth="1.8"
            />
            <rect x="16" y="72" width="160" height="24" rx="8" fill="#E6E2D8" />
            <rect x="16" y="88" width="160" height="8" fill="#E6E2D8" />
            <text
              x="96"
              y="88"
              textAnchor="middle"
              fill="#334155"
              fontSize="10"
              fontWeight="800"
              style={arTextStyle}
            >
              {isAr ? 'الخطوة 1: المدخلات' : 'STEP 1: INPUTS'}
            </text>
            <text
              x="96"
              y="114"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="11.5"
              fontWeight="800"
              style={arTextStyle}
            >
              {activeConsequenceLabel}
            </text>
            <line
              x1="34"
              y1="125"
              x2="158"
              y2="125"
              stroke="#cbd5e1"
              strokeWidth="1"
            />
            <text
              x="96"
              y="146"
              textAnchor="middle"
              fill="#0369a1"
              fontSize="10.5"
              fontWeight="700"
              style={arTextStyle}
            >
              {activePatternShort}
            </text>

            {/* Arrow Step 1 -> Step 2 Diamond */}
            <line
              x1="176"
              y1="118"
              x2="210"
              y2="118"
              stroke="#334155"
              strokeWidth="2.2"
            />
            <polygon points="210,113 220,118 210,123" fill="#334155" />

            {/* Step 2 Decision Diamond */}
            <polygon
              points="318,46 416,118 318,190 220,118"
              fill="#EFECE4"
              stroke="#1e293b"
              strokeWidth="2.2"
            />
            <polygon
              points="318,54 405,118 318,182 231,118"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="0.8"
              strokeDasharray="3 3"
            />
            <text
              x="318"
              y="98"
              textAnchor="middle"
              fill="#475569"
              fontSize="9.5"
              fontWeight="800"
              style={arTextStyle}
            >
              {isAr ? 'الخطوة 2' : 'STEP 2'}
            </text>
            <text
              x="318"
              y="116"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="11"
              fontWeight="800"
              style={arTextStyle}
            >
              {isAr ? 'هل يمكن التنبؤ' : 'Can we predict'}
            </text>
            <text
              x="318"
              y="132"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="11"
              fontWeight="800"
              style={arTextStyle}
            >
              {isAr ? 'أو المنع استباقياً؟' : 'or prevent it?'}
            </text>

            {/* YES Branch (top right) */}
            <path
              d="M 380 91 L 430 62 L 472 62"
              fill="none"
              stroke={isProactivePath ? '#059669' : '#cbd5e1'}
              strokeWidth={isProactivePath ? '3' : '1.8'}
              strokeDasharray={isProactivePath ? undefined : '5 4'}
            />
            <polygon
              points={
                isProactivePath
                  ? '472,56 484,62 472,68'
                  : '472,57 482,62 472,67'
              }
              fill={isProactivePath ? '#059669' : '#cbd5e1'}
            />
            <rect
              x="414"
              y="43"
              width="44"
              height="20"
              rx="10"
              fill={isProactivePath ? '#059669' : '#e2e8f0'}
            />
            <text
              x="436"
              y="56.5"
              textAnchor="middle"
              fill={isProactivePath ? '#ffffff' : '#64748b'}
              fontSize="10"
              fontWeight="800"
              style={arTextStyle}
            >
              {isAr ? 'نعم' : 'YES'}
            </text>

            {/* NO Branch (bottom right) */}
            <path
              d="M 380 145 L 430 174 L 472 174"
              fill="none"
              stroke={!isProactivePath ? defaultBranchColor : '#cbd5e1'}
              strokeWidth={!isProactivePath ? '3' : '1.8'}
              strokeDasharray={!isProactivePath ? undefined : '5 4'}
            />
            <polygon
              points={
                !isProactivePath
                  ? '472,168 484,174 472,180'
                  : '472,169 482,174 472,179'
              }
              fill={!isProactivePath ? defaultBranchColor : '#cbd5e1'}
            />
            <rect
              x="414"
              y="173"
              width="44"
              height="20"
              rx="10"
              fill={!isProactivePath ? defaultBranchColor : '#e2e8f0'}
            />
            <text
              x="436"
              y="186.5"
              textAnchor="middle"
              fill={!isProactivePath ? '#ffffff' : '#64748b'}
              fontSize="10"
              fontWeight="800"
              style={arTextStyle}
            >
              {isAr ? 'لا' : 'NO'}
            </text>

            {/* Outcome A: Proactive Box */}
            <g opacity={isProactivePath ? 1 : 0.48}>
              <rect
                x="484"
                y="22"
                width="260"
                height="84"
                rx="8"
                fill={isProactivePath ? '#ecfdf5' : '#EFECE4'}
                stroke={isProactivePath ? '#059669' : '#94a3b8'}
                strokeWidth={isProactivePath ? '2.2' : '1.4'}
              />
              <text
                x="614"
                y="43"
                textAnchor="middle"
                fill={isProactivePath ? '#065f46' : '#475569'}
                fontSize="11.5"
                fontWeight="800"
                style={arTextStyle}
              >
                {isAr ? 'المهام الاستباقية (Proactive)' : 'Proactive Tasks'}
              </text>
              {/* Sub-chips: CBM, PM, Redesign */}
              <rect
                x="498"
                y="56"
                width="74"
                height="36"
                rx="6"
                fill={
                  isProactivePath && pattern === 'pf' ? '#047857' : '#ffffff'
                }
                stroke={
                  isProactivePath && pattern === 'pf' ? '#047857' : '#94a3b8'
                }
                strokeWidth="1.2"
              />
              <text
                x="535"
                y="72"
                textAnchor="middle"
                fill={
                  isProactivePath && pattern === 'pf' ? '#ffffff' : '#0f172a'
                }
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="800"
              >
                CBM
              </text>
              <text
                x="535"
                y="85"
                textAnchor="middle"
                fill={
                  isProactivePath && pattern === 'pf' ? '#d1fae5' : '#64748b'
                }
                fontSize="9.5"
                fontWeight="600"
                style={arTextStyle}
              >
                {isAr ? 'بالحالة' : 'P-F'}
              </text>

              <rect
                x="577"
                y="56"
                width="74"
                height="36"
                rx="6"
                fill={
                  isProactivePath && pattern === 'wearout'
                    ? '#047857'
                    : '#ffffff'
                }
                stroke={
                  isProactivePath && pattern === 'wearout'
                    ? '#047857'
                    : '#94a3b8'
                }
                strokeWidth="1.2"
              />
              <text
                x="614"
                y="72"
                textAnchor="middle"
                fill={
                  isProactivePath && pattern === 'wearout'
                    ? '#ffffff'
                    : '#0f172a'
                }
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="800"
              >
                PM
              </text>
              <text
                x="614"
                y="85"
                textAnchor="middle"
                fill={
                  isProactivePath && pattern === 'wearout'
                    ? '#d1fae5'
                    : '#64748b'
                }
                fontSize="9.5"
                fontWeight="600"
                style={arTextStyle}
              >
                {isAr ? 'عمرة/بديل' : 'SR / SD'}
              </text>

              <rect
                x="656"
                y="56"
                width="74"
                height="36"
                rx="6"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="1.2"
              />
              <text
                x="693"
                y="72"
                textAnchor="middle"
                fill="#0f172a"
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="800"
              >
                RD
              </text>
              <text
                x="693"
                y="85"
                textAnchor="middle"
                fill="#64748b"
                fontSize="9.5"
                fontWeight="600"
                style={arTextStyle}
              >
                {isAr ? 'تصميم' : 'Redesign'}
              </text>
            </g>

            {/* Outcome B: Default Action Box */}
            <g opacity={!isProactivePath ? 1 : 0.48}>
              <rect
                x="484"
                y="130"
                width="260"
                height="84"
                rx="8"
                fill={!isProactivePath ? defaultBranchBg : '#EFECE4'}
                stroke={!isProactivePath ? defaultBranchColor : '#94a3b8'}
                strokeWidth={!isProactivePath ? '2.2' : '1.4'}
              />
              <text
                x="614"
                y="151"
                textAnchor="middle"
                fill={!isProactivePath ? defaultBranchColor : '#475569'}
                fontSize="11.5"
                fontWeight="800"
                style={arTextStyle}
              >
                {isAr ? 'الإجراءات الافتراضية (Default)' : 'Default Actions'}
              </text>
              {/* Sub-chips: FFT, RTF, Redesign */}
              <rect
                x="498"
                y="164"
                width="74"
                height="36"
                rx="6"
                fill={activeDefaultId === 'fft' ? '#0284c7' : '#ffffff'}
                stroke={activeDefaultId === 'fft' ? '#0284c7' : '#94a3b8'}
                strokeWidth="1.2"
              />
              <text
                x="535"
                y="180"
                textAnchor="middle"
                fill={activeDefaultId === 'fft' ? '#ffffff' : '#0f172a'}
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="800"
              >
                FFT
              </text>
              <text
                x="535"
                y="193"
                textAnchor="middle"
                fill={activeDefaultId === 'fft' ? '#e0f2fe' : '#64748b'}
                fontSize="9.5"
                fontWeight="600"
                style={arTextStyle}
              >
                {isAr ? 'اكتشاف' : 'Finding'}
              </text>

              <rect
                x="577"
                y="164"
                width="74"
                height="36"
                rx="6"
                fill={activeDefaultId === 'rtf' ? '#d97706' : '#ffffff'}
                stroke={activeDefaultId === 'rtf' ? '#d97706' : '#94a3b8'}
                strokeWidth="1.2"
              />
              <text
                x="614"
                y="180"
                textAnchor="middle"
                fill={activeDefaultId === 'rtf' ? '#ffffff' : '#0f172a'}
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="800"
              >
                RTF
              </text>
              <text
                x="614"
                y="193"
                textAnchor="middle"
                fill={activeDefaultId === 'rtf' ? '#fef3c7' : '#64748b'}
                fontSize="9.5"
                fontWeight="600"
                style={arTextStyle}
              >
                {isAr ? 'للتعطل' : 'Run-Fail'}
              </text>

              <rect
                x="656"
                y="164"
                width="74"
                height="36"
                rx="6"
                fill={activeDefaultId === 'redesign' ? '#be123c' : '#ffffff'}
                stroke={activeDefaultId === 'redesign' ? '#be123c' : '#94a3b8'}
                strokeWidth="1.2"
              />
              <text
                x="693"
                y="180"
                textAnchor="middle"
                fill={activeDefaultId === 'redesign' ? '#ffffff' : '#0f172a'}
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="800"
              >
                RD
              </text>
              <text
                x="693"
                y="193"
                textAnchor="middle"
                fill={activeDefaultId === 'redesign' ? '#ffe4e6' : '#64748b'}
                fontSize="9.5"
                fontWeight="600"
                style={arTextStyle}
              >
                {isAr ? 'تصميم' : 'Redesign'}
              </text>
            </g>
          </svg>
        </div>

        {/* 3 Proactive vs 3 Default Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2.5">
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
              {isAr
                ? 'أ) المهام الاستباقية (Proactive Tasks)'
                : 'A) Proactive Tasks (Prevent / Predict)'}
            </div>
            {proactive.map((task) => {
              const st = badgeStyle(task.status);
              return (
                <div
                  key={task.id}
                  className={`rounded-lg border p-3 transition motion-reduce:transition-none ${st.card}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {isAr ? task.labelAr : task.labelEn}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-extrabold ${st.pill}`}
                    >
                      {isAr ? st.labelAr : st.labelEn}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-200">
                    {isAr ? task.noteAr : task.noteEn}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
              {isAr
                ? 'ب) الإجراءات الافتراضية (Default Actions)'
                : 'B) Default Actions (No Feasible Proactive)'}
            </div>
            {defaults.map((task) => {
              const st = badgeStyle(task.status);
              return (
                <div
                  key={task.id}
                  className={`rounded-lg border p-3 transition motion-reduce:transition-none ${st.card}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {isAr ? task.labelAr : task.labelEn}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-extrabold ${st.pill}`}
                    >
                      {isAr ? st.labelAr : st.labelEn}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-200">
                    {isAr ? task.noteAr : task.noteEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live status line */}
      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-3 text-xs font-semibold leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
        {headline}
      </figcaption>
    </figure>
  );
}
