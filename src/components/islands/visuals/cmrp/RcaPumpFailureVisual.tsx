import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface RcaPumpFailureVisualProps {
  lang?: 'ar' | 'en';
}

type FaultLayer = 'shaft' | 'heat' | 'human' | 'latent';

const LAYER_ORDER: FaultLayer[] = ['shaft', 'heat', 'human', 'latent'];

export default function RcaPumpFailureVisual({
  lang = 'ar',
}: RcaPumpFailureVisualProps) {
  const [layer, setLayer] = useState<FaultLayer>('shaft');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const skidGradId = `${uid}-skid`;
  const concreteGradId = `${uid}-concrete`;
  const steelGradId = `${uid}-steel`;
  const voluteGradId = `${uid}-volute`;
  const voluteHotGradId = `${uid}-volute-hot`;
  const shaftGradId = `${uid}-shaft`;
  const heatGlowId = `${uid}-heat`;
  const gridPatId = `${uid}-grid`;
  const pipeGradId = `${uid}-pipe`;

  const layerContent: Record<
    FaultLayer,
    {
      stepNum: string;
      tabLabel: string;
      badge: string;
      title: string;
      question: string;
      finding: string;
      evidence: string;
      action: string;
      recurrenceRisk: string;
      plantProtection: string;
      bearingTemp: string;
      vibrationRms: string;
      chipClass: string;
      accentText: string;
      borderClass: string;
      badgeBg: string;
    }
  > = {
    shaft: {
      stepNum: '1',
      tabLabel: isAr ? '1. كسر العمود' : '1. Cracked Shaft',
      badge: isAr
        ? 'المستوى 1 // السبب المادي المباشر'
        : 'LEVEL 1 // PHYSICAL FAILURE',
      title: isAr
        ? 'انكسار عمود المضخة وقفل المحمل الخلفي'
        : 'Sheared Pump Shaft & Seized Bearing',
      question: isAr
        ? 'ماذا انكسر في المعدن فيزيائياً؟'
        : 'What physically broke inside the machine?',
      finding: isAr
        ? 'تعرّض عمود المضخة P-204 لإجهاد التواء مفاجئ بعد قفل المحمل الخلفي بالكامل، مما أحدث شرخ قصّ حاداً أوقف خط التبريد الرئيسي فوراً.'
        : 'Pump P-204 shaft suffered sudden torsional overload after the rear bearing seized solid, creating a clean shear fracture that tripped the main cooling loop.',
      evidence: isAr
        ? 'سطح كسر مائل بزاوية 45° + كرات محمل مزرقة ومتآكلة.'
        : '45° torsional fracture face + blued, galled bearing balls.',
      action: isAr
        ? 'استبدال العمود والمحمل فقط وإعادة التشغيل (علاج سطحي).'
        : 'Replace shaft and bearing only, then restart (symptom fix).',
      recurrenceRisk: isAr ? 'مرتفع (خلال 3 أسابيع)' : 'High (within 3 weeks)',
      plantProtection: '0%',
      bearingTemp: '138 °C',
      vibrationRms: '14.6 mm/s',
      chipClass: 'bg-rose-700 text-white border-rose-800',
      accentText: 'text-rose-700 dark:text-rose-300',
      borderClass: 'border-rose-300 dark:border-rose-700/70',
      badgeBg:
        'bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200',
    },
    heat: {
      stepNum: '2',
      tabLabel: isAr ? '2. سخونة المحمل' : '2. Bearing Heat',
      badge: isAr
        ? 'المستوى 1ب // الدليل الفيزيائي للتسارع'
        : 'LEVEL 1B // THERMAL EVIDENCE',
      title: isAr
        ? 'جفاف الشحم وارتفاع حرارة كرسي المحمل'
        : 'Grease Starvation & Thermal Runaway',
      question: isAr
        ? 'كيف وصل المحمل إلى مرحلة القفل؟'
        : 'How did the bearing escalate to seizure?',
      finding: isAr
        ? 'تحليل بقايا التجويف أثبت انعدام طبقة التشحيم الهيدروديناميكية؛ احتكاك المعدن بالمعدن رفع الحرارة فوق 135°C ودفع الاهتزاز لتجاوز حد الخطر في ISO 10816.'
        : 'Cavity inspection confirmed dry raceways with no oil film; metal-to-metal contact spiked bearing temperature past 135°C and drove vibration well past alarm.',
      evidence: isAr
        ? 'قراءة الكاميرا الحرارية + شحم متحول إلى فحم جاف داخل الكرسي.'
        : 'Thermography hotspot + carbonized dry grease inside the housing.',
      action: isAr
        ? 'ضخ شحم طارئ ومراقبة مؤقتة دون معرفة سبب التخطي.'
        : 'Emergency re-greasing and temporary monitoring only.',
      recurrenceRisk: isAr ? 'مرتفع (خلال 4 أسابيع)' : 'High (within 4 weeks)',
      plantProtection: '5%',
      bearingTemp: '132 °C',
      vibrationRms: '11.8 mm/s',
      chipClass: 'bg-orange-700 text-white border-orange-800',
      accentText: 'text-orange-700 dark:text-orange-300',
      borderClass: 'border-orange-300 dark:border-orange-700/70',
      badgeBg:
        'bg-orange-100 text-orange-900 dark:bg-orange-950/60 dark:text-orange-200',
    },
    human: {
      stepNum: '3',
      tabLabel: isAr ? '3. المحاذاة والتشحيم' : '3. Misalignment & Lube',
      badge: isAr
        ? 'المستوى 2 // السبب البشري المباشر'
        : 'LEVEL 2 // HUMAN ERROR LAYER',
      title: isAr
        ? 'تخطي نقطة التشحيم المخفية وعدم دقة المحاذاة'
        : 'Skipped Hidden Nipple & Rough Alignment',
      question: isAr
        ? 'ما التصرف البشري الذي عجّل بالعطل؟'
        : 'Which human action accelerated the failure?',
      finding: isAr
        ? 'في آخر جولة وقائية تخطى الفني حلمة التشحيم الخلفية لأنها مخفية خلف واقي الكوبلنج المعدني، كما تم التركيب السابق بمسطرة عادية فنشأ انحراف زاوي ضاعف الحمل على المحمل.'
        : 'On the last PM round, the technician missed the rear grease nipple hidden behind the coupling guard, and the prior install used a straightedge leaving angular misalignment.',
      evidence: isAr
        ? 'سجل CMMS مختوم «مكتمل» رغم جفاف الحلمة + انحراف 0.35 مم.'
        : 'CMMS ticket marked complete despite dry nipple + 0.35 mm offset.',
      action: isAr
        ? 'فخ إداري: لوم الفني أو كتابة «توخَّ الحذر» في المحضر.'
        : 'Management trap: reprimanding the technician or saying "be careful".',
      recurrenceRisk: isAr ? 'متوسط (مع أي فني جديد)' : 'Medium (next tech)',
      plantProtection: '15%',
      bearingTemp: '96 °C',
      vibrationRms: '7.4 mm/s',
      chipClass: 'bg-amber-700 text-white border-amber-800',
      accentText: 'text-amber-800 dark:text-amber-300',
      borderClass: 'border-amber-300 dark:border-amber-700/70',
      badgeBg:
        'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200',
    },
    latent: {
      stepNum: '4',
      tabLabel: isAr ? '4. غياب SOP والأداة' : '4. Missing SOP & Tool',
      badge: isAr
        ? 'المستوى 3 // السبب الكامن المؤسسي (الحل الدائم)'
        : 'LEVEL 3 // LATENT ORGANIZATIONAL FIX',
      title: isAr
        ? 'غياب SOP المكتوبة + نقص جهاز الليزر + وصول صعب'
        : 'Missing Written SOP, Laser Tool & Remote Lube',
      question: isAr
        ? 'لماذا سمح النظام الإداري بوقوع الخطأ؟'
        : 'Why did the management system allow the error?',
      finding: isAr
        ? 'لم تتوفر بطاقة مهمة توضّح موقع النقطة المخفية، ولا يوجد جهاز محاذاة بالليزر في الورشة، ولم تُركب وصلة تشحيم خارجية آمنة؛ فكان الخطأ البشري مسألة وقت لا أكثر.'
        : 'No PM job package mapped the hidden grease nipple, no laser alignment tool was stocked, and no external remote grease line existed—making error inevitable.',
      evidence: isAr
        ? 'مراجعة أرشيف الصيانة: لا توجد وثيقة SOP أو سياسة شراء أدوات.'
        : 'Document audit: zero SOP revision and no precision tooling budget.',
      action: isAr
        ? 'إصدار SOP + شراء جهاز ليزر + وصلة تشحيم خارجية على 12 مضخة.'
        : 'Issue SOP + laser tool + remote lube lines on all 12 sister pumps.',
      recurrenceRisk: isAr ? 'شبه معدوم (منع نظامي)' : 'Eliminated (systemic)',
      plantProtection: '100%',
      bearingTemp: '54 °C',
      vibrationRms: '1.8 mm/s',
      chipClass: 'bg-emerald-700 text-white border-emerald-800',
      accentText: 'text-emerald-800 dark:text-emerald-300',
      borderClass: 'border-emerald-300 dark:border-emerald-700/70',
      badgeBg:
        'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200',
    },
  };

  const active = layerContent[layer];
  const isFailed = layer !== 'latent';
  const showHeat = layer === 'shaft' || layer === 'heat';
  const showCrack = layer === 'shaft';
  const showMisalignment = layer === 'human';
  const showFix = layer === 'latent';

  // Exact mechanical geometry:
  // RibbedMotorUnitSvg has viewBox="0 0 380 300".
  // Motor feet bottom is at y = 252 inside that viewBox.
  // Shaft centerline is at y = 167 inside that viewBox.
  // Mounted at x=18, y=42, width=228, height=180 => scale = 0.6.
  // Feet bottom in main viewBox: 42 + 252 * 0.6 = 193.2 -> skid deck top is at y = 193!
  // Shaft centerline in main viewBox: 42 + 167 * 0.6 = 142.2 -> SHAFT_CY = 142!
  const SKID_TOP_Y = 193;
  const SHAFT_CY = 142;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'تشريح طبقات العطل في المضخة P-204: من كسر المعدن حتى غياب النظام الإداري'
          : 'Pump P-204 Fault-Layer Dissection: From Sheared Metal to Missing Management System'}
      </div>

      {/* Depth Layer Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/80 bg-[#ECE8DF] px-4 py-2.5 dark:border-slate-700/80 dark:bg-slate-900">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          {isAr ? 'عمق التحقيق:' : 'Investigation Depth:'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {LAYER_ORDER.map((key) => {
            const item = layerContent[key];
            const selected = layer === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setLayer(key)}
                className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[11px] font-bold transition motion-reduce:transition-none ${
                  selected
                    ? item.chipClass
                    : 'border-slate-300 bg-[#F7F5F0] text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Cutaway Area */}
      <div className="grid gap-4 bg-[#F7F5F0] p-4 sm:grid-cols-12 sm:p-5 dark:bg-slate-950/60">
        <div className="sm:col-span-7">
          <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
            <svg
              viewBox="0 0 560 278"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'مقطع ثلاثي الأبعاد لمجموعة المضخة P-204 يوضح طبقات العطل'
                  : '3D cutaway of pump skid P-204 showing fault layers'
              }
            >
              <defs>
                <pattern
                  id={gridPatId}
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="#cbd5e1"
                    strokeOpacity="0.35"
                    strokeWidth="0.7"
                  />
                </pattern>
                <linearGradient
                  id={concreteGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="30%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#64748b" />
                </linearGradient>
                <linearGradient
                  id={skidGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="45%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient
                  id={steelGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#e2e8f0" />
                  <stop offset="45%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient
                  id={shaftGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="35%" stopColor="#cbd5e1" />
                  <stop offset="70%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <radialGradient id={voluteGradId} cx="42%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="45%" stopColor="#0284c7" />
                  <stop offset="85%" stopColor="#075985" />
                  <stop offset="100%" stopColor="#0c4a6e" />
                </radialGradient>
                <radialGradient id={voluteHotGradId} cx="42%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="55%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1e293b" />
                </radialGradient>
                <linearGradient
                  id={pipeGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#e2e8f0" />
                  <stop offset="50%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <radialGradient id={heatGlowId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f97316" stopOpacity="0.92" />
                  <stop offset="48%" stopColor="#ef4444" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Drafting paper grid backdrop */}
              <rect width="560" height="278" fill={`url(#${gridPatId})`} />

              {/* Centerline reference axis */}
              <line
                x1="28"
                y1={SHAFT_CY}
                x2="510"
                y2={SHAFT_CY}
                stroke="#64748b"
                strokeWidth="1"
                strokeDasharray="6 4"
                opacity="0.55"
              />

              {/* Concrete Foundation Pad */}
              <polygon
                points="28,215 524,215 538,248 16,248"
                fill={`url(#${concreteGradId})`}
                stroke="#334155"
                strokeWidth="1.6"
              />
              <rect
                x="16"
                y="248"
                width="522"
                height="12"
                rx="2"
                fill="#475569"
                stroke="#1e293b"
                strokeWidth="1.4"
              />

              {/* Chamfered Steel Baseplate / Skid (top exactly at y = SKID_TOP_Y = 193) */}
              <path
                d={`M 36 ${SKID_TOP_Y} L 512 ${SKID_TOP_Y} L 520 215 L 28 215 Z`}
                fill={`url(#${skidGradId})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              <line
                x1="38"
                y1={SKID_TOP_Y + 2}
                x2="510"
                y2={SKID_TOP_Y + 2}
                stroke="rgba(226,232,240,0.45)"
                strokeWidth="1.8"
              />
              {/* Skid anchor bolts */}
              {[52, 178, 306, 488].map((bx) => (
                <rect
                  key={bx}
                  x={bx}
                  y={SKID_TOP_Y + 12}
                  width="10"
                  height="6"
                  rx="1"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
              ))}

              {/* Reusable 3D Ribbed Electric Motor — feet sit FLUSH at y = 193 */}
              <g transform="translate(18, 42)">
                <svg width="228" height="180" viewBox="0 0 380 300">
                  <RibbedMotorUnitSvg
                    failed={isFailed && layer !== 'human'}
                    label="Motor M-204"
                  />
                </svg>
              </g>

              {/* Flexible Coupling Assembly (centered on SHAFT_CY = 142) */}
              <g>
                <rect
                  x="222"
                  y={SHAFT_CY - 19}
                  width="10"
                  height="38"
                  rx="2"
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                <rect
                  x="232"
                  y={SHAFT_CY - 14}
                  width="12"
                  height="28"
                  rx="2"
                  fill={showMisalignment ? '#f59e0b' : '#334155'}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <rect
                  x="244"
                  y={SHAFT_CY - 19}
                  width="10"
                  height="38"
                  rx="2"
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                {/* Guard outline (dashed) concealing the grease point */}
                <rect
                  x="216"
                  y={SHAFT_CY - 31}
                  width="86"
                  height="52"
                  rx="6"
                  fill={showMisalignment ? 'rgba(245,158,11,0.14)' : 'none'}
                  stroke={showMisalignment ? '#d97706' : '#64748b'}
                  strokeWidth={showMisalignment ? '2.2' : '1.3'}
                  strokeDasharray="5 3"
                />
              </g>

              {/* Main Pump Shaft (with angular misalignment shift in Human mode) */}
              <g
                style={{
                  transform: showMisalignment
                    ? 'translateY(-4px) rotate(-1.6deg)'
                    : 'none',
                  transformOrigin: '248px 142px',
                  transformBox: 'view-box',
                  transition: 'transform 350ms ease',
                }}
              >
                <rect
                  x="254"
                  y={SHAFT_CY - 7}
                  width="126"
                  height="14"
                  rx="2"
                  fill={`url(#${shaftGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                {/* Torsional fracture jagged gap when layer === 'shaft' */}
                {showCrack && (
                  <g>
                    <path
                      d={`M 278 ${SHAFT_CY - 9} L 284 ${SHAFT_CY - 2} L 276 ${SHAFT_CY + 3} L 285 ${SHAFT_CY + 9}`}
                      fill="none"
                      stroke="#dc2626"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M 279 ${SHAFT_CY - 8} L 285 ${SHAFT_CY - 2} L 277 ${SHAFT_CY + 3} L 286 ${SHAFT_CY + 8}`}
                      fill="none"
                      stroke="#fef08a"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>

              {/* Bearing Pedestal / Housing (feet sit FLUSH on SKID_TOP_Y = 193) */}
              <g>
                {/* Pedestal legs */}
                <path
                  d={`M 300 ${SHAFT_CY + 24} L 348 ${SHAFT_CY + 24} L 358 ${SKID_TOP_Y} L 290 ${SKID_TOP_Y} Z`}
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                {/* Bearing outer housing */}
                <rect
                  x="298"
                  y={SHAFT_CY - 26}
                  width="52"
                  height="52"
                  rx="6"
                  fill={showFix ? '#065f46' : showHeat ? '#7f1d1d' : '#475569'}
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                {/* Bearing balls cutaway */}
                {[SHAFT_CY - 14, SHAFT_CY + 14].map((by) => (
                  <circle
                    key={by}
                    cx="324"
                    cy={by}
                    r="6"
                    fill={showHeat ? '#fca5a5' : '#e2e8f0'}
                    stroke="#0f172a"
                    strokeWidth="1.4"
                  />
                ))}
                {/* Thermal Glow */}
                {showHeat && (
                  <circle
                    cx="324"
                    cy={SHAFT_CY}
                    r="42"
                    fill={`url(#${heatGlowId})`}
                    className="gf-pulse-heat motion-reduce:animate-none"
                  />
                )}
                {/* Hidden grease nipple on bearing top */}
                <rect
                  x="319"
                  y={SHAFT_CY - 36}
                  width="10"
                  height="10"
                  rx="1.5"
                  fill={showFix ? '#10b981' : '#f59e0b'}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
              </g>

              {/* Remote Grease Extension Line (ONLY in Latent Fix mode) */}
              {showFix && (
                <g>
                  <path
                    d={`M 324 ${SHAFT_CY - 36} L 324 62 L 222 62`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="184"
                    y="48"
                    width="42"
                    height="26"
                    rx="4"
                    fill="#065f46"
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="220"
                    cy="61"
                    r="5.5"
                    fill="#34d399"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  <text
                    x="205"
                    y="40"
                    textAnchor="middle"
                    fill="#065f46"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    REMOTE LUBE
                  </text>
                </g>
              )}

              {/* Pump Support Foot (FLUSH on SKID_TOP_Y = 193) */}
              <path
                d={`M 388 ${SHAFT_CY + 30} L 434 ${SHAFT_CY + 30} L 444 ${SKID_TOP_Y} L 378 ${SKID_TOP_Y} Z`}
                fill={`url(#${steelGradId})`}
                stroke="#0f172a"
                strokeWidth="1.8"
              />

              {/* Centrifugal Pump Volute (correct flow: horizontal IN at eye, vertical OUT at top) */}
              <g>
                {/* Vertical Discharge Nozzle (OUT at top) */}
                <rect
                  x="398"
                  y="44"
                  width="26"
                  height="64"
                  rx="2"
                  fill={`url(#${pipeGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                {/* Discharge Flange */}
                <rect
                  x="388"
                  y="40"
                  width="46"
                  height="9"
                  rx="2"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                {/* Discharge arrow */}
                <path
                  d="M 411 33 L 411 16 M 404 23 L 411 15 L 418 23"
                  fill="none"
                  stroke="#0369a1"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="426"
                  y="24"
                  fill="#0369a1"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="monospace"
                >
                  OUT
                </text>

                {/* Pump Casing Volute */}
                <circle
                  cx="411"
                  cy={SHAFT_CY}
                  r="42"
                  fill={
                    showFix
                      ? `url(#${voluteGradId})`
                      : `url(#${voluteHotGradId})`
                  }
                  stroke="#0f172a"
                  strokeWidth="2.2"
                />
                {/* Spinning Impeller (view-box fixed origin!) */}
                <g
                  className={
                    showFix
                      ? 'gf-spin-fast motion-reduce:animate-none'
                      : undefined
                  }
                  style={{
                    transformOrigin: `411px ${SHAFT_CY}px`,
                    transformBox: 'view-box',
                  }}
                >
                  <circle cx="411" cy={SHAFT_CY} r="28" fill="none" />
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <line
                      key={deg}
                      x1="411"
                      y1={SHAFT_CY}
                      x2={411 + Math.cos((deg * Math.PI) / 180) * 24}
                      y2={SHAFT_CY + Math.sin((deg * Math.PI) / 180) * 24}
                      stroke={showFix ? '#e0f2fe' : '#94a3b8'}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  ))}
                  <circle
                    cx="411"
                    cy={SHAFT_CY}
                    r="8"
                    fill="#1e293b"
                    stroke="#e2e8f0"
                    strokeWidth="1.6"
                  />
                </g>

                {/* Horizontal Suction Nozzle (IN at eye) */}
                <rect
                  x="440"
                  y={SHAFT_CY - 14}
                  width="56"
                  height="28"
                  rx="2"
                  fill={`url(#${pipeGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <rect
                  x="494"
                  y={SHAFT_CY - 22}
                  width="9"
                  height="44"
                  rx="2"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                <path
                  d={`M 538 ${SHAFT_CY} L 512 ${SHAFT_CY} M 519 ${SHAFT_CY - 6} L 511 ${SHAFT_CY} L 519 ${SHAFT_CY + 6}`}
                  fill="none"
                  stroke="#0369a1"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="524"
                  y={SHAFT_CY - 12}
                  textAnchor="middle"
                  fill="#0369a1"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="monospace"
                >
                  IN
                </text>
              </g>

              {/* Layer Callout Pin inside SVG (compact, English/numeric only) */}
              {showCrack && (
                <g>
                  <line
                    x1="281"
                    y1={SHAFT_CY - 12}
                    x2="281"
                    y2="74"
                    stroke="#b91c1c"
                    strokeWidth="1.8"
                    strokeDasharray="3 2"
                  />
                  <rect
                    x="220"
                    y="48"
                    width="122"
                    height="24"
                    rx="4"
                    fill="#991b1b"
                  />
                  <text
                    x="281"
                    y="64"
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    TORSIONAL SHEAR
                  </text>
                </g>
              )}

              {showHeat && layer === 'heat' && (
                <g>
                  <line
                    x1="324"
                    y1={SHAFT_CY - 38}
                    x2="324"
                    y2="70"
                    stroke="#c2410c"
                    strokeWidth="1.8"
                    strokeDasharray="3 2"
                  />
                  <rect
                    x="266"
                    y="46"
                    width="116"
                    height="24"
                    rx="4"
                    fill="#9a3412"
                  />
                  <text
                    x="324"
                    y="62"
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    HOT 132°C // DRY
                  </text>
                </g>
              )}

              {showMisalignment && (
                <g>
                  <line
                    x1="260"
                    y1={SHAFT_CY - 34}
                    x2="260"
                    y2="70"
                    stroke="#b45309"
                    strokeWidth="1.8"
                    strokeDasharray="3 2"
                  />
                  <rect
                    x="184"
                    y="46"
                    width="152"
                    height="24"
                    rx="4"
                    fill="#92400e"
                  />
                  <text
                    x="260"
                    y="62"
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    HIDDEN POINT // 0.35 mm
                  </text>
                </g>
              )}

              {/* Baseplate label */}
              <text
                x="280"
                y="236"
                textAnchor="middle"
                fill="#0f172a"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
              >
                P-204 COOLING WATER PUMP SKID
              </text>
            </svg>
          </div>

          {/* Crisp #0f172a KPI Readout Bar (dir="ltr" wrapping number + unit together) */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
              <div className="text-[10px] font-semibold text-slate-300">
                {isAr ? 'حرارة المحمل' : 'Bearing Temp'}
              </div>
              <div
                dir="ltr"
                className={`mt-0.5 font-mono text-sm font-bold ${
                  showFix
                    ? 'text-emerald-300'
                    : showMisalignment
                      ? 'text-amber-300'
                      : 'text-rose-300'
                }`}
              >
                {active.bearingTemp}
              </div>
            </div>
            <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
              <div className="text-[10px] font-semibold text-slate-300">
                {isAr ? 'الاهتزاز RMS' : 'Vibration RMS'}
              </div>
              <div
                dir="ltr"
                className={`mt-0.5 font-mono text-sm font-bold ${
                  showFix
                    ? 'text-emerald-300'
                    : showMisalignment
                      ? 'text-amber-300'
                      : 'text-rose-300'
                }`}
              >
                {active.vibrationRms}
              </div>
            </div>
            <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
              <div className="text-[10px] font-semibold text-slate-300">
                {isAr ? 'حماية المصنع' : 'Plant Shield'}
              </div>
              <div
                dir="ltr"
                className={`mt-0.5 font-mono text-sm font-bold ${
                  showFix
                    ? 'text-emerald-300'
                    : showMisalignment
                      ? 'text-amber-300'
                      : 'text-rose-300'
                }`}
              >
                {active.plantProtection}
              </div>
            </div>
          </div>
        </div>

        {/* Diagnostic Finding Panel */}
        <div
          className={`sm:col-span-5 flex flex-col justify-between rounded-lg border ${active.borderClass} bg-[#FBF9F4] p-4 dark:bg-slate-900/90`}
        >
          <div>
            <span
              className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold ${active.badgeBg}`}
            >
              {active.badge}
            </span>
            <h4 className="mt-2 text-base font-extrabold text-slate-900 dark:text-slate-100">
              {active.title}
            </h4>
            <p className="mt-1 text-xs font-bold text-slate-600 dark:text-slate-300">
              {active.question}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {active.finding}
            </p>

            <div className="mt-3 rounded-md border border-slate-300 bg-[#EFECE4] p-2.5 text-xs dark:border-slate-700 dark:bg-slate-800/70">
              <div className="font-bold text-slate-700 dark:text-slate-200">
                {isAr ? 'الدليل الفيزيائي:' : 'Verified Evidence:'}
              </div>
              <div className="mt-0.5 text-slate-800 dark:text-slate-300">
                {active.evidence}
              </div>
            </div>
          </div>

          <div className="mt-3 space-y-2 border-t border-slate-300 pt-3 dark:border-slate-700">
            <div className="text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {isAr ? 'الإجراء عند هذا العمق: ' : 'Action at this depth: '}
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {active.action}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-600 dark:text-slate-300">
                {isAr ? 'خطر التكرار:' : 'Recurrence Risk:'}
              </span>
              <span className={`font-extrabold ${active.accentText}`}>
                {active.recurrenceRisk}
              </span>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'انتقل بين الطبقات الأربع لتتابع كيف يكشف التحليل المنظم الخلل النظامي المختبئ خلف كسر المعدن.'
          : 'Step through the four layers to trace how structured RCA exposes the systemic gap hiding behind broken metal.'}
      </figcaption>
    </figure>
  );
}
