import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface FmeaAnatomyVisualProps {
  lang?: 'ar' | 'en';
}

type LayerKey = 'cause' | 'mode' | 'local' | 'system' | 'end';

interface LayerInfo {
  labelAr: string;
  labelEn: string;
  code: string;
  color: string;
  softBg: string;
  borderCls: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  exampleAr: string;
  exampleEn: string;
  motorFailed: boolean;
}

const LAYERS: Record<LayerKey, LayerInfo> = {
  cause: {
    labelAr: '1. السبب (Cause)',
    labelEn: '1. Cause',
    code: 'WHY',
    color: '#0284c7',
    softBg: 'bg-sky-50 dark:bg-sky-950/40',
    borderCls: 'border-sky-600 dark:border-sky-400',
    titleAr: 'سبب الفشل — الجذر الفيزيائي الذي أطلق العطل',
    titleEn: 'Failure Cause — The Physical Root Trigger',
    bodyAr:
      'الظرف الميكانيكي أو التشغيلي أو الصياني الذي بدأ سلسلة التدهور من داخل المعدة. يجب أن يكون قابلاً للإصلاح الهندسي لا مجرد عبارة لوم عامة مثل «إهمال المشغل».',
    bodyEn:
      'The physical, operating, or maintenance condition that initiated degradation. It must be actionable and technical — never vague blame like "operator negligence."',
    exampleAr:
      'عدم محاذاة عمود المضخة بمقدار 0.35 مم مع تلوث شحم المحمل بالرطوبة.',
    exampleEn:
      '0.35 mm pump shaft misalignment paired with moisture-contaminated grease.',
    motorFailed: false,
  },
  mode: {
    labelAr: '2. النمط (Mode)',
    labelEn: '2. Mode',
    code: 'HOW',
    color: '#d9480f',
    softBg: 'bg-orange-50 dark:bg-orange-950/40',
    borderCls: 'border-orange-600 dark:border-orange-400',
    titleAr: 'نمط الفشل — كيف تعطّل المكون فيزيائياً؟',
    titleEn: 'Failure Mode — How the Component Physically Failed',
    bodyAr:
      'المظهر الفيزيائي المرصود على القطعة نفسها أو فقدان وظيفتها المحددة. هذا هو العمود الوحيد الذي يصف حالة المكون — لا السبب ولا نتيجة توقف الخط.',
    bodyEn:
      'The observable physical condition on the component or loss of its intended function. Keep it strictly focused on the part itself — not the cause or line stoppage.',
    exampleAr:
      'تقشّر مجاري كراسي المحمل (Raceway Spalling) أو احتراق ملفات العضو الثابت.',
    exampleEn: 'Bearing raceway spalling or stator winding insulation burnout.',
    motorFailed: true,
  },
  local: {
    labelAr: '3أ. أثر محلي',
    labelEn: '3a. Local Effect',
    code: 'LOCAL',
    color: '#ca8a04',
    softBg: 'bg-amber-50 dark:bg-amber-950/40',
    borderCls: 'border-amber-600 dark:border-amber-400',
    titleAr: 'الأثر المحلي — على المكون نفسه مباشرة',
    titleEn: 'Local Effect — Direct Impact on the Component',
    bodyAr:
      'ما يظهر أولاً على الجزء المتضرر نفسه قبل أن يتأثر باقي الخط. يفيد هذا المستوى في اختيار تقنية المراقبة المشروطة المناسبة (حرارة، اهتزاز، صوت).',
    bodyEn:
      'The immediate symptom on the failing part itself before the rest of the train feels it. This level guides which CBM sensor can catch degradation early.',
    exampleAr:
      'ارتفاع حرارة بيت المحمل فوق 95 °م وزيادة الاهتزاز فوق 7.1 مم/ث.',
    exampleEn:
      'Bearing housing temperature exceeds 95 °C and vibration jumps past 7.1 mm/s.',
    motorFailed: true,
  },
  system: {
    labelAr: '3ب. أثر نظامي',
    labelEn: '3b. System Effect',
    code: 'SYS',
    color: '#7c3aed',
    softBg: 'bg-violet-50 dark:bg-violet-950/40',
    borderCls: 'border-violet-600 dark:border-violet-400',
    titleAr: 'الأثر النظامي — على المعدة أو الدائرة التشغيلية',
    titleEn: 'System Effect — Impact on the Machine or Loop',
    bodyAr:
      'كيف يفقد النظام الفرعي أو مجموعة الضخ وظيفته نتيجة العطل المحلي. يوضح ما إذا كانت هناك معدة احتياطية (Standby) تعوّض التوقف أم لا.',
    bodyEn:
      'How the pump skid or process loop loses function because of the local failure, clarifying whether a standby unit can absorb the trip.',
    exampleAr:
      'فصل المحرك بالحماية الحرارية وتوقف مضخة التغذية P-201 وفقدان ضغط التصريف.',
    exampleEn:
      'Thermal overload trips the motor, halting feed pump P-201 and dropping header pressure.',
    motorFailed: true,
  },
  end: {
    labelAr: '3ج. أثر نهائي',
    labelEn: '3c. End Effect',
    code: 'END → S',
    color: '#be123c',
    softBg: 'bg-rose-50 dark:bg-rose-950/40',
    borderCls: 'border-rose-600 dark:border-rose-400',
    titleAr: 'الأثر النهائي — يحدد درجة الشدة (Severity)',
    titleEn: 'End Effect — Sets the Severity Score (S)',
    bodyAr:
      'النتيجة الكلية على السلامة والبيئة والإنتاج والعميل النهائي. تقييم درجة الشدة (S من 1 إلى 10) يُؤخذ دائماً من هذا المستوى الأعلى وحده.',
    bodyEn:
      'The ultimate consequence for safety, environment, uptime, and customers. Severity (S, 1–10) is always anchored to this highest-level outcome.',
    exampleAr:
      'توقف خط الإنتاج الكامل بخسارة 50,000 $/ساعة، أو خطر إصابة إذا انكسر العمود.',
    exampleEn:
      'Full production line halt costing $50,000/hr, or injury risk on catastrophic seizure.',
    motorFailed: true,
  },
};

const LAYER_ORDER: LayerKey[] = ['cause', 'mode', 'local', 'system', 'end'];

export default function FmeaAnatomyVisual({
  lang = 'ar',
}: FmeaAnatomyVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [layer, setLayer] = useState<LayerKey>('mode');
  const isAr = lang === 'ar';
  const active = LAYERS[layer];

  const pipeGrad = `${uid}-pipe`;
  const arrowMarker = `${uid}-arrow`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: تفكيك أي عطل صناعي إلى ثلاث خانات مستقلة (السبب، النمط، الأثر بثلاثة مستويات) دون خلط لفظي.'
          : 'Learning objective: Dissect any industrial failure into distinct Cause, Mode, and 3-tier Effect columns without scrambling wording.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Step selector pills */}
        <div className="flex flex-wrap gap-2">
          {LAYER_ORDER.map((key) => {
            const item = LAYERS[key];
            const selected = layer === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setLayer(key)}
                className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
                  selected
                    ? 'border-transparent text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
                style={selected ? { backgroundColor: item.color } : undefined}
              >
                {isAr ? item.labelAr : item.labelEn}
              </button>
            );
          })}
        </div>

        {/* Main visual canvas: Motor unit + Cascade chain */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-4 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-[155px_1fr] sm:items-center">
              {/* Realistic 3D ribbed motor unit */}
              <div className="flex flex-col items-center rounded-md border border-slate-200 bg-white/80 p-2 dark:border-slate-800 dark:bg-slate-900/70">
                <RibbedMotorUnitSvg
                  failed={active.motorFailed}
                  label="Pump Drive Motor M-201"
                  className="h-auto w-full max-w-[140px]"
                />
                <span
                  dir="ltr"
                  className={`mt-1 rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                    active.motorFailed
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                      : 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300'
                  }`}
                >
                  {active.motorFailed
                    ? 'FAULT: P-201 TRIP'
                    : 'PRE-FAULT: CAUSE'}
                </span>
              </div>

              {/* Clean drafting SVG cascade diagram */}
              <svg
                viewBox="0 0 360 190"
                className="h-auto w-full"
                style={{ direction: 'ltr' }}
                role="img"
                aria-label="FMEA Cause to Mode to Local System End Effect cascade"
              >
                <defs>
                  <linearGradient
                    id={pipeGrad}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#0284c7" />
                    <stop offset="50%" stopColor="#d9480f" />
                    <stop offset="100%" stopColor="#be123c" />
                  </linearGradient>
                  <marker
                    id={arrowMarker}
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569" />
                  </marker>
                </defs>

                {/* Flow connector line */}
                <line
                  x1="60"
                  y1="52"
                  x2="296"
                  y2="52"
                  stroke={`url(#${pipeGrad})`}
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.45"
                />

                {/* CAUSE box */}
                <g
                  opacity={layer === 'cause' ? 1 : 0.48}
                  style={{ transition: 'opacity 0.25s ease' }}
                >
                  <rect
                    x="10"
                    y="18"
                    width="96"
                    height="68"
                    rx="8"
                    fill={layer === 'cause' ? '#0284c7' : '#e2e8f0'}
                    stroke="#0f172a"
                    strokeWidth={layer === 'cause' ? '2.2' : '1.2'}
                  />
                  <text
                    x="58"
                    y="41"
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill={layer === 'cause' ? '#ffffff' : '#0f172a'}
                  >
                    CAUSE
                  </text>
                  <text
                    x="58"
                    y="57"
                    textAnchor="middle"
                    fontSize="8.5"
                    fill={layer === 'cause' ? '#e0f2fe' : '#475569'}
                  >
                    Misalignment
                  </text>
                  <text
                    x="58"
                    y="70"
                    textAnchor="middle"
                    fontSize="8.5"
                    fill={layer === 'cause' ? '#e0f2fe' : '#475569'}
                  >
                    0.35 mm
                  </text>
                </g>

                <line
                  x1="108"
                  y1="52"
                  x2="128"
                  y2="52"
                  stroke="#475569"
                  strokeWidth="2"
                  markerEnd={`url(#${arrowMarker})`}
                />

                {/* MODE box */}
                <g
                  opacity={layer === 'mode' ? 1 : 0.48}
                  style={{ transition: 'opacity 0.25s ease' }}
                >
                  <rect
                    x="132"
                    y="18"
                    width="96"
                    height="68"
                    rx="8"
                    fill={layer === 'mode' ? '#d9480f' : '#e2e8f0'}
                    stroke="#0f172a"
                    strokeWidth={layer === 'mode' ? '2.2' : '1.2'}
                  />
                  <text
                    x="180"
                    y="41"
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill={layer === 'mode' ? '#ffffff' : '#0f172a'}
                  >
                    MODE
                  </text>
                  <text
                    x="180"
                    y="57"
                    textAnchor="middle"
                    fontSize="8.5"
                    fill={layer === 'mode' ? '#ffedd5' : '#475569'}
                  >
                    Bearing
                  </text>
                  <text
                    x="180"
                    y="70"
                    textAnchor="middle"
                    fontSize="8.5"
                    fill={layer === 'mode' ? '#ffedd5' : '#475569'}
                  >
                    Spalling
                  </text>
                </g>

                {/* Branch arrow down to 3-tier Effects */}
                <path
                  d="M 228 52 H 262 Q 272 52 272 62 V 104"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="2"
                  markerEnd={`url(#${arrowMarker})`}
                />
                <text
                  x="295"
                  y="48"
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill="#64748b"
                >
                  3 EFFECTS
                </text>

                {/* 3 Effect tiers */}
                {[
                  {
                    key: 'local' as LayerKey,
                    x: 10,
                    title: 'LOCAL',
                    sub: 'T > 95 °C',
                    fill: '#ca8a04',
                  },
                  {
                    key: 'system' as LayerKey,
                    x: 132,
                    title: 'SYSTEM',
                    sub: 'Pump Trip',
                    fill: '#7c3aed',
                  },
                  {
                    key: 'end' as LayerKey,
                    x: 254,
                    title: 'END → S',
                    sub: '$50k/hr Loss',
                    fill: '#be123c',
                  },
                ].map((tier, idx) => {
                  const activeTier = layer === tier.key;
                  return (
                    <g key={tier.key}>
                      <g
                        opacity={activeTier ? 1 : 0.48}
                        style={{ transition: 'opacity 0.25s ease' }}
                      >
                        <rect
                          x={tier.x}
                          y="108"
                          width="96"
                          height="66"
                          rx="8"
                          fill={activeTier ? tier.fill : '#e2e8f0'}
                          stroke="#0f172a"
                          strokeWidth={activeTier ? '2.2' : '1.2'}
                        />
                        <text
                          x={tier.x + 48}
                          y="134"
                          textAnchor="middle"
                          fontSize="10.5"
                          fontFamily="monospace"
                          fontWeight="800"
                          fill={activeTier ? '#ffffff' : '#0f172a'}
                        >
                          {tier.title}
                        </text>
                        <text
                          x={tier.x + 48}
                          y="153"
                          textAnchor="middle"
                          fontSize="8.5"
                          fill={activeTier ? '#f8fafc' : '#475569'}
                        >
                          {tier.sub}
                        </text>
                      </g>
                      {idx < 2 && (
                        <line
                          x1={tier.x + 98}
                          y1="141"
                          x2={tier.x + 118}
                          y2="141"
                          stroke="#475569"
                          strokeWidth="2"
                          markerEnd={`url(#${arrowMarker})`}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Detail Card + Compact dark telemetry badge */}
          <div
            className={`space-y-3 rounded-lg border-s-4 bg-white p-4 shadow-sm dark:bg-slate-800/85 lg:col-span-5 ${active.borderCls}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-xs font-extrabold"
                style={{ color: active.color }}
              >
                {isAr ? active.titleAr : active.titleEn}
              </span>
              <span
                dir="ltr"
                className="rounded bg-[#0f172a] px-2 py-0.5 font-mono text-[10px] font-bold text-slate-100"
              >
                {active.code}
              </span>
            </div>

            <p className="!m-0 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {isAr ? active.bodyAr : active.bodyEn}
            </p>

            <div
              className={`rounded-md border border-slate-200 p-3 text-xs leading-relaxed text-slate-800 dark:border-slate-700 dark:text-slate-100 ${active.softBg}`}
            >
              <strong className="font-bold">
                {isAr ? 'مثال عملي (P-201): ' : 'Pump P-201 Example: '}
              </strong>
              {isAr ? active.exampleAr : active.exampleEn}
            </div>
          </div>
        </div>
      </div>

      {/* Summary contrast line */}
      <div className="border-t border-slate-300 bg-[#E6E2D8]/80 px-5 py-2.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
        {isAr
          ? 'صياغة خاطئة: «المحرك لا يعمل بسبب إهمال المشغّل». صياغة قياسية: السبب (عدم محاذاة / حمل زائد) ← النمط (احتراق الملفات) ← الأثر النهائي (توقف الخط، ومنه نحدد S).'
          : 'Wrong: "Motor does not run due to operator negligence." Standard: Cause (misalignment / overload) → Mode (burnt windings) → End Effect (line halt, which sets S).'}
      </div>
    </figure>
  );
}
