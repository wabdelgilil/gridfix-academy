import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface PlantBigPictureVisualProps {
  lang?: 'ar' | 'en';
}

type ZoneId = 'asset' | 'process' | 'cmms' | 'people';

interface ZoneInfo {
  id: ZoneId;
  short: string;
  stations: string;
  color: string;
  title: string;
  role: string;
  terms: string;
  analogy: string;
}

export default function PlantBigPictureVisual({
  lang = 'ar',
}: PlantBigPictureVisualProps) {
  const [zone, setZone] = useState<ZoneId>('asset');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const amberGradId = `${uid}-amber`;
  const orangeGradId = `${uid}-orange`;
  const greenGradId = `${uid}-green`;
  const chromeGradId = `${uid}-chrome`;
  const voluteGradId = `${uid}-volute`;
  const steelDarkId = `${uid}-steel-dark`;
  const redGradId = `${uid}-red`;
  const conveyorBeltId = `${uid}-belt`;

  const zones: Record<ZoneId, ZoneInfo> = isAr
    ? {
        asset: {
          id: 'asset',
          short: '1. المعدة (الأصل)',
          stations: 'المحطة 1 و 2',
          color: '#1482DB',
          title: 'قلب المصنع: كيف تتعطل المعدة وكيف نحميها؟',
          role: 'هنا نتعرف على المعدات الحرجة (زي الطلمبات والمواتير والغلايات)، وليه أغلب أعطالها عشوائية، وإزاي نلقط الإنذار المبكر قبل ما تقف.',
          terms: 'P-F • CBM • FMEA • RCM • Weibull',
          analogy:
            'زي فحص جسم المريض والقلب نفسه قبل ما نتكلم عن باقي المستشفى.',
        },
        process: {
          id: 'process',
          short: '2. خط الإنتاج',
          stations: 'المحطة 3',
          color: '#d97706',
          title: 'سلسلة الإنتاج: أبطأ ماكينة بتحكم المصنع كله',
          role: 'المعدة مش عايشة لوحدها — هي حلقة جوه خط! هنا بنكتشف نقطة الاختناق، ونقيس الكفاءة الكلية (OEE)، ونقتل الأعطال المتكررة من جذورها.',
          terms: 'TOC • Bottleneck • OEE • RCA',
          analogy:
            'زي حركة المرور على كوبري ضيق: توسعة الشارع قبله ما بتحلش الزحمة.',
        },
        cmms: {
          id: 'cmms',
          short: '3. نظام CMMS وأمر الشغل',
          stations: 'المحطة 4 (27% من الامتحان)',
          color: '#D9480F',
          title: 'غرفة العمليات اليومية: كل صيانة ليها تذكرة وملف',
          role: 'أكبر محور في امتحان CMRP! هنا بتتعلم إزاي أي عطل يتحوّل لأمر شغل مرتب جوه نظام CMMS: تصفية ← تخطيط ← جدولة ← تنفيذ ← إغلاق.',
          terms: 'CMMS • Work Order • RIME • Backlog • Wrench Time',
          analogy:
            'زي الملف الطبي الإلكتروني في المستشفى — من غيره محدش بيفتكر المريض أخد إيه.',
        },
        people: {
          id: 'people',
          short: '4. البشر والمال والسلامة',
          stations: 'المحطة 5 و 6',
          color: '#16a34a',
          title: 'القيادة ولغة الإدارة العليا وحماية الأرواح',
          role: 'أقوى خطة في العالم بتفشل لو الناس متخانقة أو المدير المالي مش مقتنع! هنا بننظم الأدوار، وندرب الكادر، ونقيس القيمة بالفلوس، ونحمي الأرواح.',
          terms: 'RACI • ODR • ISO 55000 • LCC • ERV • BSC • MOC • LOTO',
          analogy:
            'زي كابتن الفريق والميزانية وقواعد الأمان اللي بتخلي كل اللي فات يعيش وينجح.',
        },
      }
    : {
        asset: {
          id: 'asset',
          short: '1. Asset / Machine',
          stations: 'Stations 1 & 2',
          color: '#1482DB',
          title: 'Heart of the Plant: How Machines Fail & How We Protect Them',
          role: 'Learn which machines matter most, why 89% of failures are random, and how to catch early warnings before breakdowns strike.',
          terms: 'P-F • CBM • FMEA • RCM • Weibull',
          analogy:
            'Like understanding the human heart before running the whole hospital.',
        },
        process: {
          id: 'process',
          short: '2. Production Line',
          stations: 'Station 3',
          color: '#d97706',
          title: 'The Flow: The Slowest Step Rules Total Output',
          role: 'No machine runs alone. Spot bottlenecks, measure true OEE shift losses, and kill repeat failures at the root.',
          terms: 'TOC • Bottleneck • OEE • RCA',
          analogy:
            'Like traffic at a single-lane bridge: widening the road before it changes nothing.',
        },
        cmms: {
          id: 'cmms',
          short: '3. CMMS & Work Orders',
          stations: 'Station 4 (27% of Exam)',
          color: '#D9480F',
          title: 'Daily Execution Engine: Every Job Logged & Planned',
          role: 'The biggest CMRP exam pillar! Turn field defects into planned, kitted, scheduled, and closed Work Orders inside CMMS.',
          terms: 'CMMS • Work Order • RIME • Backlog • Wrench Time',
          analogy:
            'Like an electronic hospital medical chart for every machine in the plant.',
        },
        people: {
          id: 'people',
          short: '4. People, Finance & EHS',
          stations: 'Stations 5 & 6',
          color: '#16a34a',
          title: 'Leadership, Business Value & Protecting Lives',
          role: 'Align roles with RACI, train technicians, defend budgets in CFO language (LCC & ERV), and enforce MOC & LOTO safety.',
          terms: 'RACI • ODR • ISO 55000 • LCC • ERV • BSC • MOC • LOTO',
          analogy:
            'The team captain, budget, and safety rules that make everything last.',
        },
      };

  const active = zones[zone];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 0.1 // خريطة المصنع التفاعلية (الصورة الكاملة)'
              : 'FIG 0.1 // Interactive Plant Map (The Big Picture)'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'اضغط على أي جزء في المصنع وشوف أنهي محطات في الكورس بتغطيه'
              : 'Click any zone of the plant to see which CMRP stations cover it'}
          </div>
        </div>
        <span
          className="rounded border px-2.5 py-0.5 text-xs font-bold text-white"
          style={{ backgroundColor: active.color, borderColor: active.color }}
        >
          {active.stations}
        </span>
      </div>

      {/* 4 Zone Tabs */}
      <div className="grid grid-cols-2 border-b border-slate-300 sm:grid-cols-4 dark:border-slate-700">
        {(['asset', 'process', 'cmms', 'people'] as const).map((id) => {
          const isSelected = zone === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setZone(id)}
              className={`cursor-pointer border-b-2 px-3 py-2.5 text-center text-xs font-bold transition ${
                isSelected
                  ? 'bg-white text-slate-900 dark:bg-slate-800 dark:text-white'
                  : 'border-transparent bg-[#E9E5DC]/70 text-slate-600 hover:bg-white/60 dark:bg-slate-900/60 dark:text-slate-400'
              }`}
              style={
                isSelected ? { borderBottomColor: zones[id].color } : undefined
              }
            >
              {zones[id].short}
            </button>
          );
        })}
      </div>

      <div className="p-5">
        <div className="overflow-hidden rounded-md border border-slate-300 bg-[#F8F6F1] p-3 shadow-inner dark:border-slate-700 dark:bg-[#11151d]">
          <svg
            width="820"
            height="250"
            viewBox="0 0 820 250"
            className="mx-auto h-auto w-full max-w-[820px]"
            style={{ direction: 'ltr' }}
            aria-label="Interactive 4-zone plant map"
          >
            <defs>
              <linearGradient
                id={amberGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fcd34d" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient id={redGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="45%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
              <linearGradient
                id={orangeGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fdba74" />
                <stop offset="50%" stopColor="#D9480F" />
                <stop offset="100%" stopColor="#7c2d12" />
              </linearGradient>
              <linearGradient
                id={greenGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="50%" stopColor="#16a34a" />
                <stop offset="100%" stopColor="#14532d" />
              </linearGradient>
              <linearGradient
                id={chromeGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={steelDarkId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="55%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <radialGradient id={voluteGradId} cx="38%" cy="34%" r="68%">
                <stop offset="0%" stopColor="#7dd3fc" />
                <stop offset="45%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#0c4a6e" />
              </radialGradient>
              <linearGradient
                id={conveyorBeltId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#475569" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Connecting Flow Track — segments strictly between cards */}
            <line
              x1="192"
              y1="125"
              x2="220"
              y2="125"
              stroke="#94a3b8"
              strokeWidth="3"
              strokeDasharray="5 4"
            />
            <line
              x1="396"
              y1="125"
              x2="424"
              y2="125"
              stroke="#94a3b8"
              strokeWidth="3"
              strokeDasharray="5 4"
            />
            <line
              x1="600"
              y1="125"
              x2="628"
              y2="125"
              stroke="#94a3b8"
              strokeWidth="3"
              strokeDasharray="5 4"
            />

            {/* Zone 1: Asset (3D Ribbed Motor + Spiral Centrifugal Pump Skid) */}
            <g
              onClick={() => setZone('asset')}
              className="cursor-pointer"
              opacity={zone === 'asset' ? 1 : 0.5}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="16"
                y="20"
                width="176"
                height="210"
                rx="12"
                fill="#ffffff"
                stroke={zone === 'asset' ? '#1482DB' : '#94a3b8'}
                strokeWidth={zone === 'asset' ? 3.5 : 1.5}
              />
              {/* Scaled-up pump skid assembly centered inside Zone 1 */}
              <g transform="translate(104, 128) scale(1.24) translate(-80, -96)">
                {/* Chamfered steel baseplate skid (top flush at y=117) */}
                <polygon
                  points="23,117 134,117 137,120 137,126 20,126 20,120"
                  fill={`url(#${chromeGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <line
                  x1="23"
                  y1="118.5"
                  x2="134"
                  y2="118.5"
                  stroke="rgba(255,255,255,0.6)"
                  strokeWidth="1"
                />
                {[28, 60, 96, 128].map((bx) => (
                  <rect
                    key={bx}
                    x={bx - 2}
                    y="122"
                    width="4"
                    height="3"
                    rx="0.6"
                    fill="#0f172a"
                  />
                ))}

                {/* Scaled 3D Ribbed Motor — scale=0.19, feet flush at y=117, shaft cy=101 */}
                <g transform="translate(16, 69.12)">
                  <svg width="72.2" height="57" viewBox="0 0 380 300">
                    <RibbedMotorUnitSvg
                      failed={false}
                      label="Pump Motor M-101"
                      className="h-full w-full"
                    />
                  </svg>
                </g>

                {/* Continuous steel shaft through coupling, bearing & impeller eye (cy=101) */}
                <rect
                  x="80"
                  y="98.6"
                  width="34"
                  height="4.8"
                  fill={`url(#${chromeGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                {/* Coupling elastomer collar */}
                <rect
                  x="82"
                  y="96.2"
                  width="4.5"
                  height="9.6"
                  rx="1"
                  fill="#0f172a"
                />
                {/* Pump bearing housing + pedestal seated flush at y=117 */}
                <path
                  d="M 88 95 L 97 95 L 97 109 L 100 117 L 85 117 L 88 109 Z"
                  fill={`url(#${steelDarkId})`}
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <rect
                  x="105"
                  y="111"
                  width="14"
                  height="6"
                  rx="1"
                  fill={`url(#${steelDarkId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />

                {/* Vertical discharge nozzle & bolted flange (OUT) */}
                <rect
                  x="114"
                  y="77"
                  width="9"
                  height="16"
                  fill={`url(#${voluteGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <rect
                  x="111"
                  y="74"
                  width="15"
                  height="3.4"
                  rx="0.8"
                  fill={`url(#${chromeGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <path
                  d="M 118.5 72 L 118.5 64 M 115.5 67 L 118.5 64 L 121.5 67"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="118.5"
                  y="60"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="800"
                  fill="#0369a1"
                >
                  OUT
                </text>

                {/* Horizontal suction nozzle & bolted flange (IN) */}
                <rect
                  x="123"
                  y="96.5"
                  width="9"
                  height="9"
                  fill={`url(#${voluteGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <rect
                  x="131"
                  y="93.5"
                  width="3.4"
                  height="15"
                  rx="0.8"
                  fill={`url(#${chromeGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <path
                  d="M 141 101 L 135 101 M 137.5 98.5 L 135 101 L 137.5 103.5"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="136.5"
                  y="89"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="800"
                  fill="#0369a1"
                >
                  IN
                </text>

                {/* Real 3D Spiral Centrifugal Pump Volute */}
                <path
                  d="M 114 85 C 122 86, 127 93, 126.5 101 C 126 110, 119 115.5, 111 115 C 102 114.5, 96.5 108, 97 100 C 97.5 92, 104 86, 114 85 Z"
                  fill={`url(#${voluteGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.3"
                />
                {/* Cutaway impeller chamber */}
                <circle
                  cx="112"
                  cy="101"
                  r="10.2"
                  fill="#0f172a"
                  stroke="#bae6fd"
                  strokeWidth="0.9"
                />
                {/* Backward-swept curved impeller vanes */}
                <g
                  className="gf-spin"
                  style={{
                    transformBox: 'view-box',
                    transformOrigin: '112px 101px',
                  }}
                >
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <path
                      key={deg}
                      d="M 112 98.2 Q 116.5 94 120.5 96.5"
                      fill="none"
                      stroke="#7dd3fc"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      transform={`rotate(${deg} 112 101)`}
                    />
                  ))}
                  <circle
                    cx="112"
                    cy="101"
                    r="3.2"
                    fill={`url(#${chromeGradId})`}
                    stroke="#0f172a"
                    strokeWidth="0.8"
                  />
                </g>
                {/* Bolted casing flange ring */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={112 + 12.6 * Math.cos(rad)}
                      cy={101 + 12.6 * Math.sin(rad)}
                      r="1.15"
                      fill="#e2e8f0"
                      stroke="#0f172a"
                      strokeWidth="0.5"
                    />
                  );
                })}
              </g>

              <text
                x="104"
                y="49"
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill="#0c5ba0"
              >
                1. ASSET
              </text>
              <text
                x="104"
                y="206"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#334155"
              >
                STATIONS 1–2
              </text>
            </g>

            {/* Zone 2: Process Line (3D Machine Housings on Roller Conveyor) */}
            <g
              onClick={() => setZone('process')}
              className="cursor-pointer"
              opacity={zone === 'process' ? 1 : 0.5}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="220"
                y="20"
                width="176"
                height="210"
                rx="12"
                fill="#ffffff"
                stroke={zone === 'process' ? '#d97706' : '#94a3b8'}
                strokeWidth={zone === 'process' ? 3.5 : 1.5}
              />
              {/* Scaled-up 3D conveyor & machines centered inside Zone 2 */}
              <g transform="translate(308, 128) scale(1.32) translate(-224, -93)">
                {/* Conveyor support legs anchored at y=126 */}
                <rect
                  x="182"
                  y="119"
                  width="6"
                  height="8"
                  fill={`url(#${steelDarkId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <rect
                  x="264"
                  y="119"
                  width="6"
                  height="8"
                  fill={`url(#${steelDarkId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                {/* 3D roller conveyor frame */}
                <polygon
                  points="178,106 278,106 274,110 174,110"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <rect
                  x="174"
                  y="110"
                  width="100"
                  height="10"
                  rx="5"
                  fill={`url(#${conveyorBeltId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {[183, 200, 217, 234, 251, 265].map((rx) => (
                  <circle
                    key={rx}
                    cx={rx}
                    cy="115"
                    r="3"
                    fill={`url(#${chromeGradId})`}
                    stroke="#0f172a"
                    strokeWidth="0.8"
                  />
                ))}

                {/* Station 1: 3D Feed Hopper / Intake Press */}
                <polygon
                  points="183,82 203,82 208,77 188,77"
                  fill="#fde68a"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <polygon
                  points="203,82 208,77 208,101 203,106"
                  fill="#92400e"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <rect
                  x="183"
                  y="82"
                  width="20"
                  height="24"
                  rx="1.5"
                  fill={`url(#${amberGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <polygon
                  points="186,77 206,77 202,69 190,69"
                  fill="#f59e0b"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <rect
                  x="187"
                  y="87"
                  width="12"
                  height="13"
                  rx="1"
                  fill="rgba(15,23,42,0.22)"
                  stroke="#78350f"
                  strokeWidth="0.7"
                />

                {/* Station 2: 3D Bottleneck Machining Unit (highlighted) */}
                <polygon
                  points="214,69 238,69 243,64 219,64"
                  fill="#fecaca"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <polygon
                  points="238,69 243,64 243,101 238,106"
                  fill="#7f1d1d"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <rect
                  x="214"
                  y="69"
                  width="24"
                  height="37"
                  rx="1.5"
                  fill={`url(#${redGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {/* Warning beacon on bottleneck top */}
                <rect
                  x="225"
                  y="59"
                  width="6"
                  height="5"
                  rx="1.5"
                  fill="#ef4444"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                {/* Cooling louver vents + dial */}
                {[76, 81, 86].map((ly) => (
                  <line
                    key={ly}
                    x1="218"
                    y1={ly}
                    x2="234"
                    y2={ly}
                    stroke="#450a0a"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                ))}
                <circle
                  cx="226"
                  cy="96"
                  r="4.5"
                  fill="#f8fafc"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <line
                  x1="226"
                  y1="96"
                  x2="229"
                  y2="93.5"
                  stroke="#dc2626"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* Station 3: 3D Output Packaging Housing */}
                <polygon
                  points="249,85 269,85 274,80 254,80"
                  fill="#fde68a"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <polygon
                  points="269,85 274,80 274,101 269,106"
                  fill="#92400e"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <rect
                  x="249"
                  y="85"
                  width="20"
                  height="21"
                  rx="1.5"
                  fill={`url(#${amberGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                <rect
                  x="253"
                  y="89"
                  width="12"
                  height="8"
                  rx="1"
                  fill="#0f172a"
                  stroke="#fde68a"
                  strokeWidth="0.7"
                />
                <line
                  x1="255"
                  y1="93"
                  x2="263"
                  y2="93"
                  stroke="#4ade80"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </g>

              <text
                x="308"
                y="49"
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill="#92400e"
              >
                2. PROCESS
              </text>
              <text
                x="308"
                y="206"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#334155"
              >
                STATION 3
              </text>
            </g>

            {/* Zone 3: CMMS Work-Order Clipboard + Calendar Badge */}
            <g
              onClick={() => setZone('cmms')}
              className="cursor-pointer"
              opacity={zone === 'cmms' ? 1 : 0.5}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="424"
                y="20"
                width="176"
                height="210"
                rx="12"
                fill="#ffffff"
                stroke={zone === 'cmms' ? '#D9480F' : '#94a3b8'}
                strokeWidth={zone === 'cmms' ? 3.5 : 1.5}
              />
              {/* Scaled-up Clipboard + Calendar Badge centered inside Zone 3 */}
              <g transform="translate(512, 126) scale(1.24) translate(-372, -94)">
                {/* Clipboard Backing */}
                <rect
                  x="332"
                  y="59"
                  width="64"
                  height="72"
                  rx="5"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <rect
                  x="336"
                  y="63"
                  width="56"
                  height="64"
                  rx="3"
                  fill="#f8fafc"
                  stroke="#94a3b8"
                  strokeWidth="0.9"
                />
                {/* Top Metallic Spring Clip */}
                <rect
                  x="351"
                  y="54"
                  width="26"
                  height="10"
                  rx="2.5"
                  fill={`url(#${chromeGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <circle cx="364" cy="57.5" r="2" fill="#475569" />
                {/* 3 Checked Work-Order Rows */}
                {[76, 89, 102].map((ry, idx) => (
                  <g key={ry}>
                    <rect
                      x="343"
                      y={ry - 4}
                      width="8"
                      height="8"
                      rx="1.5"
                      fill={idx < 2 ? '#10b981' : '#f59e0b'}
                    />
                    <path
                      d={
                        idx < 2
                          ? `M 344.8 ${ry} L 346.5 ${ry + 1.8} L 349.3 ${ry - 1.8}`
                          : `M 345.5 ${ry} L 348.5 ${ry}`
                      }
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="355"
                      y1={ry}
                      x2={idx === 0 ? 385 : idx === 1 ? 380 : 375}
                      y2={ry}
                      stroke="#475569"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
                {/* Clean Status Tag (>= 9.5px rendered after 1.24x scale!) */}
                <text
                  x="364"
                  y="119"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="800"
                  fill="#0f172a"
                >
                  WO #1042
                </text>
                {/* Overlapping Calendar Corner Badge */}
                <g transform="translate(382, 86)">
                  <rect
                    x="0"
                    y="0"
                    width="34"
                    height="32"
                    rx="4"
                    fill="#ffffff"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="0"
                    y="0"
                    width="34"
                    height="10"
                    rx="3"
                    fill="#D9480F"
                  />
                  <rect
                    x="6"
                    y="-3"
                    width="3"
                    height="6"
                    rx="1"
                    fill="#334155"
                  />
                  <rect
                    x="25"
                    y="-3"
                    width="3"
                    height="6"
                    rx="1"
                    fill="#334155"
                  />
                  {[15.5, 22].map((cy) =>
                    [7.5, 15.5, 23.5].map((cx) => (
                      <rect
                        key={`${cx}-${cy}`}
                        x={cx}
                        y={cy}
                        width="3.6"
                        height="3.6"
                        rx="0.6"
                        fill={
                          cx === 15.5 && cy === 15.5 ? '#10b981' : '#94a3b8'
                        }
                      />
                    ))
                  )}
                </g>
              </g>
              <text
                x="512"
                y="49"
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill="#9a3412"
              >
                3. CMMS
              </text>
              <text
                x="512"
                y="206"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#334155"
              >
                STATION 4 (27%)
              </text>
            </g>

            {/* Zone 4: Safety Shield (EHS) + Dollar Trend Coin (VALUE / LCC) */}
            <g
              onClick={() => setZone('people')}
              className="cursor-pointer"
              opacity={zone === 'people' ? 1 : 0.5}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="628"
                y="20"
                width="176"
                height="210"
                rx="12"
                fill="#ffffff"
                stroke={zone === 'people' ? '#16a34a' : '#94a3b8'}
                strokeWidth={zone === 'people' ? 3.5 : 1.5}
              />
              {/* Scaled-up Safety Shield + Dollar Coin centered inside Zone 4 */}
              <g transform="translate(716, 126) scale(1.25) translate(-517, -96)">
                {/* Emerald Safety Shield (EHS) */}
                <g transform="translate(468, 60)">
                  <path
                    d="M 22 4 L 40 11 L 40 27 C 40 40 31 49 22 54 C 13 49 4 40 4 27 L 4 11 Z"
                    fill={`url(#${greenGradId})`}
                    stroke="#0f172a"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 22 9 L 35 14 L 35 26 C 35 36 28 43 22 48"
                    fill="none"
                    stroke="#bbf7d0"
                    strokeWidth="1.1"
                    opacity="0.7"
                  />
                  <path
                    d="M 13.5 27.5 L 19.5 33.5 L 30.5 20.5"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text
                    x="22"
                    y="69"
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="800"
                    fill="#166534"
                  >
                    EHS
                  </text>
                </g>
                {/* Golden Dollar Coin + Upward Profit Arrow (VALUE) */}
                <g transform="translate(520, 60)">
                  <path
                    d="M 4 44 L 18 32 L 26 36 L 42 12"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 35 12 L 42 12 L 42 19"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="20"
                    cy="38"
                    r="14"
                    fill="#fbbf24"
                    stroke="#92400e"
                    strokeWidth="1.4"
                  />
                  <circle
                    cx="20"
                    cy="38"
                    r="10.5"
                    fill="none"
                    stroke="#fef3c7"
                    strokeWidth="1"
                  />
                  <text
                    x="20"
                    y="42.5"
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="900"
                    fill="#78350f"
                  >
                    $
                  </text>
                  <text
                    x="22"
                    y="69"
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="800"
                    fill="#92400e"
                  >
                    VALUE
                  </text>
                </g>
              </g>
              <text
                x="716"
                y="49"
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill="#166534"
              >
                4. VALUE &amp; EHS
              </text>
              <text
                x="716"
                y="206"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#334155"
              >
                STATIONS 5–6
              </text>
            </g>
          </svg>
        </div>

        <div
          className="gf-fade-slide mt-4 rounded-md border-s-4 bg-white p-4 dark:bg-slate-800/80"
          style={{ borderColor: active.color }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="!m-0 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              {active.title}
            </h4>
            <span
              dir="ltr"
              className="rounded bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {active.terms}
            </span>
          </div>
          <p className="!mb-2 !mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {active.role}
          </p>
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span style={{ color: active.color }}>
              {isAr ? 'شبه إيه في حياتنا؟ ' : 'Everyday analogy: '}
            </span>
            {active.analogy}
          </div>
        </div>
      </div>
    </figure>
  );
}
