import { useEffect, useId, useState } from 'react';

interface PfBearingTimelineVisualProps {
  lang?: 'ar' | 'en';
}

interface Stage {
  maxDay: number;
  techAr: string;
  techEn: string;
  actionAr: string;
  actionEn: string;
  cost: string;
  temp: string;
  vib: string;
  dbUv: string;
  color: string;
  bgClass: string;
  descAr: string;
  descEn: string;
}

const STAGES: Stage[] = [
  {
    maxDay: 4,
    techAr: 'حالة سليمة (قبل النقطة P)',
    techEn: 'Healthy Baseline (Before Point P)',
    actionAr: 'استمرار المراقبة الدورية العادية',
    actionEn: 'Continue standard route monitoring',
    cost: '1x',
    temp: '54 °C',
    vib: '1.6 mm/s',
    dbUv: '12 dBµV',
    color: '#16a34a',
    bgClass: 'border-emerald-600 bg-emerald-50/90 dark:bg-emerald-950/40',
    descAr:
      'طبقة التزييت تفصل الكرات الفولاذية عن المسار بالكامل؛ لا يوجد تلامس معدني أو شروخ مجهرية.',
    descEn:
      'Oil film fully separates the steel balls from the raceway; zero metal-to-metal contact or micro-cracks.',
  },
  {
    maxDay: 10,
    techAr: 'الموجات فوق الصوتية (Ultrasound — Point P)',
    techEn: 'Ultrasound Detection (Point P)',
    actionAr: 'إعادة تزييت دقيقة بكمية محسوبة',
    actionEn: 'Precision relubrication task',
    cost: '1x',
    temp: '56 °C',
    vib: '1.9 mm/s',
    dbUv: '34 dBµV',
    color: '#0284c7',
    bgClass: 'border-sky-600 bg-sky-50/90 dark:bg-sky-950/40',
    descAr:
      'أول انخفاض في سماكة فيلم الشحم يولد احتكاكاً فوق صوتي غير مسموع للأذن؛ معالجة سريعة تعيد المحمل لطبيعته.',
    descEn:
      'Early grease film breakdown creates inaudible ultrasonic friction; precision lubrication arrests wear at 1x cost.',
  },
  {
    maxDay: 17,
    techAr: 'تحليل الاهتزازات (Vibration Spectrum)',
    techEn: 'Vibration Analysis (FFT / Envelope)',
    actionAr: 'جدولة استبدال المحمل في توقف مخطط',
    actionEn: 'Schedule bearing swap during planned outage',
    cost: '3x',
    temp: '61 °C',
    vib: '3.8 mm/s',
    dbUv: '46 dBµV',
    color: '#1482DB',
    bgClass: 'border-[#1482DB] bg-blue-50/90 dark:bg-blue-950/40',
    descAr:
      'ظهور نقر تعب سطحي (Micro-spalling) على المسار الخارجي يرفع تردد BPFO بوضوح دون تضرر عمود الدوران.',
    descEn:
      'Fatigue micro-spalling on the outer race raises the BPFO frequency clearly while the shaft remains undamaged.',
  },
  {
    maxDay: 22,
    techAr: 'تحليل الشحم وبرادة التآكل (Tribology)',
    techEn: 'Grease & Wear Debris Analysis',
    actionAr: 'حجز قطعة الغيار الفوري وتحضير خطة العمل',
    actionEn: 'Reserve spare bearing and finalize work pack',
    cost: '5x',
    temp: '69 °C',
    vib: '5.1 mm/s',
    dbUv: '55 dBµV',
    color: '#d97706',
    bgClass: 'border-amber-600 bg-amber-50/90 dark:bg-amber-950/40',
    descAr:
      'رقائق حديدية مجهرية تنفصل داخل الشحم نتيجة اتساع الحفرة السطحية؛ المهلة المتبقية تتقلص سريعاً.',
    descEn:
      'Microscopic iron flakes shear into the grease as spalling widens; planning lead time shrinks rapidly.',
  },
  {
    maxDay: 26,
    techAr: 'التصوير الحراري (IR Thermography)',
    techEn: 'Infrared Thermography',
    actionAr: 'تجهيز تصاريح إيقاف طارئ منسّق',
    actionEn: 'Prepare coordinated urgent shutdown permits',
    cost: '10x',
    temp: '84 °C',
    vib: '7.4 mm/s',
    dbUv: '63 dBµV',
    color: '#ea580c',
    bgClass: 'border-orange-600 bg-orange-50/90 dark:bg-orange-950/40',
    descAr:
      'ارتفاع الحرارة بأكثر من 25 درجة مئوية فوق المعدل الطبيعي بسبب الاحتكاك العنيف؛ خطر تلف بيت المحمل وشيك.',
    descEn:
      'Surface temperature rises over 25 °C above baseline from severe sliding friction; housing damage is imminent.',
  },
  {
    maxDay: 29,
    techAr: 'الحواس البشرية (ضجيج وسخونة ودخان)',
    techEn: 'Human Senses (Audible Noise & Smoke)',
    actionAr: 'إيقاف فوري لحماية المشغلين والعمود',
    actionEn: 'Immediate controlled stop for safety',
    cost: '30x',
    temp: '98 °C',
    vib: '11.2 mm/s',
    dbUv: '74 dBµV',
    color: '#dc2626',
    bgClass: 'border-red-600 bg-red-50/90 dark:bg-red-950/40',
    descAr:
      'صوت طحن معدني واضح بالعين والأذن مع رائحة احتراق الشحم؛ ساعات معدودة قبل الانحشار الكامل.',
    descEn:
      'Clear audible grinding and burnt-grease odor; only hours remain before catastrophic seizure.',
  },
  {
    maxDay: 30,
    techAr: 'النقطة F — انحشار وتوقف وظيفي',
    techEn: 'Point F — Functional Failure & Seizure',
    actionAr: 'إصلاح طارئ واستبدال المحمل والعمود',
    actionEn: 'Emergency overhaul of bearing and shaft',
    cost: '60x+',
    temp: '124 °C',
    vib: 'FAULT',
    dbUv: 'ALARM',
    color: '#991b1b',
    bgClass: 'border-rose-800 bg-rose-100/90 dark:bg-rose-950/70',
    descAr:
      'تكسر قفص الكرات وانحشار المحمل 6312 وتوقف الخط مع تلف ثانوي محتمل في العمود والمحرك.',
    descEn:
      'Retainer cage fractures and bearing 6312 seizes, halting production with likely shaft and motor damage.',
  },
];

const BALL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export default function PfBearingTimelineVisual({
  lang = 'ar',
}: PfBearingTimelineVisualProps) {
  const [day, setDay] = useState(1);
  const [playing, setPlaying] = useState(false);
  const isAr = lang === 'ar';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const outerId = `${uid}-outer`;
  const innerId = `${uid}-inner`;
  const ballId = `${uid}-ball`;
  const cageId = `${uid}-cage`;
  const heatId = `${uid}-heat`;
  const shaftId = `${uid}-shaft`;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setDay((prev) => {
        if (prev >= 30) {
          setPlaying(false);
          return 30;
        }
        return prev + 1;
      });
    }, 260);
    return () => window.clearInterval(timer);
  }, [playing]);

  const stage =
    STAGES.find((s) => day <= s.maxDay) ?? STAGES[STAGES.length - 1];
  const crackLevel = Math.max(0, Math.min(1, (day - 5) / 25));
  const isUltrasound = day >= 5 && day <= 17;
  const isSevere = day >= 24;
  const isFailed = day === 30;
  const daysLeft = Math.max(0, 30 - day);

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الهدف التعليمي: تتبّع التطور الفيزيائي داخل محمل 6312 عبر 30 يوماً من النقطة P حتى النقطة F وتضاعف تكلفة التدخل.'
            : 'Learning objective: Track 30-day physical degradation inside bearing 6312 from Point P to Point F and watch repair cost escalate.'}
        </span>
        <button
          type="button"
          onClick={() => {
            if (day >= 30) setDay(1);
            setPlaying((p) => !p);
          }}
          className="cursor-pointer rounded-md border border-[#1482DB] bg-[#1482DB] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-[#0f6fc0] motion-reduce:transition-none"
        >
          {playing
            ? isAr
              ? 'إيقاف مؤقت'
              : 'Pause'
            : day >= 30
              ? isAr
                ? 'إعادة المحاكاة'
                : 'Replay 30d'
              : isAr
                ? 'تشغيل الـ 30 يوماً'
                : 'Play 30 Days'}
        </button>
      </div>

      <div className="grid gap-4 p-5 lg:grid-cols-12 lg:items-center">
        {/* 3D Cutaway Bearing Drafting Canvas */}
        <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-7">
          <svg
            viewBox="0 0 460 230"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقطع ثلاثي الأبعاد لمحمل كروي 6312 يوضح مراحل التدهور على منحنى P-F'
                : '3D cutaway of ball bearing 6312 illustrating P-F degradation stages'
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
              <radialGradient id={outerId} cx="36%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="46%" stopColor="#64748b" />
                <stop offset="86%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id={innerId} cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="52%" stopColor="#475569" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id={ballId} cx="30%" cy="26%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="42%" stopColor="#cbd5e1" />
                <stop offset="78%" stopColor="#475569" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <linearGradient id={cageId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fcd34d" />
                <stop offset="55%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <radialGradient id={shaftId} cx="35%" cy="35%" r="68%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="55%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id={heatId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={stage.color} stopOpacity="0.65" />
                <stop offset="100%" stopColor={stage.color} stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="460" height="230" fill={`url(#${gridId})`} rx="6" />

            {/* Top tag */}
            <text
              x="16"
              y="22"
              fill="#334155"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
            >
              BEARING 6312-2Z • CUTAWAY
            </text>
            <text
              x="292"
              y="22"
              textAnchor="end"
              fill={stage.color}
              fontSize="10"
              fontFamily="monospace"
              fontWeight="800"
            >
              DAY {day}/30 • LEFT {daysLeft}d
            </text>

            {/* Steel base pedestal & ground shadow */}
            <ellipse
              cx="154"
              cy="208"
              rx="92"
              ry="8"
              fill="rgba(15,23,42,0.2)"
            />
            <rect
              x="98"
              y="188"
              width="112"
              height="16"
              rx="2"
              fill="#475569"
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            <rect
              x="110"
              y="182"
              width="88"
              height="8"
              rx="1.5"
              fill="#64748b"
              stroke="#0f172a"
              strokeWidth="1.2"
            />

            {/* Bearing cutaway assembly */}
            <g className={isSevere && !isFailed ? 'gf-wobble' : undefined}>
              {/* Thermal glow starting at oil/IR stages */}
              {day >= 20 && (
                <circle
                  cx="154"
                  cy="112"
                  r={78 + crackLevel * 14}
                  fill={`url(#${heatId})`}
                  className="gf-pulse-heat"
                />
              )}

              {/* Ultrasound sensor probe & arcs */}
              {isUltrasound && (
                <g aria-hidden="true">
                  <rect
                    x="148"
                    y="22"
                    width="12"
                    height="14"
                    rx="2"
                    fill="#0284c7"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="154"
                    y1="36"
                    x2="154"
                    y2="44"
                    stroke="#0f172a"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 136 46 Q 154 58 172 46"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="1.8"
                    opacity="0.7"
                  />
                  <path
                    d="M 126 52 Q 154 68 182 52"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.4"
                    opacity="0.55"
                  />
                </g>
              )}

              {/* Rear depth bevel ring */}
              <circle
                cx="157"
                cy="115"
                r="76"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="1.6"
              />
              {/* Outer race steel body */}
              <circle
                cx="154"
                cy="112"
                r="76"
                fill={`url(#${outerId})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              {/* Grease raceway channel */}
              <circle
                cx="154"
                cy="112"
                r="60"
                fill={day >= 18 ? '#3b1d12' : '#0f172a'}
                stroke="#334155"
                strokeWidth="1.5"
              />
              {/* Metallic grease film highlight ring */}
              <circle
                cx="154"
                cy="112"
                r="48"
                fill="none"
                stroke={
                  day <= 4
                    ? 'rgba(52,211,153,0.45)'
                    : day <= 17
                      ? 'rgba(56,189,248,0.35)'
                      : 'rgba(249,115,22,0.45)'
                }
                strokeWidth="14"
              />

              {/* Spinning brass retainer cage + 8 steel balls */}
              <g
                className={isFailed ? undefined : 'gf-spin'}
                style={{
                  transformBox: 'view-box',
                  transformOrigin: '154px 112px',
                }}
              >
                <circle
                  cx="154"
                  cy="112"
                  r="48"
                  fill="none"
                  stroke={`url(#${cageId})`}
                  strokeWidth="4.2"
                  strokeDasharray={isFailed ? '14 14' : '22 10'}
                />
                {BALL_ANGLES.map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={154 + Math.cos(rad) * 48}
                      cy={112 + Math.sin(rad) * 48}
                      r="10.4"
                      fill={`url(#${ballId})`}
                      stroke="#0f172a"
                      strokeWidth="1.2"
                    />
                  );
                })}
              </g>

              {/* Inner race */}
              <circle
                cx="154"
                cy="112"
                r="35"
                fill={`url(#${innerId})`}
                stroke="#0f172a"
                strokeWidth="2"
              />
              {/* Steel shaft bore */}
              <circle
                cx="154"
                cy="112"
                r="21"
                fill={`url(#${shaftId})`}
                stroke="#64748b"
                strokeWidth="1.6"
              />
              {/* Keyway notch on shaft */}
              <rect x="150" y="89" width="8" height="6" rx="1" fill="#0f172a" />

              {/* Growing outer-race fatigue spall / crack */}
              {day >= 6 && (
                <path
                  d={`M 140 ${168 - crackLevel * 3} L ${154 + crackLevel * 12} ${164 + crackLevel * 4} L ${164 + crackLevel * 22} ${154 - crackLevel * 4}`}
                  fill="none"
                  stroke={day >= 22 ? '#fef08a' : '#fb923c'}
                  strokeWidth={1.6 + crackLevel * 2.4}
                  strokeLinecap="round"
                />
              )}

              {/* Metallic debris specks in grease at oil/tribology stage */}
              {day >= 18 && (
                <g fill="#fbbf24" opacity={Math.min(1, (day - 17) / 8)}>
                  <circle cx="122" cy="146" r="1.8" />
                  <circle cx="178" cy="152" r="2.1" />
                  <circle cx="164" cy="160" r="1.5" />
                  <circle cx="136" cy="158" r="1.9" />
                  <circle cx="188" cy="138" r="1.6" />
                </g>
              )}

              {/* Catastrophic fracture crack at Point F */}
              {isFailed && (
                <path
                  d="M 110 86 L 144 106 L 136 128 L 194 148"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
              )}
            </g>

            {/* Right compact matte digital readout card */}
            <g transform="translate(306, 28)">
              <rect
                x="0"
                y="0"
                width="138"
                height="174"
                rx="8"
                fill="#0f172a"
                stroke={stage.color}
                strokeWidth="2"
              />
              <text
                x="69"
                y="22"
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="700"
                fill="#94a3b8"
              >
                COST INDEX
              </text>
              <text
                x="69"
                y="54"
                textAnchor="middle"
                fontSize="26"
                fontFamily="monospace"
                fontWeight="800"
                fill={stage.color}
              >
                {stage.cost}
              </text>
              <line
                x1="14"
                y1="66"
                x2="124"
                y2="66"
                stroke="#334155"
                strokeWidth="1"
              />
              <text
                x="16"
                y="88"
                fontSize="9"
                fontFamily="monospace"
                fill="#94a3b8"
              >
                ULTRASOUND
              </text>
              <text
                x="122"
                y="88"
                textAnchor="end"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
                fill="#38bdf8"
              >
                {stage.dbUv}
              </text>
              <text
                x="16"
                y="112"
                fontSize="9"
                fontFamily="monospace"
                fill="#94a3b8"
              >
                VIBRATION
              </text>
              <text
                x="122"
                y="112"
                textAnchor="end"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
                fill={isSevere ? '#f87171' : '#4ade80'}
              >
                {stage.vib}
              </text>
              <text
                x="16"
                y="136"
                fontSize="9"
                fontFamily="monospace"
                fill="#94a3b8"
              >
                TEMP
              </text>
              <text
                x="122"
                y="136"
                textAnchor="end"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
                fill={day >= 23 ? '#fb923c' : '#e2e8f0'}
              >
                {stage.temp}
              </text>
              <rect
                x="14"
                y="148"
                width="110"
                height="16"
                rx="3"
                fill={stage.color}
              />
              <text
                x="69"
                y="159.5"
                textAnchor="middle"
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="800"
                fill="#ffffff"
              >
                {day <= 4
                  ? 'NORMAL ZONE'
                  : day <= 17
                    ? 'EARLY P-F WINDOW'
                    : day <= 26
                      ? 'LATE WARNING'
                      : 'CRITICAL / F'}
              </text>
            </g>
          </svg>
        </div>

        {/* Stage Explanation & Cost Bar */}
        <div className="space-y-3.5 lg:col-span-5">
          <div
            className={`rounded-lg border-s-4 p-4 transition-colors ${stage.bgClass}`}
          >
            <div
              className="text-[11px] font-bold"
              style={{ color: stage.color }}
            >
              {isAr ? 'المرحلة النشطة على منحنى P-F' : 'Active P-F Window'}
            </div>
            <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
              {isAr ? stage.techAr : stage.techEn}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {isAr ? stage.descAr : stage.descEn}
            </p>
            <div className="mt-2.5 border-t border-slate-300/70 pt-2 text-[11px] font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200">
              {isAr
                ? `الإجراء الصحيح: ${stage.actionAr}`
                : `Action: ${stage.actionEn}`}
            </div>
          </div>

          <div className="rounded-lg border border-slate-300 bg-white/85 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600 dark:text-slate-300">
                {isAr ? 'مضاعف التكلفة النسبي:' : 'Relative Cost Multiplier:'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-sm"
                style={{ color: stage.color }}
              >
                {stage.cost}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-full rounded-full transition-all duration-300 motion-reduce:transition-none"
                style={{
                  width: `${Math.min(100, day === 30 ? 100 : (day / 30) * 86)}%`,
                  backgroundColor: stage.color,
                }}
              />
            </div>
            <div
              className="mt-1.5 flex justify-between font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400"
              dir="ltr"
            >
              <span>P (D5 • 1x)</span>
              <span>D15 (3x)</span>
              <span>F (D30 • 60x+)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slider footer */}
      <div className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/80">
        <label className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <span className="shrink-0 text-xs font-bold text-slate-800 dark:text-slate-200">
            {isAr ? 'اسحب لتغيير يوم الاكتشاف:' : 'Slide detection day:'}
          </span>
          <input
            type="range"
            min={1}
            max={30}
            value={day}
            onChange={(e) => {
              setPlaying(false);
              setDay(Number(e.target.value));
            }}
            className="w-full cursor-pointer accent-[#1482DB]"
          />
          <span
            dir="ltr"
            className="w-16 shrink-0 text-end font-mono text-xs font-bold text-slate-900 dark:text-slate-100"
          >
            Day {day}
          </span>
        </label>
      </div>
    </figure>
  );
}
