import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface RcmSevenQuestionsMatrixVisualProps {
  lang?: 'ar' | 'en';
}

type Zone = 'impeller' | 'seal' | 'bearing' | 'coupling' | 'trip';

interface QuestionStep {
  num: number;
  zone: Zone;
  linkBadge: string;
  shortAr: string;
  shortEn: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  metrics: string;
  trapAr: string;
  trapEn: string;
  statusAr: string;
  statusEn: string;
}

const VOLUTE_BOLT_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const IMPELLER_VANE_ANGLES = [0, 60, 120, 180, 240, 300];

const STEPS: QuestionStep[] = [
  {
    num: 1,
    zone: 'impeller',
    linkBadge: 'Context',
    shortAr: 'الوظائف',
    shortEn: 'Functions',
    questionAr:
      'ما هي الوظائف ومعايير الأداء المطلوبة من الأصل في سياق تشغيله؟',
    questionEn:
      'What are the functions and performance standards in the present operating context?',
    answerAr:
      'ضخ مياه تغذية الغلاية بمعدل 150 م³/ساعة (±5%) عند ضغط طرد 12 بار بشكل مستمر على مدار 24 ساعة.',
    answerEn:
      'Pump boiler feedwater at 150 m³/h (±5%) and 12 bar discharge pressure continuously 24/7.',
    metrics: 'Q = 150 m³/h | P = 12 bar',
    trapAr:
      'كتابة «نقل المياه» فقط دون أرقام أداء محددة يجعل الفشل الوظيفي غير قابل للقياس.',
    trapEn:
      'Writing only "move water" without numeric standards leaves functional failure undefined.',
    statusAr:
      'البداية الإلزامية لمعيار SAE JA1011: المضخة P-201 محددة بالأرقام الدقيقة (150 م³/ساعة، 12 بار) قبل إعداد أي قائمة مهام.',
    statusEn:
      'Mandatory SAE JA1011 start: Pump P-201 is quantified (150 m³/h, 12 bar) before touching any maintenance checklist.',
  },
  {
    num: 2,
    zone: 'impeller',
    linkBadge: 'Total + Partial',
    shortAr: 'الأعطال الوظيفية',
    shortEn: 'Functional Failures',
    questionAr: 'بأي طرق يمكن للأصل أن يفشل في تحقيق هذه الوظائف؟',
    questionEn: 'In what ways does it fail to fulfill its functions?',
    answerAr:
      'فشل كلي: توقف الضخ تماماً (0 م³/ساعة). فشل جزئي: هبوط التدفق أقل من 142 م³/ساعة أو الضغط أقل من 11.4 بار.',
    answerEn:
      'Total loss: zero flow (0 m³/h). Partial loss: flow drops below 142 m³/h or pressure below 11.4 bar.',
    metrics: 'Total: 0 | Partial: below 142',
    trapAr:
      'إهمال الفشل الجزئي! كثير من المصانع تعتبر المضخة سليمة ما دام العمود يدور حتى لو هبط ضغطها.',
    trapEn:
      'Ignoring partial failure — many plants call a pump healthy simply because the shaft still spins.',
    statusAr:
      'المروحة المتآكلة تدور طبيعياً لكنها تضخ 130 م³/ساعة فقط، وهو عطل وظيفي جزئي رسمي.',
    statusEn:
      'A worn impeller still spins yet delivers 130 m³/h — an official partial functional failure.',
  },
  {
    num: 3,
    zone: 'bearing',
    linkBadge: 'FMEA (2.2)',
    shortAr: 'أنماط الفشل',
    shortEn: 'Failure Modes',
    questionAr: 'ما الذي يسبب كل عطل وظيفي (السبب الجذري المحدد)؟',
    questionEn: 'What causes each functional failure (specific root cause)?',
    answerAr:
      'تجويف بالمروحة، تسريب الحشوة الميكانيكية، تآكل محمل 6312 بسبب تلوث الشحم، عدم محاذاة الكوبلنج.',
    answerEn:
      'Impeller cavitation, mechanical seal face leakage, bearing 6312 wear from contaminated grease, coupling misalignment.',
    metrics: 'Brg 6312 | Seal SiC/SiC',
    trapAr:
      'كتابة أوصاف عامة مثل «عطل ميكانيكي» بدلاً من تحديد المكون والسبب الفيزيائي من FMEA.',
    trapEn:
      'Writing vague labels like "mechanical failure" instead of component plus physical cause from FMEA.',
    statusAr:
      'هنا يتصل تحليل FMEA من الدرس 2.2 مباشرةً بدراسة RCM عبر أسباب محددة على مستوى القطعة.',
    statusEn:
      'Here Lesson 2.2 FMEA plugs directly into RCM with concrete component-level causes.',
  },
  {
    num: 4,
    zone: 'seal',
    linkBadge: 'Evidence',
    shortAr: 'آثار الفشل',
    shortEn: 'Failure Effects',
    questionAr:
      'ماذا يحدث عملياً عند وقوع كل نمط فشل (الأدلة، التوقف، الأضرار)؟',
    questionEn:
      'What happens when each failure occurs (evidence, downtime, damage)?',
    answerAr:
      'تسريب الحشوة بأكثر من 5 نقط/دقيقة يظهر كبخار ساخن وبركة أرضية؛ اهتزاز المحمل يصل 7.1 mm/s، وزمن الإصلاح 6 ساعات.',
    answerEn:
      'Seal leak above 5 drops/min appears as hot vapor and floor pooling; bearing vibration hits 7.1 mm/s; ~6 hr repair.',
    metrics: 'Vib 7.1 mm/s | MTTR 6 h',
    trapAr:
      'تسجيل الآثار دون توضيح: هل يرى المشغل العطل أثناء عمله العادي؟ وكم ساعة إصلاح يتطلب؟',
    trapEn:
      'Omitting whether operators see the fault during normal duty and how long repair takes.',
    statusAr:
      'آثار الفشل تكشف فوراً ما إذا كان العطل ظاهراً (تسريب بخار) أو مخفياً (تعليق مفتاح الحماية).',
    statusEn:
      'Failure effects reveal immediately whether the fault is evident (steam leak) or hidden (stuck safety trip).',
  },
  {
    num: 5,
    zone: 'trip',
    linkBadge: 'H / S / O / N',
    shortAr: 'عواقب الفشل',
    shortEn: 'Failure Consequences',
    questionAr: 'كيف يؤثر كل فشل على السلامة أو البيئة أو التشغيل أو الصيانة؟',
    questionEn:
      'In what way does each failure matter (Hidden, Safety/Env, Operational, Non-Op)?',
    answerAr:
      'توقف الغلاية: عاقبة تشغيلية (~$4,000/ساعة). رذاذ ساخن 105°C قرب الممر: عاقبة سلامة. مفتاح PSH-201: عاقبة مخفية.',
    answerEn:
      'Boiler outage: operational loss (~$4,000/hr). Hot 105°C spray near walkway: safety. PSH-201: hidden.',
    metrics: 'Loss ≈ $4,000/hr | S/E First',
    trapAr:
      'الخلط بين «الآثار» (ما يحدث للمعدة) و«العواقب» (أثره على الأرواح والبيئة والإنتاج).',
    trapEn:
      'Confusing effects (what happens physically) with consequences (safety, environmental, and financial impact).',
    statusAr:
      'العواقب تحكم الأولويات: أي خطر على الأرواح أو البيئة يتقدم فوراً على أي حساب اقتصادي.',
    statusEn:
      'Consequences drive priority: safety and environmental hazards always outrank financial loss.',
  },
  {
    num: 6,
    zone: 'bearing',
    linkBadge: 'P-F / β > 1',
    shortAr: 'المهام الاستباقية',
    shortEn: 'Proactive Tasks',
    questionAr: 'ما المهمة الاستباقية الفعالة تقنياً والمجدية لمنع كل نمط فشل؟',
    questionEn: 'What can be done to predict or prevent each failure?',
    answerAr:
      'للمحمل 6312: مراقبة اهتزاز مشروطة (CBM) كل أسبوعين لأن P-F = 6 أسابيع. للحشوة: فحص بصري وحرارة أسبوعياً.',
    answerEn:
      'Bearing 6312: vibration CBM every 2 weeks (P-F = 6 weeks). Seal: weekly visual and temperature check.',
    metrics: 'P-F = 6 wk → Check / 2 wk',
    trapAr:
      'اختيار استبدال أو عمرة زمنية لنمط عطل عشوائي (β ≈ 1) بدلاً من المراقبة المشروطة CBM.',
    trapEn:
      'Scheduling time-based overhauls on random failures (β ≈ 1) instead of condition-based monitoring.',
    statusAr:
      'حساس الاهتزاز على بيت المحمل يلتقط التدهور قبل الفشل الوظيفي بأسابيع فيسمح بتدخل مخطط.',
    statusEn:
      'The vibration sensor catches bearing wear weeks before failure, enabling a planned repair window.',
  },
  {
    num: 7,
    zone: 'coupling',
    linkBadge: 'FFT / Redesign / RTF',
    shortAr: 'الإجراءات الافتراضية',
    shortEn: 'Default Actions',
    questionAr: 'ماذا نفعل إذا لم تتوفر مهمة استباقية مناسبة ومجدية؟',
    questionEn:
      'What should be done if a suitable proactive task cannot be found?',
    answerAr:
      'للمخفي (PSH-201): اختبار FFT كل 3 أشهر. للسلامة (رذاذ الحشوة): درع أمان إلزامي. لغير الحرج: RTF.',
    answerEn:
      'Hidden (PSH-201): FFT every 3 months. Safety (hot spray): mandatory splash guard. Non-critical: RTF.',
    metrics: 'FFT | Redesign | RTF',
    trapAr:
      'الاعتقاد أن غياب مهمة وقائية يعني تلقائياً RTF! السلامة تلزم إعادة التصميم والمخفي يلزم FFT.',
    trapEn:
      'Assuming "no proactive task" always means RTF — safety demands redesign and hidden demands FFT.',
    statusAr:
      'اكتملت الأسئلة السبعة: خطة P-201 تجمع بين CBM للمحمل، فحص للحشوة، FFT للمفتاح، ودرع واقٍ إلزامي.',
    statusEn:
      'All 7 questions complete: P-201 combines CBM, seal checks, FFT for the trip switch, and a safety guard.',
  },
];

const ZONE_META: Record<
  Zone,
  {
    color: string;
    anchorX: number;
    anchorY: number;
    pillX: number;
    pillY: number;
    label: string;
  }
> = {
  coupling: {
    color: '#0284c7',
    anchorX: 198,
    anchorY: 173,
    pillX: 158,
    pillY: 238,
    label: 'COUPLING',
  },
  seal: {
    color: '#0284c7',
    anchorX: 278,
    anchorY: 116,
    pillX: 204,
    pillY: 66,
    label: 'SEAL CHAMBER',
  },
  bearing: {
    color: '#059669',
    anchorX: 373,
    anchorY: 102,
    pillX: 196,
    pillY: 24,
    label: 'BEARING + CBM',
  },
  trip: {
    color: '#d97706',
    anchorX: 326,
    anchorY: 42,
    pillX: 204,
    pillY: 24,
    label: 'PSH-201 SWITCH',
  },
  impeller: {
    color: '#0284c7',
    anchorX: 506,
    anchorY: 118,
    pillX: 512,
    pillY: 66,
    label: 'VOLUTE / IMP',
  },
};

export default function RcmSevenQuestionsMatrixVisual({
  lang = 'ar',
}: RcmSevenQuestionsMatrixVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const isAr = lang === 'ar';
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const step = STEPS[activeIdx];
  const meta = ZONE_META[step.zone];

  // Sanitized SVG defs IDs
  const gridId = `${uid}-grid`;
  const skidTopId = `${uid}-skid-top`;
  const skidFrontId = `${uid}-skid-front`;
  const shaftId = `${uid}-shaft`;
  const casingId = `${uid}-casing`;
  const voluteId = `${uid}-volute`;
  const pipeId = `${uid}-pipe`;
  const cavityId = `${uid}-cavity`;
  const brassId = `${uid}-brass`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Learning objective */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: تتبّع الأسئلة السبعة الإلزامية لمعيار SAE JA1011 على مضخة تغذية الغلاية P-201 وربط كل سؤال بالجزء الفيزيائي للمعدة.'
          : 'Learning objective: Walk through all 7 mandatory SAE JA1011 questions on boiler feed pump P-201 and map each step to its physical subsystem.'}
      </div>

      {/* Stepper bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/80 bg-[#E8E4DA] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800/50">
        <div className="flex flex-wrap gap-1.5">
          {STEPS.map((s, idx) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
                idx === activeIdx
                  ? 'border-sky-700 bg-sky-700 text-white shadow-sm'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-sky-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <span className="font-mono">{s.num}.</span>{' '}
              {isAr ? s.shortAr : s.shortEn}
            </button>
          ))}
        </div>
        <span
          dir="ltr"
          className="rounded border border-slate-400 bg-slate-900 px-2.5 py-1 font-mono text-[10.5px] font-bold text-sky-300"
        >
          Q{step.num}/7 • {step.linkBadge}
        </span>
      </div>

      {/* Main grid */}
      <div className="grid gap-4 p-5 lg:grid-cols-12 lg:items-center">
        {/* 3D Cutaway Boiler Feed Pump P-201 Skid SVG */}
        <div className="overflow-hidden rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-2 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-8">
          <svg
            viewBox="0 0 640 280"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقطع ثلاثي الأبعاد لمضخة تغذية الغلاية P-201 مرتبط بالأسئلة السبعة لمعيار SAE JA1011'
                : '3D cutaway boiler feed pump P-201 skid highlighting the active subsystem for SAE JA1011 seven questions'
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
                  stroke="rgba(100,116,139,0.14)"
                  strokeWidth="0.7"
                />
              </pattern>
              <linearGradient id={skidTopId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <linearGradient
                id={skidFrontId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={shaftId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="30%" stopColor="#cbd5e1" />
                <stop offset="65%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={casingId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="45%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <radialGradient id={voluteId} cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="28%" stopColor="#475569" />
                <stop offset="72%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <linearGradient id={pipeId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="40%" stopColor="#f1f5f9" />
                <stop offset="75%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id={cavityId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
              <linearGradient id={brassId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="48%" stopColor="#ca8a04" />
                <stop offset="100%" stopColor="#713f12" />
              </linearGradient>
            </defs>

            <rect width="640" height="280" fill={`url(#${gridId})`} />

            {/* Ground ambient shadow */}
            <ellipse
              cx="302"
              cy="226"
              rx="276"
              ry="9"
              fill="rgba(15,23,42,0.18)"
            />

            {/* 3D Chamfered Steel Baseplate Skid (deck y=196) */}
            <polygon
              points="28,196 558,196 572,204 16,204"
              fill={`url(#${skidTopId})`}
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <rect
              x="16"
              y="204"
              width="556"
              height="16"
              rx="2"
              fill={`url(#${skidFrontId})`}
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            <line
              x1="18"
              y1="205.5"
              x2="570"
              y2="205.5"
              stroke="rgba(255,255,255,0.32)"
              strokeWidth="1.2"
            />
            {[38, 178, 378, 548].map((bx) => (
              <g key={bx}>
                <rect
                  x={bx - 5}
                  y="208"
                  width="10"
                  height="7"
                  rx="1.5"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <line
                  x1={bx - 2.5}
                  y1="211.5"
                  x2={bx + 2.5}
                  y2="211.5"
                  stroke="#334155"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* 1. 3D Ribbed Electric Motor (feet flush at y=196, shaft CL y=153.5) */}
            <svg
              x={18}
              y={70}
              width={190}
              height={150}
              viewBox="0 0 380 300"
              overflow="visible"
            >
              <RibbedMotorUnitSvg
                failed={false}
                label="Pump P-201 Drive Motor"
                className="h-full w-full"
              />
            </svg>

            {/* Continuous 3D brushed steel drive shaft (CL y=153.5) */}
            <rect
              x="168"
              y="146.5"
              width="268"
              height="14"
              rx="1.5"
              fill={`url(#${shaftId})`}
              stroke="#0f172a"
              strokeWidth="1.3"
            />

            {/* 2. Flexible Jaw Coupling */}
            <g>
              {step.zone === 'coupling' && (
                <rect
                  x="169"
                  y="129"
                  width="52"
                  height="49"
                  rx="6"
                  fill="rgba(2,132,199,0.16)"
                  stroke="#0284c7"
                  strokeWidth="3"
                  className="animate-pulse motion-reduce:animate-none"
                />
              )}
              <rect
                x="174"
                y="134"
                width="16"
                height="39"
                rx="2.5"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <rect
                x="190"
                y="137.5"
                width="10"
                height="32"
                rx="1.5"
                fill="#10b981"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              {[143, 150, 157, 164].map((jy) => (
                <line
                  key={jy}
                  x1="190"
                  y1={jy}
                  x2="200"
                  y2={jy}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                  opacity="0.55"
                />
              ))}
              <rect
                x="200"
                y="134"
                width="16"
                height="39"
                rx="2.5"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              {[141, 166].map((by) => (
                <g key={by}>
                  <circle cx="182" cy={by} r="2.1" fill="#0f172a" />
                  <circle cx="208" cy={by} r="2.1" fill="#0f172a" />
                </g>
              ))}
            </g>

            {/* 3. Cutaway Mechanical Seal Chamber */}
            <g>
              {step.zone === 'seal' && (
                <rect
                  x="225"
                  y="111"
                  width="108"
                  height="83"
                  rx="8"
                  fill="rgba(2,132,199,0.16)"
                  stroke="#0284c7"
                  strokeWidth="3"
                  className="animate-pulse motion-reduce:animate-none"
                />
              )}
              <rect
                x="266"
                y="186"
                width="32"
                height="10"
                rx="1"
                fill={`url(#${skidFrontId})`}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <rect
                x="236"
                y="116"
                width="92"
                height="72"
                rx="6"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="1.6"
              />
              <rect
                x="230"
                y="120"
                width="9"
                height="64"
                rx="2"
                fill="#94a3b8"
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              {[129, 175].map((gy) => (
                <rect
                  key={gy}
                  x="226"
                  y={gy - 2.5}
                  width="14"
                  height="5"
                  rx="1"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
              ))}
              <rect
                x="244"
                y="124"
                width="76"
                height="56"
                rx="4"
                fill={`url(#${cavityId})`}
                stroke="#0284c7"
                strokeWidth="1.8"
              />
              <rect
                x="239"
                y="146.5"
                width="86"
                height="14"
                fill={`url(#${shaftId})`}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              {[250, 255, 260, 265].map((sx) => (
                <g key={sx}>
                  <line
                    x1={sx}
                    y1="140"
                    x2={sx + 3}
                    y2="146"
                    stroke="#1e293b"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1={sx}
                    y1="167"
                    x2={sx + 3}
                    y2="161"
                    stroke="#1e293b"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </g>
              ))}
              <rect
                x="270"
                y="131"
                width="7"
                height="45"
                rx="1.5"
                fill="#0f172a"
                stroke="#f8fafc"
                strokeWidth="0.9"
              />
              <rect
                x="278"
                y="131"
                width="7"
                height="45"
                rx="1.5"
                fill="#0284c7"
                stroke="#f8fafc"
                strokeWidth="0.9"
              />
              <rect
                x="298"
                y="131"
                width="6"
                height="45"
                rx="1.5"
                fill="#0f172a"
                stroke="#e0f2fe"
                strokeWidth="0.9"
              />
            </g>

            {/* 4. Ribbed Bearing Housing + Piezoelectric Accelerometer */}
            <g>
              {step.zone === 'bearing' && (
                <rect
                  x="333"
                  y="98"
                  width="80"
                  height="96"
                  rx="8"
                  fill="rgba(16,185,129,0.16)"
                  stroke="#059669"
                  strokeWidth="3"
                  className="animate-pulse motion-reduce:animate-none"
                />
              )}
              <rect
                x="346"
                y="184"
                width="54"
                height="12"
                rx="1"
                fill={`url(#${skidFrontId})`}
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              <rect
                x="338"
                y="124"
                width="70"
                height="60"
                rx="5"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="1.6"
              />
              {[136, 152, 168].map((ry) => (
                <line
                  key={ry}
                  x1="346"
                  y1={ry}
                  x2="400"
                  y2={ry}
                  stroke="#1e293b"
                  strokeWidth="2.4"
                  opacity="0.45"
                />
              ))}
              {/* Oil sight glass */}
              <circle
                cx="373"
                cy="170"
                r="7.5"
                fill="#0f172a"
                stroke="#e2e8f0"
                strokeWidth="1.6"
              />
              <path
                d="M 366.5 170 A 6.5 6.5 0 0 0 379.5 170 Z"
                fill="#eab308"
              />
              {/* Hex stud + Piezoelectric accelerometer */}
              <rect
                x="367"
                y="117"
                width="12"
                height="7"
                rx="1"
                fill="#94a3b8"
                stroke="#0f172a"
                strokeWidth="1.1"
              />
              <rect
                x="366"
                y="102"
                width="14"
                height="15"
                rx="2.5"
                fill="#eab308"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <circle
                cx="373"
                cy="109.5"
                r="2.8"
                fill={step.zone === 'bearing' ? '#10b981' : '#64748b'}
              />
              <text
                x="373"
                y="193"
                textAnchor="middle"
                fontSize="6.8"
                fontFamily="monospace"
                fontWeight="800"
                fill="#f8fafc"
              >
                BRG 6312
              </text>
            </g>

            {/* 5. 3D Spiral Centrifugal Pump Volute (center 474, 153.5) */}
            <g>
              {step.zone === 'impeller' && (
                <circle
                  cx="474"
                  cy="153.5"
                  r="53"
                  fill="rgba(2,132,199,0.16)"
                  stroke="#0284c7"
                  strokeWidth="3"
                  className="animate-pulse motion-reduce:animate-none"
                />
              )}
              {/* Top Vertical Discharge Pipe + Bolted Flange */}
              <rect
                x="456"
                y="54"
                width="32"
                height="54"
                fill={`url(#${pipeId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <rect
                x="448"
                y="46"
                width="48"
                height="9"
                rx="2"
                fill="#cbd5e1"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {[455, 489].map((fx) => (
                <rect
                  key={fx}
                  x={fx - 2}
                  y="42"
                  width="4"
                  height="5"
                  fill="#334155"
                />
              ))}
              <path
                d="M 465 36 L 472 28 L 479 36 M 472 28 V 41"
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Support foot flush at y=196 */}
              <polygon
                points="446,184 502,184 510,196 438,196"
                fill={`url(#${skidFrontId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              {/* Volute collar joining bearing housing */}
              <rect
                x="408"
                y="112"
                width="18"
                height="82"
                rx="3"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {/* Outer spiral volute casing */}
              <path
                d="M 426 153.5 A 48 48 0 1 1 474 201 L 474 198 H 432 Q 422 180 426 153.5 Z"
                fill={`url(#${voluteId})`}
                stroke="#0f172a"
                strokeWidth="1.8"
              />
              <circle
                cx="474"
                cy="153.5"
                r="41"
                fill={`url(#${voluteId})`}
                stroke="#0f172a"
                strokeWidth="1.8"
              />
              <circle
                cx="474"
                cy="153.5"
                r="33"
                fill="none"
                stroke="rgba(226,232,240,0.45)"
                strokeWidth="1.4"
              />
              {VOLUTE_BOLT_ANGLES.map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={deg}
                    cx={474 + Math.cos(rad) * 37}
                    cy={153.5 + Math.sin(rad) * 37}
                    r="2.4"
                    fill="#e2e8f0"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                );
              })}

              {/* Cutaway suction eye + 6 curved backward-swept impeller vanes */}
              <circle
                cx="474"
                cy="153.5"
                r="23"
                fill="#0f172a"
                stroke="#94a3b8"
                strokeWidth="1.3"
              />
              <g className="gf-spin-fast">
                <circle cx="474" cy="153.5" r="21" fill="none" />
                {IMPELLER_VANE_ANGLES.map((deg) => (
                  <path
                    key={deg}
                    d="M 474 153.5 Q 481 144 489 137"
                    transform={`rotate(${deg} 474 153.5)`}
                    fill="none"
                    stroke="#7dd3fc"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                ))}
              </g>
              <circle
                cx="474"
                cy="153.5"
                r="5.5"
                fill="#e2e8f0"
                stroke="#0f172a"
                strokeWidth="1.3"
              />

              {/* Horizontal Flanged Suction Nozzle (right side) */}
              <rect
                x="500"
                y="137"
                width="46"
                height="33"
                rx="2"
                fill={`url(#${pipeId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <rect
                x="544"
                y="129"
                width="9"
                height="49"
                rx="2"
                fill="#cbd5e1"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {[136, 171].map((sy) => (
                <rect
                  key={sy}
                  x="553"
                  y={sy - 2}
                  width="4"
                  height="4"
                  fill="#334155"
                />
              ))}
              <path
                d="M 578 153.5 H 563 M 569 147.5 L 562 153.5 L 569 159.5"
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* 6. Flanged Pressure Switch PSH-201 + Brass Impulse Line + Bourdon Dial */}
            <g>
              {/* Brass impulse line from discharge riser tapping */}
              <path
                d="M 456 78 H 424 V 54 H 404"
                fill="none"
                stroke="#0f172a"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 456 78 H 424 V 54 H 404"
                fill="none"
                stroke="#eab308"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Tapping boss on discharge pipe */}
              <rect
                x="452"
                y="73"
                width="6"
                height="10"
                rx="1"
                fill={`url(#${brassId})`}
                stroke="#0f172a"
                strokeWidth="1"
              />

              {step.zone === 'trip' && (
                <rect
                  x="319"
                  y="24"
                  width="92"
                  height="55"
                  rx="7"
                  fill="rgba(217,119,6,0.18)"
                  stroke="#d97706"
                  strokeWidth="3"
                  className="animate-pulse motion-reduce:animate-none"
                />
              )}

              {/* Instrument enclosure */}
              <rect
                x="325"
                y="30"
                width="80"
                height="43"
                rx="5"
                fill={`url(#${casingId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {/* Mini brass pressure flange port */}
              <rect
                x="402"
                y="46"
                width="6"
                height="16"
                rx="1"
                fill={`url(#${brassId})`}
                stroke="#0f172a"
                strokeWidth="1"
              />
              {/* Mini Bourdon dial inside switch */}
              <circle
                cx="344"
                cy="51.5"
                r="13"
                fill="#0f172a"
                stroke="#cbd5e1"
                strokeWidth="1.4"
              />
              <path
                d="M 336 58 A 10 10 0 0 1 352 46"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
              />
              <line
                x1="344"
                y1="51.5"
                x2="350"
                y2="45"
                stroke="#f8fafc"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="344" cy="51.5" r="1.8" fill="#eab308" />

              {/* PSH-201 nameplate */}
              <text
                x="381"
                y="48"
                textAnchor="middle"
                fill="#0f172a"
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="800"
              >
                PSH-201
              </text>
              <text
                x="381"
                y="60"
                textAnchor="middle"
                fill="#1e293b"
                fontSize="6.8"
                fontFamily="monospace"
                fontWeight="700"
              >
                TRIP 12 BAR
              </text>
            </g>

            {/* 7. Active Leader-Line Pill Callout (moves cleanly per Q1..Q7) */}
            <g>
              <line
                x1={meta.pillX + 54}
                y1={meta.pillY + 9}
                x2={meta.anchorX}
                y2={meta.anchorY}
                stroke={meta.color}
                strokeWidth="1.4"
                strokeDasharray="3 2"
              />
              <circle
                cx={meta.anchorX}
                cy={meta.anchorY}
                r="3"
                fill={meta.color}
              />
              <rect
                x={meta.pillX}
                y={meta.pillY}
                width="108"
                height="18"
                rx="4"
                fill={meta.color}
              />
              <text
                x={meta.pillX + 54}
                y={meta.pillY + 12}
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
                fontWeight="800"
                fill="#ffffff"
              >
                Q{step.num}: {meta.label}
              </text>
            </g>

            {/* Static minimal orientation tags */}
            <text
              x="104"
              y="40"
              textAnchor="middle"
              fontSize="8"
              fontFamily="monospace"
              fontWeight="800"
              fill="#475569"
            >
              MOTOR
            </text>
            <text
              x="592"
              y="156"
              textAnchor="start"
              fontSize="7.5"
              fontFamily="monospace"
              fontWeight="800"
              fill="#0369a1"
            >
              IN
            </text>
            <text
              x="472"
              y="22"
              textAnchor="middle"
              fontSize="7.5"
              fontFamily="monospace"
              fontWeight="800"
              fill="#0369a1"
            >
              OUT
            </text>
            <text
              x="446"
              y="251"
              textAnchor="middle"
              fill="#475569"
              fontSize="8.8"
              fontFamily="monospace"
              fontWeight="700"
            >
              P-201 • 150 m³/h @ 12 BAR
            </text>
          </svg>
        </div>

        {/* Details Panel */}
        <div className="space-y-3 lg:col-span-4">
          <div className="rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/80">
            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              {isAr
                ? `السؤال ${step.num} من 7 — ${step.shortAr}`
                : `Question ${step.num} of 7 — ${step.shortEn}`}
            </div>
            <h4 className="mt-1 text-sm font-extrabold leading-snug text-slate-900 dark:text-white">
              {isAr ? step.questionAr : step.questionEn}
            </h4>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              <strong className="text-emerald-700 dark:text-emerald-400">
                {isAr ? 'التطبيق على P-201: ' : 'Applied to P-201: '}
              </strong>
              {isAr ? step.answerAr : step.answerEn}
            </p>
          </div>

          <div className="rounded-lg border border-amber-400 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-700 dark:bg-amber-950/35 dark:text-amber-100">
            <strong className="font-bold">
              {isAr ? 'خطأ شائع في المصانع: ' : 'Common Plant Mistake: '}
            </strong>
            {isAr ? step.trapAr : step.trapEn}
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => setActiveIdx((v) => Math.max(0, v - 1))}
              className="cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
            >
              {isAr ? 'السابق' : 'Previous'}
            </button>
            <button
              type="button"
              disabled={activeIdx === STEPS.length - 1}
              onClick={() =>
                setActiveIdx((v) => Math.min(STEPS.length - 1, v + 1))
              }
              className="cursor-pointer rounded-md bg-sky-700 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isAr ? 'السؤال التالي' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>

      {/* Status footer */}
      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-3 text-xs font-semibold leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
        {isAr ? step.statusAr : step.statusEn}
      </figcaption>
    </figure>
  );
}
