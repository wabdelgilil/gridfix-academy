import { useEffect, useState } from 'react';

interface InfantMortalityStoryVisualProps {
  lang?: 'ar' | 'en';
}

type CulpritKey = 'all' | 'align' | 'grease' | 'dust';

export default function InfantMortalityStoryVisual({
  lang = 'ar',
}: InfantMortalityStoryVisualProps) {
  const [scene, setScene] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [culprit, setCulprit] = useState<CulpritKey>('all');
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setScene((prev) => (prev + 1) % 4);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const scenes = isAr
    ? [
        {
          short: '1. سليمة 100%',
          title: 'السنة 5: الطلمبة شغالة زي الفل',
          caption:
            'بقالها 5 سنين بتشتغل بهدوء: لا صوت، لا حرارة (60.8°C)، والاهتزاز مستقر وآمن (2.2 mm/s).',
          badge: 'الحالة: سليمة تماماً',
          badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        },
        {
          short: '2. الفك بالجدول',
          title: 'قرار العمرة السنوية: فك بدون سبب!',
          caption:
            'جه ميعاد الجدول السنوي فقرّرنا نفكها ونغيّر قطع سليمة. التكلفة قفزت فوراً إلى 185,000 جنيه وتوقف 36 ساعة.',
          badge: 'تكلفة العمرة: 185,000 جنيه',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
        },
        {
          short: '3. 3 أخطاء خفية',
          title: 'أثناء إعادة التجميع: 3 أخطاء بشرية غير مقصودة',
          caption:
            'اضغط على أي خطأ بالأسفل لتكبيره: انحراف عمود 0.35 مم، أو زيادة شحم تخنق المحمل، أو ذرات تراب تدخل الكراسي المفتوحة.',
          badge: 'أعطال مستحثة بالصيانة',
          badgeColor: 'bg-blue-100 text-[#0c5ba0] border-blue-300',
        },
        {
          short: '4. انهيار بعد 11 يوم',
          title: 'النتيجة بعد 11 يوم فقط من إعادة التشغيل!',
          caption:
            'الاهتزاز قفز إلى 6.4 mm/s والحرارة وصلت 94.2°C وانهار المحمل. هذا بالضبط معنى وفيات الرضع (النمط F — 68%).',
          badge: 'توقف اضطراري: Pattern F',
          badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
        },
      ]
    : [
        {
          short: '1. Healthy',
          title: 'Year 5: The pump is running smoothly',
          caption:
            'Five years of quiet service: bearing at 60.8°C and steady low vibration at 2.2 mm/s RMS.',
          badge: 'Status: Healthy',
          badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        },
        {
          short: '2. Dismantle',
          title: 'Calendar overhaul: opening a healthy pump',
          caption:
            'The annual schedule hit, so the crew opened it anyway. Cost jumped to 185,000 EGP and 36 hours of downtime.',
          badge: 'Cost: 185,000 EGP',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
        },
        {
          short: '3. 3 Mistakes',
          title: 'During reassembly: 3 hidden human mistakes',
          caption:
            'Click any culprit below to spotlight it: 0.35 mm misalignment, over-greasing, or dust entering the open bearing.',
          badge: 'Maintenance-Induced Defects',
          badgeColor: 'bg-blue-100 text-[#0c5ba0] border-blue-300',
        },
        {
          short: '4. Day 11 Fail',
          title: 'Result: bearing failure just 11 days after restart!',
          caption:
            'Vibration spiked to 6.4 mm/s and heat hit 94.2°C. That is Infant Mortality (Pattern F — 68%) in action.',
          badge: 'Emergency Stop: Pattern F',
          badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
        },
      ];

  const current = scenes[scene];
  const dim = (key: Exclude<CulpritKey, 'all'>) =>
    culprit === 'all' || culprit === key ? 1 : 0.22;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#D9480F] dark:text-[#fb923c]">
            {isAr
              ? 'FIG 1.2 // قصة مصورة في 4 مشاهد'
              : 'FIG 1.2 // 4-Scene Visual Story'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'إزاي العمرة غير المبررة بتبوّظ طلمبة سليمة؟'
              : 'How an unnecessary overhaul ruins a healthy pump'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAutoPlay((prev) => !prev)}
          className={`cursor-pointer rounded border px-3 py-1.5 text-xs font-bold transition ${
            autoPlay
              ? 'border-[#D9480F] bg-[#D9480F] text-white'
              : 'border-slate-400 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100'
          }`}
        >
          {autoPlay
            ? isAr
              ? 'إيقاف العرض التلقائي'
              : 'Stop Auto-Play'
            : isAr
              ? 'تشغيل القصة تلقائياً'
              : 'Auto-Play Story'}
        </button>
      </div>

      <div className="grid grid-cols-2 border-b border-slate-300 sm:grid-cols-4 dark:border-slate-700">
        {scenes.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setScene(idx);
            }}
            className={`cursor-pointer border-b-2 px-3 py-2.5 text-center text-xs font-bold transition ${
              scene === idx
                ? 'border-[#D9480F] bg-white text-[#D9480F] dark:bg-slate-800 dark:text-[#fb923c]'
                : 'border-transparent bg-[#E9E5DC]/70 text-slate-600 hover:bg-white/60 dark:bg-slate-900/60 dark:text-slate-400'
            }`}
          >
            {s.short}
          </button>
        ))}
      </div>

      <div className="p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="!m-0 text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
            {current.title}
          </h4>
          <span
            className={`rounded border px-2.5 py-0.5 text-[11px] font-bold ${current.badgeColor}`}
          >
            {current.badge}
          </span>
        </div>

        <div className="overflow-hidden rounded-md border border-slate-300 bg-[#F8F6F1] p-3 shadow-inner dark:border-slate-700 dark:bg-[#11151d]">
          <svg
            width="600"
            height="225"
            viewBox="0 0 600 225"
            className="mx-auto h-auto w-full max-w-[600px]"
            style={{ direction: 'ltr' }}
            aria-label={current.title}
          >
            <defs>
              <linearGradient
                id="ims-motor-blue"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="28%" stopColor="#1482DB" />
                <stop offset="76%" stopColor="#08467d" />
                <stop offset="100%" stopColor="#041e38" />
              </linearGradient>
              <linearGradient
                id="ims-motor-red"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="30%" stopColor="#dc2626" />
                <stop offset="76%" stopColor="#7f1d1d" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
              <linearGradient id="ims-chrome" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="40%" stopColor="#cbd5e1" />
                <stop offset="72%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <radialGradient id="ims-casing" cx="38%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="55%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id="ims-ball" cx="32%" cy="28%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#1e293b" />
              </radialGradient>
              <radialGradient id="ims-brass" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="55%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#854d0e" />
              </radialGradient>
              <radialGradient id="ims-heat" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="ims-scada" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#090d14" />
              </linearGradient>
            </defs>

            {scene === 0 && (
              <g>
                <ellipse
                  cx="195"
                  cy="186"
                  rx="146"
                  ry="12"
                  fill="rgba(15,23,42,0.2)"
                />
                {/* Steel Base Skid */}
                <rect
                  x="46"
                  y="160"
                  width="298"
                  height="16"
                  rx="2"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                {/* Motor Feet & Body */}
                <rect
                  x="86"
                  y="142"
                  width="26"
                  height="18"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <rect
                  x="174"
                  y="142"
                  width="26"
                  height="18"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <rect
                  x="122"
                  y="54"
                  width="42"
                  height="22"
                  rx="2"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                <path
                  d="M 66 80 Q 48 80 48 112 Q 48 144 66 144 L 84 144 L 84 80 Z"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <rect
                  x="84"
                  y="74"
                  width="120"
                  height="72"
                  rx="6"
                  fill="url(#ims-motor-blue)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                {[84, 96, 108, 120, 132].map((y) => (
                  <line
                    key={y}
                    x1="94"
                    y1={y}
                    x2="194"
                    y2={y}
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="2"
                  />
                ))}
                {/* Shaft & Flange Coupling */}
                <rect
                  x="204"
                  y="102"
                  width="54"
                  height="16"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <rect
                  x="220"
                  y="92"
                  width="18"
                  height="36"
                  rx="2"
                  fill="#475569"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {/* 3D Pump Housing */}
                <rect
                  x="278"
                  y="144"
                  width="38"
                  height="16"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <rect
                  x="284"
                  y="42"
                  width="26"
                  height="36"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <rect
                  x="276"
                  y="38"
                  width="42"
                  height="8"
                  rx="1.5"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <circle
                  cx="297"
                  cy="112"
                  r="40"
                  fill="url(#ims-casing)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <circle
                  cx="297"
                  cy="112"
                  r="30"
                  fill="#090d14"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
                <g
                  className="gf-spin"
                  style={{ transformOrigin: '297px 112px' }}
                >
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <path
                      key={deg}
                      transform={`rotate(${deg} 297 112)`}
                      d="M 297 112 Q 308 94 322 86 Q 314 108 297 112 Z"
                      fill="url(#ims-chrome)"
                    />
                  ))}
                  <circle
                    cx="297"
                    cy="112"
                    r="7.5"
                    fill="url(#ims-brass)"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                </g>

                {/* Dark-Bezel SCADA Monitor */}
                <rect
                  x="380"
                  y="30"
                  width="194"
                  height="156"
                  rx="10"
                  fill="url(#ims-scada)"
                  stroke="#334155"
                  strokeWidth="3"
                />
                <rect
                  x="394"
                  y="44"
                  width="166"
                  height="16"
                  rx="2"
                  fill="#052e16"
                />
                <text
                  x="477"
                  y="56"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#4ade80"
                >
                  ISO 10816 • ZONE A (OK)
                </text>
                <rect
                  x="394"
                  y="68"
                  width="166"
                  height="54"
                  rx="4"
                  fill="#020617"
                  stroke="#1e293b"
                  strokeWidth="1"
                />
                <path
                  d="M 402 95 Q 418 82 434 95 T 466 95 T 498 95 T 530 95 T 552 95"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="2.8"
                />
                <text
                  x="436"
                  y="150"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#4ade80"
                >
                  2.2 mm/s
                </text>
                <text
                  x="518"
                  y="150"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#38bdf8"
                >
                  60.8 C
                </text>
                <text
                  x="436"
                  y="168"
                  textAnchor="middle"
                  fontSize="9"
                  fill="#94a3b8"
                >
                  VIBRATION
                </text>
                <text
                  x="518"
                  y="168"
                  textAnchor="middle"
                  fontSize="9"
                  fill="#94a3b8"
                >
                  BEARING TEMP
                </text>
              </g>
            )}

            {scene === 1 && (
              <g>
                {/* 3D Calendar */}
                <rect
                  x="34"
                  y="40"
                  width="122"
                  height="118"
                  rx="8"
                  fill="#cbd5e1"
                />
                <rect
                  x="30"
                  y="34"
                  width="122"
                  height="118"
                  rx="8"
                  fill="#fffbeb"
                  stroke="#d97706"
                  strokeWidth="2.2"
                />
                <rect
                  x="30"
                  y="34"
                  width="122"
                  height="32"
                  rx="6"
                  fill="#d97706"
                />
                {[54, 78, 102, 126].map((x) => (
                  <rect
                    key={x}
                    x={x}
                    y="24"
                    width="6"
                    height="16"
                    rx="3"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                ))}
                <text
                  x="91"
                  y="55"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  CALENDAR PM
                </text>
                <text
                  x="91"
                  y="98"
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="700"
                  fill="#92400e"
                >
                  YEAR 5
                </text>
                <rect
                  x="48"
                  y="114"
                  width="86"
                  height="22"
                  rx="4"
                  fill="#dc2626"
                />
                <text
                  x="91"
                  y="129"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  OPEN PUMP!
                </text>

                {/* Split / Exploded 3D Pump */}
                <rect
                  x="184"
                  y="102"
                  width="90"
                  height="62"
                  rx="6"
                  fill="url(#ims-motor-blue)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <rect
                  x="274"
                  y="125"
                  width="46"
                  height="16"
                  fill="url(#ims-chrome)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <rect
                  x="318"
                  y="102"
                  width="52"
                  height="62"
                  rx="6"
                  fill="url(#ims-casing)"
                  stroke="#0f172a"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                {/* Brushed Chrome Wrench */}
                <g transform="translate(262, 42) rotate(24)">
                  <rect
                    x="0"
                    y="10"
                    width="74"
                    height="12"
                    rx="4"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="0"
                    cy="16"
                    r="13"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  <rect x="-14" y="10" width="14" height="12" fill="#F8F6F1" />
                  <circle
                    cx="74"
                    cy="16"
                    r="10"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="74"
                    cy="16"
                    r="5"
                    fill="#F8F6F1"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                </g>
                {/* Floating Bolts */}
                {[296, 306].map((x, i) => (
                  <rect
                    key={x}
                    x={x}
                    y={162 + i * 10}
                    width="12"
                    height="6"
                    rx="1"
                    fill="url(#ims-brass)"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                ))}

                {/* Cost Impact Panel */}
                <rect
                  x="404"
                  y="42"
                  width="166"
                  height="134"
                  rx="10"
                  fill="url(#ims-scada)"
                  stroke="#dc2626"
                  strokeWidth="2.5"
                />
                <text
                  x="487"
                  y="70"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#fca5a5"
                >
                  OVERHAUL BILL
                </text>
                <text
                  x="487"
                  y="108"
                  textAnchor="middle"
                  fontSize="24"
                  fontWeight="700"
                  fill="#ef4444"
                >
                  185,000
                </text>
                <text
                  x="487"
                  y="128"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#e2e8f0"
                >
                  EGP + 36h STOP
                </text>
                <rect
                  x="424"
                  y="142"
                  width="126"
                  height="18"
                  rx="3"
                  fill="#450a0a"
                />
                <text
                  x="487"
                  y="155"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#fca5a5"
                >
                  ZERO FAULTS FOUND
                </text>
              </g>
            )}

            {scene === 2 && (
              <g>
                {/* 1. Misalignment */}
                <g
                  opacity={dim('align')}
                  style={{ transition: 'opacity 0.25s ease' }}
                >
                  <rect
                    x="16"
                    y="22"
                    width="178"
                    height="180"
                    rx="8"
                    fill="#ffffff"
                    stroke="#1482DB"
                    strokeWidth="2"
                  />
                  <rect
                    x="16"
                    y="22"
                    width="178"
                    height="28"
                    rx="6"
                    fill="#0c5ba0"
                  />
                  <text
                    x="105"
                    y="40"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    1. MISALIGNMENT
                  </text>
                  <rect
                    x="28"
                    y="92"
                    width="66"
                    height="20"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="92"
                    y="80"
                    width="10"
                    height="44"
                    rx="2"
                    fill="#334155"
                    stroke="#0f172a"
                    strokeWidth="1.4"
                  />
                  <rect
                    x="112"
                    y="96"
                    width="10"
                    height="44"
                    rx="2"
                    fill="#334155"
                    stroke="#0f172a"
                    strokeWidth="1.4"
                  />
                  <rect
                    x="120"
                    y="108"
                    width="64"
                    height="20"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="28"
                    y1="102"
                    x2="180"
                    y2="102"
                    stroke="#dc2626"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1="28"
                    y1="118"
                    x2="180"
                    y2="118"
                    stroke="#1482DB"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                  <rect
                    x="44"
                    y="160"
                    width="122"
                    height="26"
                    rx="4"
                    fill="#fef2f2"
                    stroke="#dc2626"
                    strokeWidth="1.2"
                  />
                  <text
                    x="105"
                    y="177"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#dc2626"
                  >
                    0.35 mm OFFSET
                  </text>
                </g>

                {/* 2. Over-Greasing */}
                <g
                  opacity={dim('grease')}
                  style={{ transition: 'opacity 0.25s ease' }}
                >
                  <rect
                    x="211"
                    y="22"
                    width="178"
                    height="180"
                    rx="8"
                    fill="#ffffff"
                    stroke="#D9480F"
                    strokeWidth="2"
                  />
                  <rect
                    x="211"
                    y="22"
                    width="178"
                    height="28"
                    rx="6"
                    fill="#9a3412"
                  />
                  <text
                    x="300"
                    y="40"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    2. OVER-GREASING
                  </text>
                  <circle
                    cx="300"
                    cy="108"
                    r="46"
                    fill="url(#ims-heat)"
                    className="gf-pulse-heat"
                  />
                  <circle
                    cx="300"
                    cy="108"
                    r="37"
                    fill="url(#ims-casing)"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="300"
                    cy="108"
                    r="29"
                    fill="#ea580c"
                    stroke="#7c2d12"
                    strokeWidth="1.4"
                  />
                  <circle
                    cx="300"
                    cy="108"
                    r="16"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <circle
                        key={deg}
                        cx={300 + Math.cos(rad) * 22.5}
                        cy={108 + Math.sin(rad) * 22.5}
                        r="5.2"
                        fill="url(#ims-ball)"
                        stroke="#0f172a"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <rect
                    x="239"
                    y="160"
                    width="122"
                    height="26"
                    rx="4"
                    fill="#fff7ed"
                    stroke="#D9480F"
                    strokeWidth="1.2"
                  />
                  <text
                    x="300"
                    y="177"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#9a3412"
                  >
                    TRAPPED HEAT
                  </text>
                </g>

                {/* 3. Dust & Dirt */}
                <g
                  opacity={dim('dust')}
                  style={{ transition: 'opacity 0.25s ease' }}
                >
                  <rect
                    x="406"
                    y="22"
                    width="178"
                    height="180"
                    rx="8"
                    fill="#ffffff"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <rect
                    x="406"
                    y="22"
                    width="178"
                    height="28"
                    rx="6"
                    fill="#334155"
                  />
                  <text
                    x="495"
                    y="40"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    3. DUST &amp; DIRT
                  </text>
                  <path
                    d="M 442 118 A 53 53 0 0 0 548 118"
                    fill="none"
                    stroke="url(#ims-chrome)"
                    strokeWidth="13"
                  />
                  <path
                    d="M 442 118 A 53 53 0 0 0 548 118"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  {[462, 478, 495, 512, 528].map((x, i) => (
                    <circle
                      key={x}
                      cx={x}
                      cy={78}
                      r={2.8 + (i % 2)}
                      fill="#78350f"
                      className="gf-dust"
                      style={{ animationDelay: `${i * 0.36}s` }}
                    />
                  ))}
                  <circle
                    cx="495"
                    cy="128"
                    r="9"
                    fill="url(#ims-ball)"
                    stroke="#0f172a"
                    strokeWidth="1.3"
                  />
                  <circle
                    cx="472"
                    cy="122"
                    r="8"
                    fill="url(#ims-ball)"
                    stroke="#0f172a"
                    strokeWidth="1.3"
                  />
                  <circle
                    cx="518"
                    cy="122"
                    r="8"
                    fill="url(#ims-ball)"
                    stroke="#0f172a"
                    strokeWidth="1.3"
                  />
                  <rect
                    x="434"
                    y="160"
                    width="122"
                    height="26"
                    rx="4"
                    fill="#f1f5f9"
                    stroke="#475569"
                    strokeWidth="1.2"
                  />
                  <text
                    x="495"
                    y="177"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#334155"
                  >
                    OPEN BEARING
                  </text>
                </g>
              </g>
            )}

            {scene === 3 && (
              <g>
                <ellipse
                  cx="195"
                  cy="186"
                  rx="146"
                  ry="12"
                  fill="rgba(15,23,42,0.25)"
                />
                <g className="gf-wobble">
                  <circle
                    cx="288"
                    cy="112"
                    r="56"
                    fill="url(#ims-heat)"
                    className="gf-pulse-heat"
                  />
                  <rect
                    x="46"
                    y="160"
                    width="298"
                    height="16"
                    rx="2"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="86"
                    y="142"
                    width="26"
                    height="18"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1.4"
                  />
                  <rect
                    x="174"
                    y="142"
                    width="26"
                    height="18"
                    fill="url(#ims-chrome)"
                    stroke="#0f172a"
                    strokeWidth="1.4"
                  />
                  <rect
                    x="84"
                    y="74"
                    width="120"
                    height="72"
                    rx="6"
                    fill="url(#ims-motor-red)"
                    stroke="#0f172a"
                    strokeWidth="2"
                  />
                  {[84, 96, 108, 120, 132].map((y) => (
                    <line
                      key={y}
                      x1="94"
                      y1={y}
                      x2="194"
                      y2={y}
                      stroke="rgba(15,23,42,0.35)"
                      strokeWidth="2.2"
                    />
                  ))}
                  <rect
                    x="204"
                    y="102"
                    width="54"
                    height="16"
                    fill="#fca5a5"
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="297"
                    cy="112"
                    r="40"
                    fill="#7f1d1d"
                    stroke="#0f172a"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx="297"
                    cy="112"
                    r="28"
                    fill="#450a0a"
                    stroke="#ef4444"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 278 82 L 296 106 L 284 118 L 310 140"
                    fill="none"
                    stroke="#fef08a"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Alarm SCADA Panel */}
                <rect
                  x="380"
                  y="30"
                  width="194"
                  height="156"
                  rx="10"
                  fill="url(#ims-scada)"
                  stroke="#dc2626"
                  strokeWidth="3"
                />
                <rect
                  x="394"
                  y="44"
                  width="166"
                  height="16"
                  rx="2"
                  fill="#450a0a"
                />
                <text
                  x="477"
                  y="56"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#fca5a5"
                >
                  DAY 11 • CRITICAL ALARM
                </text>
                <rect
                  x="394"
                  y="68"
                  width="166"
                  height="54"
                  rx="4"
                  fill="#020617"
                  stroke="#7f1d1d"
                  strokeWidth="1"
                />
                <path
                  d="M 402 95 L 414 73 L 428 118 L 442 70 L 456 119 L 470 72 L 484 117 L 498 71 L 512 119 L 526 74 L 540 112 L 552 86"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2.6"
                />
                <text
                  x="436"
                  y="150"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#ef4444"
                >
                  6.4 mm/s
                </text>
                <text
                  x="518"
                  y="150"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#fb923c"
                >
                  94.2 C
                </text>
                <text
                  x="477"
                  y="169"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#fca5a5"
                >
                  PATTERN F • 68%
                </text>
              </g>
            )}
          </svg>
        </div>

        {scene === 2 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {(
              [
                ['all', isAr ? 'اعرض الثلاثة معاً' : 'Show all 3'],
                ['align', isAr ? '1. خطأ المحاذاة' : '1. Misalignment'],
                ['grease', isAr ? '2. زيادة الشحم' : '2. Over-greasing'],
                ['dust', isAr ? '3. دخول التراب' : '3. Dust & dirt'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCulprit(key)}
                className={`cursor-pointer rounded border px-3 py-1 text-xs font-bold transition ${
                  culprit === key
                    ? 'border-[#1482DB] bg-[#1482DB] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#1482DB] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <p className="!mb-0 !mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {current.caption}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-300/80 pt-3 dark:border-slate-700">
          <button
            type="button"
            disabled={scene === 0}
            onClick={() => {
              setAutoPlay(false);
              setScene((s) => Math.max(0, s - 1));
            }}
            className="cursor-pointer rounded border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            {isAr ? 'المشهد السابق' : 'Previous'}
          </button>
          <span
            className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400"
            dir="ltr"
          >
            SCENE {scene + 1} / 4
          </span>
          <button
            type="button"
            disabled={scene === 3}
            onClick={() => {
              setAutoPlay(false);
              setScene((s) => Math.min(3, s + 1));
            }}
            className="cursor-pointer rounded border border-[#1482DB] bg-[#1482DB] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#0f6fc0] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isAr ? 'المشهد التالي' : 'Next'}
          </button>
        </div>
      </div>
    </figure>
  );
}
