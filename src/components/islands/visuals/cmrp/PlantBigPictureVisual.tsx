import { useState } from 'react';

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
            width="600"
            height="210"
            viewBox="0 0 600 210"
            className="mx-auto h-auto w-full max-w-[600px]"
            style={{ direction: 'ltr' }}
            aria-label="Interactive 4-zone plant map"
          >
            <defs>
              <linearGradient id="pbp-blue" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#1482DB" />
                <stop offset="100%" stopColor="#08467d" />
              </linearGradient>
              <linearGradient id="pbp-amber" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fcd34d" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient id="pbp-orange" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fdba74" />
                <stop offset="50%" stopColor="#D9480F" />
                <stop offset="100%" stopColor="#7c2d12" />
              </linearGradient>
              <linearGradient id="pbp-green" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="50%" stopColor="#16a34a" />
                <stop offset="100%" stopColor="#14532d" />
              </linearGradient>
              <linearGradient id="pbp-chrome" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
            </defs>

            {/* Connecting Flow Track */}
            <line
              x1="80"
              y1="104"
              x2="520"
              y2="104"
              stroke="#cbd5e1"
              strokeWidth="4"
              strokeDasharray="6 6"
            />

            {/* Zone 1: Asset (Pump-Motor) */}
            <g
              onClick={() => setZone('asset')}
              className="cursor-pointer"
              opacity={zone === 'asset' ? 1 : 0.48}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="16"
                y="24"
                width="128"
                height="162"
                rx="10"
                fill="#ffffff"
                stroke={zone === 'asset' ? '#1482DB' : '#94a3b8'}
                strokeWidth={zone === 'asset' ? 3 : 1.5}
              />
              <rect
                x="30"
                y="114"
                width="100"
                height="10"
                rx="2"
                fill="url(#pbp-chrome)"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <rect
                x="38"
                y="76"
                width="44"
                height="38"
                rx="4"
                fill="url(#pbp-blue)"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <rect
                x="82"
                y="90"
                width="16"
                height="10"
                fill="url(#pbp-chrome)"
                stroke="#0f172a"
                strokeWidth="1"
              />
              <circle
                cx="108"
                cy="95"
                r="18"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="1.6"
              />
              <g
                className="gf-spin"
                style={{
                  transformBox: 'view-box',
                  transformOrigin: '108px 95px',
                }}
              >
                <line
                  x1="108"
                  y1="81"
                  x2="108"
                  y2="109"
                  stroke="#e2e8f0"
                  strokeWidth="2.5"
                />
                <line
                  x1="94"
                  y1="95"
                  x2="122"
                  y2="95"
                  stroke="#e2e8f0"
                  strokeWidth="2.5"
                />
              </g>
              <text
                x="80"
                y="50"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0c5ba0"
              >
                1. ASSET
              </text>
              <text
                x="80"
                y="152"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#334155"
              >
                STATIONS 1–2
              </text>
              <text
                x="80"
                y="168"
                textAnchor="middle"
                fontSize="8.5"
                fill="#64748b"
              >
                P-F • FMEA • RCM
              </text>
            </g>

            {/* Zone 2: Process Line */}
            <g
              onClick={() => setZone('process')}
              className="cursor-pointer"
              opacity={zone === 'process' ? 1 : 0.48}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="162"
                y="24"
                width="128"
                height="162"
                rx="10"
                fill="#ffffff"
                stroke={zone === 'process' ? '#d97706' : '#94a3b8'}
                strokeWidth={zone === 'process' ? 3 : 1.5}
              />
              <rect
                x="176"
                y="106"
                width="100"
                height="14"
                rx="7"
                fill="url(#pbp-chrome)"
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <rect
                x="184"
                y="80"
                width="22"
                height="24"
                rx="3"
                fill="url(#pbp-amber)"
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              <rect
                x="214"
                y="72"
                width="24"
                height="32"
                rx="3"
                fill="#dc2626"
                stroke="#0f172a"
                strokeWidth="1.4"
              />
              <rect
                x="246"
                y="84"
                width="22"
                height="20"
                rx="3"
                fill="url(#pbp-amber)"
                stroke="#0f172a"
                strokeWidth="1.3"
              />
              <text
                x="226"
                y="50"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#92400e"
              >
                2. PROCESS
              </text>
              <text
                x="226"
                y="152"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#334155"
              >
                STATION 3
              </text>
              <text
                x="226"
                y="168"
                textAnchor="middle"
                fontSize="8.5"
                fill="#64748b"
              >
                TOC • OEE • RCA
              </text>
            </g>

            {/* Zone 3: CMMS Terminal */}
            <g
              onClick={() => setZone('cmms')}
              className="cursor-pointer"
              opacity={zone === 'cmms' ? 1 : 0.48}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="308"
                y="24"
                width="128"
                height="162"
                rx="10"
                fill="#ffffff"
                stroke={zone === 'cmms' ? '#D9480F' : '#94a3b8'}
                strokeWidth={zone === 'cmms' ? 3 : 1.5}
              />
              <rect
                x="328"
                y="64"
                width="88"
                height="58"
                rx="6"
                fill="#0f172a"
                stroke="url(#pbp-orange)"
                strokeWidth="2.5"
              />
              <line
                x1="340"
                y1="78"
                x2="394"
                y2="78"
                stroke="#fdba74"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="340"
                y1="90"
                x2="404"
                y2="90"
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1="340"
                y1="101"
                x2="380"
                y2="101"
                stroke="#4ade80"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <text
                x="372"
                y="116"
                textAnchor="middle"
                fontSize="7.5"
                fontWeight="700"
                fill="#e2e8f0"
              >
                WO #1042 • RTS
              </text>
              <text
                x="372"
                y="50"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#9a3412"
              >
                3. CMMS
              </text>
              <text
                x="372"
                y="152"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#334155"
              >
                STATION 4 (27%)
              </text>
              <text
                x="372"
                y="168"
                textAnchor="middle"
                fontSize="8.5"
                fill="#64748b"
              >
                Plan • Schedule • KPIs
              </text>
            </g>

            {/* Zone 4: People & Business */}
            <g
              onClick={() => setZone('people')}
              className="cursor-pointer"
              opacity={zone === 'people' ? 1 : 0.48}
              style={{ transition: 'opacity 0.25s ease' }}
            >
              <rect
                x="454"
                y="24"
                width="128"
                height="162"
                rx="10"
                fill="#ffffff"
                stroke={zone === 'people' ? '#16a34a' : '#94a3b8'}
                strokeWidth={zone === 'people' ? 3 : 1.5}
              />
              <rect
                x="478"
                y="96"
                width="18"
                height="28"
                rx="2"
                fill="url(#pbp-green)"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <rect
                x="506"
                y="80"
                width="18"
                height="44"
                rx="2"
                fill="url(#pbp-green)"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <rect
                x="534"
                y="66"
                width="18"
                height="58"
                rx="2"
                fill="url(#pbp-green)"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <text
                x="518"
                y="50"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#166534"
              >
                4. VALUE &amp; EHS
              </text>
              <text
                x="518"
                y="152"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#334155"
              >
                STATIONS 5–6
              </text>
              <text
                x="518"
                y="168"
                textAnchor="middle"
                fontSize="8.5"
                fill="#64748b"
              >
                RACI • LCC • MOC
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
