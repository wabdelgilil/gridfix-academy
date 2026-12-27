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
const RIVET_ANGLES = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];

export default function PfBearingTimelineVisual({
  lang = 'ar',
}: PfBearingTimelineVisualProps) {
  const [day, setDay] = useState(1);
  const [playing, setPlaying] = useState(false);
  const isAr = lang === 'ar';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const housingId = `${uid}-housing`;
  const deckId = `${uid}-deck`;
  const outerId = `${uid}-outer`;
  const innerId = `${uid}-inner`;
  const ballId = `${uid}-ball`;
  const cageId = `${uid}-cage`;
  const brassId = `${uid}-brass`;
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
  const isUltrasound = day >= 5 && day <= 10;
  const isVibration = day >= 11 && day <= 17;
  const isTribology = day >= 18;
  const isThermal = day >= 23;
  const isAudible = day >= 27;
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
        {/* 3D Cutaway Pillow-Block Bearing Drafting Canvas */}
        <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-7">
          <svg
            viewBox="0 0 460 232"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقطع ثلاثي الأبعاد لمحمل كروي 6312 داخل كرسي تثبيت حديدي يوضح مراحل التدهور على منحنى P-F'
                : '3D cutaway of ball bearing 6312 inside a bolted cast-iron pillow block illustrating P-F degradation stages'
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
              <linearGradient
                id={housingId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="45%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={deckId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="25%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <radialGradient id={outerId} cx="34%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="40%" stopColor="#94a3b8" />
                <stop offset="76%" stopColor="#475569" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id={innerId} cx="36%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="48%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id={ballId} cx="30%" cy="26%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="38%" stopColor="#e2e8f0" />
                <stop offset="76%" stopColor="#475569" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <linearGradient id={cageId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient id={brassId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="55%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <radialGradient id={shaftId} cx="34%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#475569" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id={heatId} cx="50%" cy="50%" r="50%">
                <stop
                  offset="0%"
                  stopColor={isFailed ? '#dc2626' : stage.color}
                  stopOpacity="0.68"
                />
                <stop offset="55%" stopColor={stage.color} stopOpacity="0.28" />
                <stop offset="100%" stopColor={stage.color} stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="460" height="232" fill={`url(#${gridId})`} rx="6" />

            {/* Top tag */}
            <text
              x="16"
              y="18"
              fill="#334155"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              BEARING 6312-2Z • PILLOW BLOCK
            </text>
            <text
              x="294"
              y="18"
              textAnchor="end"
              fill={stage.color}
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="800"
            >
              D{day}/30 • LEFT {daysLeft}d
            </text>

            {/* Ground shadow under baseplate */}
            <ellipse
              cx="154"
              cy="214"
              rx="122"
              ry="8"
              fill="rgba(15,23,42,0.22)"
            />

            {/* Chamfered steel deck plate flush at y=194 */}
            <rect
              x="36"
              y="194"
              width="236"
              height="16"
              rx="2"
              fill={`url(#${deckId})`}
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            <line
              x1="40"
              y1="196.5"
              x2="268"
              y2="196.5"
              stroke="rgba(255,255,255,0.36)"
              strokeWidth="1"
            />

            {/* Cast-iron pillow-block mounting ears flush on y=194 */}
            <path
              d="M 48 194 L 48 176 L 62 172 L 94 172 L 98 194 Z"
              fill={`url(#${housingId})`}
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            <path
              d="M 260 194 L 260 176 L 246 172 L 214 172 L 210 194 Z"
              fill={`url(#${housingId})`}
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            {/* Hex anchor bolts + washers on mounting ears */}
            {[72, 236].map((bx) => (
              <g key={bx}>
                <rect
                  x={bx - 8}
                  y="169"
                  width="16"
                  height="3"
                  rx="0.8"
                  fill="#94a3b8"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <rect
                  x={bx - 5.5}
                  y="163"
                  width="11"
                  height="6"
                  rx="1"
                  fill="#e2e8f0"
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <line
                  x1={bx - 2}
                  y1="163"
                  x2={bx - 2}
                  y2="169"
                  stroke="#64748b"
                  strokeWidth="0.8"
                />
                <line
                  x1={bx + 2}
                  y1="163"
                  x2={bx + 2}
                  y2="169"
                  stroke="#64748b"
                  strokeWidth="0.8"
                />
              </g>
            ))}

            {/* Cast-iron pillow-block bearing housing body & split-cap flanges */}
            <g className={isSevere && !isFailed ? 'gf-wobble' : undefined}>
              {/* Thermal glow halo behind/around housing at IR & later stages */}
              {isThermal && (
                <circle
                  cx="154"
                  cy="112"
                  r={84 + crackLevel * 14}
                  fill={`url(#${heatId})`}
                  className="gf-pulse-heat"
                />
              )}

              {/* Split-cap horizontal ear flanges at y=112 */}
              <rect
                x="56"
                y="98"
                width="24"
                height="28"
                rx="3"
                fill={`url(#${housingId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <rect
                x="228"
                y="98"
                width="24"
                height="28"
                rx="3"
                fill={`url(#${housingId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              {/* Split line seam */}
              <line
                x1="56"
                y1="112"
                x2="80"
                y2="112"
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              <line
                x1="228"
                y1="112"
                x2="252"
                y2="112"
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              {/* Split-cap hex bolts */}
              {[68, 240].map((hx) => (
                <g key={hx}>
                  <rect
                    x={hx - 4.5}
                    y="92"
                    width="9"
                    height="6"
                    rx="1"
                    fill="#cbd5e1"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  <rect
                    x={hx - 3.5}
                    y="126"
                    width="7"
                    height="4.5"
                    rx="0.8"
                    fill="#64748b"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                </g>
              ))}

              {/* Lower cast-iron pedestal legs connecting housing to ears */}
              <path
                d="M 86 156 L 94 194 L 214 194 L 222 156 Z"
                fill={`url(#${housingId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />

              {/* Circular cast-iron bearing shoulder */}
              <circle
                cx="154"
                cy="112"
                r="82"
                fill={`url(#${housingId})`}
                stroke="#0f172a"
                strokeWidth="1.8"
              />

              {/* Top grease/oil fitting nipple (Zerk boss) */}
              <rect
                x="146"
                y="26"
                width="16"
                height="6"
                rx="1.2"
                fill="#64748b"
                stroke="#0f172a"
                strokeWidth="1.1"
              />
              <rect
                x="150.5"
                y="20"
                width="7"
                height="6"
                rx="1"
                fill={`url(#${brassId})`}
                stroke="#0f172a"
                strokeWidth="1"
              />
              <circle
                cx="154"
                cy="18.5"
                r="2.4"
                fill="#fde68a"
                stroke="#0f172a"
                strokeWidth="0.9"
              />

              {/* Ultrasound sensor probe & concentric acoustic arcs */}
              {isUltrasound && (
                <g aria-hidden="true">
                  <path
                    d="M 134 38 Q 154 50 174 38"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 122 46 Q 154 62 186 46"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity="0.78"
                  />
                </g>
              )}

              {/* Vibration FFT spectrum badge */}
              {isVibration && (
                <g aria-hidden="true">
                  <rect
                    x="188"
                    y="24"
                    width="82"
                    height="26"
                    rx="4"
                    fill="#0f172a"
                    stroke="#1482DB"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M 194 42 L 204 42 L 208 32 L 212 42 L 224 42 L 229 29 L 234 42 L 246 42 L 250 35 L 254 42 L 264 42"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}

              {/* Outer race steel ring (cutaway face) */}
              <circle
                cx="154"
                cy="112"
                r="72"
                fill={`url(#${outerId})`}
                stroke="#0f172a"
                strokeWidth="1.8"
              />
              {/* Raceway chamfer recess */}
              <circle
                cx="154"
                cy="112"
                r="60"
                fill={isTribology ? '#3b1d12' : '#0f172a'}
                stroke="#334155"
                strokeWidth="1.4"
              />
              {/* Grease lubrication film highlight ring */}
              <circle
                cx="154"
                cy="112"
                r="48"
                fill="none"
                stroke={
                  day <= 4
                    ? 'rgba(52,211,153,0.48)'
                    : day <= 17
                      ? 'rgba(56,189,248,0.38)'
                      : 'rgba(249,115,22,0.46)'
                }
                strokeWidth="13.5"
              />

              {/* Spinning brass retainer cage + 8 steel balls — EXACT transform origin preserved */}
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
                  strokeWidth="4.4"
                  strokeDasharray={isFailed ? '14 14' : '24 9'}
                />
                {RIVET_ANGLES.map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={`rivet-${deg}`}
                      cx={154 + Math.cos(rad) * 48}
                      cy={112 + Math.sin(rad) * 48}
                      r="1.9"
                      fill="#78350f"
                      stroke="#fef08a"
                      strokeWidth="0.6"
                    />
                  );
                })}
                {BALL_ANGLES.map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={154 + Math.cos(rad) * 48}
                      cy={112 + Math.sin(rad) * 48}
                      r="10.2"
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
                r="34.5"
                fill={`url(#${innerId})`}
                stroke="#0f172a"
                strokeWidth="1.8"
              />
              {/* Machined inner bevel */}
              <circle
                cx="154"
                cy="112"
                r="26"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1"
              />
              {/* Steel shaft bore */}
              <circle
                cx="154"
                cy="112"
                r="21"
                fill={`url(#${shaftId})`}
                stroke="#64748b"
                strokeWidth="1.5"
              />
              {/* Keyway notch on shaft */}
              <rect x="150" y="89" width="8" height="6" rx="1" fill="#0f172a" />

              {/* Growing outer-race fatigue spall / micro-crack */}
              {day >= 6 && (
                <path
                  d={`M 140 ${168 - crackLevel * 3} L ${154 + crackLevel * 12} ${164 + crackLevel * 4} L ${164 + crackLevel * 22} ${154 - crackLevel * 4}`}
                  fill="none"
                  stroke={day >= 22 ? '#fef08a' : '#fb923c'}
                  strokeWidth={1.6 + crackLevel * 2.4}
                  strokeLinecap="round"
                />
              )}

              {/* Metallic iron wear flakes suspended in grease at tribology stage */}
              {isTribology && (
                <g fill="#fbbf24" opacity={Math.min(1, (day - 17) / 8)}>
                  <circle cx="122" cy="146" r="1.9" />
                  <circle cx="178" cy="152" r="2.2" />
                  <circle cx="164" cy="160" r="1.6" />
                  <circle cx="136" cy="158" r="2.0" />
                  <circle cx="188" cy="138" r="1.7" />
                  <circle cx="116" cy="132" r="1.5" />
                  <circle cx="192" cy="122" r="1.6" />
                </g>
              )}

              {/* Audible grinding shockwaves & smoke wisps */}
              {isAudible && (
                <g aria-hidden="true">
                  <path
                    d="M 244 82 L 258 72 L 252 86 L 266 78"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 64 82 L 50 72 L 56 86 L 42 78"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 184 50 Q 194 34 184 20"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    className="gf-smoke-rise"
                  />
                </g>
              )}

              {/* Catastrophic fracture crack & sparks at Point F */}
              {isFailed && (
                <g>
                  <path
                    d="M 108 84 L 144 106 L 136 128 L 196 149"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <g stroke="#fde047" strokeWidth="1.9" strokeLinecap="round">
                    <line x1="154" y1="62" x2="146" y2="46" />
                    <line x1="164" y1="64" x2="174" y2="48" />
                    <line x1="192" y1="96" x2="206" y2="86" />
                  </g>
                </g>
              )}
            </g>

            {/* Right compact matte digital readout card */}
            <g transform="translate(306, 28)">
              <rect
                x="0"
                y="0"
                width="138"
                height="176"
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
                fill={isThermal ? '#fb923c' : '#e2e8f0'}
              >
                {stage.temp}
              </text>
              <rect
                x="14"
                y="150"
                width="110"
                height="16"
                rx="3"
                fill={stage.color}
              />
              <text
                x="69"
                y="161.5"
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
