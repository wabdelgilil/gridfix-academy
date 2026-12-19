import { useState } from 'react';

interface RcaPumpFailureVisualProps {
  lang?: 'ar' | 'en';
}

type RcaDepth = 'physical' | 'human' | 'latent';

export default function RcaPumpFailureVisual({
  lang = 'ar',
}: RcaPumpFailureVisualProps) {
  const [depth, setDepth] = useState<RcaDepth>('physical');
  const isAr = lang === 'ar';

  const levels: Record<
    RcaDepth,
    {
      badge: string;
      title: string;
      question: string;
      finding: string;
      action: string;
      recurrenceRisk: string;
      plantImpact: string;
      accent: string;
      border: string;
      bg: string;
    }
  > = {
    physical: {
      badge: isAr ? 'المستوى 1 // السبب المادي' : 'LEVEL 1 // PHYSICAL CAUSE',
      title: isAr
        ? 'انكسار عمود المضخة وقفل المحمل'
        : 'Sheared Pump Shaft & Seized Bearing',
      question: isAr
        ? 'ماذا حدث للمعدن فيزيائياً؟'
        : 'What physically happened to the hardware?',
      finding: isAr
        ? 'تآكل حاد في كرات المحمل (Bearing) نتيجة جفاف الشحم وارتفاع الحرارة إلى 138°C، مما أدى إلى قفل المحمل والتواء العمود وانكساره.'
        : 'Severe bearing race wear from grease starvation pushed temperature to 138°C, seizing the bearing and shearing the shaft under torsion.',
      action: isAr
        ? 'تغيير العمود والمحمل فقط وإعادة التشغيل.'
        : 'Replace shaft and bearing only, then restart.',
      recurrenceRisk: isAr ? 'تكرار خلال 3 أسابيع' : 'Recurs in 3 weeks',
      plantImpact: isAr ? 'حماية للمصنع: 0%' : 'Plant Protection: 0%',
      accent: 'text-rose-400',
      border: 'border-rose-500/40',
      bg: 'bg-rose-500/10',
    },
    human: {
      badge: isAr ? 'المستوى 2 // السبب البشري' : 'LEVEL 2 // HUMAN CAUSE',
      title: isAr
        ? 'تخطي نقطة التشحيم في الجولة الوقائية'
        : 'Lubrication Point Skipped on PM Round',
      question: isAr
        ? 'ما التصرف البشري الذي سبّب الجفاف؟'
        : 'What human action led to starvation?',
      finding: isAr
        ? 'الفني لم يضخ الشحم في المحمل الخلفي لأن نقطة التشحيم مخفية خلف غطاء الحماية ولم تكن واضحة أثناء الجولة.'
        : 'The technician missed the rear bearing because the grease nipple is concealed behind a coupling guard.',
      action: isAr
        ? 'لوم الفني وتوجيه إنذار شفهي (خطأ إداري شائع).'
        : 'Reprimand the technician (common management trap).',
      recurrenceRisk: isAr ? 'تكرار مع الفني التالي' : 'Recurs with next tech',
      plantImpact: isAr ? 'حماية للمصنع: 15%' : 'Plant Protection: 15%',
      accent: 'text-amber-400',
      border: 'border-amber-500/40',
      bg: 'bg-amber-500/10',
    },
    latent: {
      badge: isAr
        ? 'المستوى 3 // السبب الكامن المؤسسي'
        : 'LEVEL 3 // LATENT CAUSE',
      title: isAr
        ? 'غياب بطاقة المهمة (Job Package) وإجراءات SOP'
        : 'Missing Job Package & Written SOP',
      question: isAr
        ? 'لماذا سمح النظام بحدوث الخطأ؟'
        : 'Why did the management system allow it?',
      finding: isAr
        ? 'لا توجد بطاقة صيانة توضح نقاط التشحيم المخفية، ولم يتم تركيب وصلة تشحيم خارجية ممتدة (Remote Grease Line) أو تحديث نظام CMMS.'
        : 'No PM job package documented hidden points, and no remote grease extension line was installed or tracked in CMMS.',
      action: isAr
        ? 'تحديث SOP + تعديل بطاقة CMMS + تركيب وصلة تشحيم خارجية على 12 مضخة مماثلة.'
        : 'Update SOP + CMMS card + install remote grease lines across all 12 sister pumps.',
      recurrenceRisk: isAr
        ? 'منع نهائي (0% تكرار)'
        : 'Eliminated (0% recurrence)',
      plantImpact: isAr ? 'حماية للمصنع: 100%' : 'Plant Protection: 100%',
      accent: 'text-emerald-400',
      border: 'border-emerald-500/40',
      bg: 'bg-emerald-500/10',
    },
  };

  const active = levels[depth];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              depth === 'latent'
                ? 'bg-emerald-400'
                : depth === 'human'
                  ? 'bg-amber-400'
                  : 'bg-rose-400'
            }`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'RCA FORENSICS // مختبر تشريح الأعطال ومستويات الأسباب الثلاثة'
              : 'RCA FORENSICS // THREE-LEVEL ROOT CAUSE LAB'}
          </span>
        </div>

        <div className="flex flex-wrap rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          {(
            [
              ['physical', isAr ? '1. السبب المادي' : '1. Physical'],
              ['human', isAr ? '2. السبب البشري' : '2. Human'],
              ['latent', isAr ? '3. السبب الكامن (الحل)' : '3. Latent (Fix)'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setDepth(key)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                depth === key
                  ? key === 'latent'
                    ? 'bg-emerald-600 text-white'
                    : key === 'human'
                      ? 'bg-amber-600 text-white'
                      : 'bg-rose-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-12 sm:p-6">
        <div className="sm:col-span-5 flex flex-col justify-between rounded-lg border border-slate-800 bg-[#101720] p-4">
          <div className="font-mono text-[11px] text-slate-400 mb-2">
            {isAr
              ? 'مقطع تشريحي: المضخة P-204'
              : 'CUTAWAY: CENTRIFUGAL PUMP P-204'}
          </div>
          <svg viewBox="0 0 300 165" className="w-full h-auto">
            <rect
              x="20"
              y="95"
              width="260"
              height="45"
              rx="4"
              fill="#17212e"
              stroke="#334155"
            />
            <rect
              x="40"
              y="42"
              width="75"
              height="53"
              rx="4"
              fill="#1e293b"
              stroke="#475569"
            />
            <rect x="115" y="60" width="95" height="16" fill="#64748b" />
            <line
              x1="158"
              y1="56"
              x2="164"
              y2="80"
              stroke={depth === 'latent' ? '#10b981' : '#f43f5e'}
              strokeWidth="3"
            />
            <rect
              x="195"
              y="46"
              width="34"
              height="45"
              rx="3"
              fill={depth === 'latent' ? '#064e3b' : '#4c0519'}
              stroke={depth === 'latent' ? '#10b981' : '#f43f5e'}
              strokeWidth="2"
            />
            <rect
              x="170"
              y="32"
              width="72"
              height="18"
              rx="2"
              fill="none"
              stroke={depth === 'human' ? '#f59e0b' : '#475569'}
              strokeDasharray="4 2"
            />
            {depth === 'latent' && (
              <path
                d="M 212 46 L 212 20 L 258 20"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              />
            )}
            <circle
              cx={depth === 'latent' ? 258 : 212}
              cy={depth === 'latent' ? 20 : 42}
              r="5"
              fill={depth === 'latent' ? '#10b981' : '#f59e0b'}
            />
            <text
              x="52"
              y="72"
              fill="#94a3b8"
              fontSize="10"
              fontFamily="monospace"
            >
              MOTOR
            </text>
            <text
              x="197"
              y="114"
              fill="#cbd5e1"
              fontSize="9.5"
              fontFamily="monospace"
            >
              {depth === 'latent' ? 'REMOTE LUBE OK' : 'SEIZED 138°C'}
            </text>
          </svg>
          <div className="mt-3 flex items-center justify-between text-xs border-t border-slate-800 pt-2.5">
            <span className={active.accent}>{active.recurrenceRisk}</span>
            <span className="font-mono text-slate-300">
              {active.plantImpact}
            </span>
          </div>
        </div>

        <div
          className={`sm:col-span-7 rounded-lg border ${active.border} ${active.bg} p-4 sm:p-5`}
        >
          <div className={`font-mono text-xs font-bold ${active.accent}`}>
            {active.badge}
          </div>
          <h4 className="mt-1.5 text-lg font-bold text-white">
            {active.title}
          </h4>
          <p className="mt-1 text-xs font-semibold text-slate-300">
            {active.question}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">
            {active.finding}
          </p>

          <div className="mt-4 rounded-md border border-slate-700/70 bg-[#0b1016]/90 p-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {isAr
                ? 'الإجراء المتخذ في هذا المستوى:'
                : 'Action Taken at This Level:'}
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-100">
              {active.action}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
