import { useId, useState } from 'react';

interface ExamBlueprintPacingVisualProps {
  lang?: 'ar' | 'en';
}

type LapId = 'all' | 'lap1' | 'lap2' | 'lap3';

const PILLARS = [
  {
    id: 'P3',
    ar: 'موثوقية المعدات',
    en: 'Equipment Reliability',
    questions: 33,
    pct: 30,
    color: '#0284c7',
    lightBg: 'bg-sky-50 border-sky-200 text-sky-900',
  },
  {
    id: 'P5',
    ar: 'إدارة العمل',
    en: 'Work Management',
    questions: 25,
    pct: 23,
    color: '#059669',
    lightBg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  },
  {
    id: 'P1',
    ar: 'الأعمال والإدارة',
    en: 'Business & Management',
    questions: 22,
    pct: 20,
    color: '#d97706',
    lightBg: 'bg-amber-50 border-amber-200 text-amber-900',
  },
  {
    id: 'P2',
    ar: 'موثوقية العمليات',
    en: 'Process Reliability',
    questions: 16,
    pct: 14,
    color: '#4f46e5',
    lightBg: 'bg-indigo-50 border-indigo-200 text-indigo-900',
  },
  {
    id: 'P4',
    ar: 'التنظيم والقيادة',
    en: 'Org & Leadership',
    questions: 14,
    pct: 13,
    color: '#e11d48',
    lightBg: 'bg-rose-50 border-rose-200 text-rose-900',
  },
];

const LAPS: {
  id: Exclude<LapId, 'all'>;
  startMin: number;
  endMin: number;
  duration: number;
  targetQs: string;
  color: string;
  arTitle: string;
  enTitle: string;
  arRule: string;
  enRule: string;
  runnerX: number;
  runnerY: number;
}[] = [
  {
    id: 'lap1',
    startMin: 0,
    endMin: 60,
    duration: 60,
    targetQs: '60–65 Qs',
    color: '#059669',
    arTitle: 'الجولة 1: المكاسب السريعة',
    enTitle: 'Pass 1: Easy Wins',
    arRule: 'أجب فوراً عن كل سؤال واضح في أقل من دقيقة وضع علامة على الباقي.',
    enRule: 'Lock every clear answer under 60 seconds and flag the rest.',
    runnerX: 255,
    runnerY: 66,
  },
  {
    id: 'lap2',
    startMin: 60,
    endMin: 125,
    duration: 65,
    targetQs: '35–40 Qs',
    color: '#0284c7',
    arTitle: 'الجولة 2: الحسابات والسيناريوهات',
    enTitle: 'Pass 2: Calc & Scenarios',
    arRule: 'حل مسائل MTBF وOEE وLCC والسيناريوهات الطويلة بهدوء وتركيز.',
    enRule: 'Work through MTBF, OEE, LCC, and multi-line scenarios steadily.',
    runnerX: 525,
    runnerY: 132,
  },
  {
    id: 'lap3',
    startMin: 125,
    endMin: 150,
    duration: 25,
    targetQs: '10–15 Qs',
    color: '#d97706',
    arTitle: 'الجولة 3: المراجعة والتخمين الذكي',
    enTitle: 'Pass 3: Flagged Review & Guess',
    arRule: 'راجع المؤجّلة ولا تترك أي خانة فارغة لأن الخطأ بلا خصم.',
    enRule: 'Audit flagged items and fill every blank — zero guessing penalty.',
    runnerX: 192,
    runnerY: 194,
  },
];

export default function ExamBlueprintPacingVisual({
  lang = 'ar',
}: ExamBlueprintPacingVisualProps) {
  const isAr = lang === 'ar';
  const [activeLap, setActiveLap] = useState<LapId>('all');
  const [selectedPillar, setSelectedPillar] = useState<string>('P3');
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const currentLapObj = LAPS.find((l) => l.id === activeLap) ?? null;
  const activePillarObj =
    PILLARS.find((p) => p.id === selectedPillar) ?? PILLARS[0];

  const runnerPos = currentLapObj
    ? { x: currentLapObj.runnerX, y: currentLapObj.runnerY }
    : { x: 140, y: 128 };

  const activeColor = currentLapObj ? currentLapObj.color : '#0f172a';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'مخطط ماراثون الامتحان وتوزيع ركائز SMRP الرسمية'
            : 'Exam Marathon Pacing Track & Official SMRP Blueprint'}
        </span>
        <span
          dir="ltr"
          className="rounded bg-[#FAF7F0] px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-700 border border-slate-300 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-600"
        >
          110 Qs • 150 min • ~82 s/Q
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-6 dark:bg-slate-950/60">
        {/* Oval Marathon Stadium Track SVG */}
        <svg
          viewBox="0 0 680 250"
          className="mx-auto block w-full max-w-3xl"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مسار ماراثون الامتحان من 0 إلى 150 دقيقة مقسم إلى 3 جولات'
              : 'Exam marathon pacing track from 0 to 150 minutes in 3 passes'
          }
        >
          <defs>
            <linearGradient
              id={`${uid}-field`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#efe9db" />
              <stop offset="100%" stopColor="#e5decd" />
            </linearGradient>
            <filter
              id={`${uid}-shadow`}
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
            >
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="2.5"
                floodColor="#0f172a"
                floodOpacity="0.14"
              />
            </filter>
          </defs>

          {/* Subtle Blueprint Grid */}
          <g stroke="#e2ddd1" strokeWidth="1" opacity="0.65">
            <line x1="0" y1="62" x2="680" y2="62" />
            <line x1="0" y1="125" x2="680" y2="125" />
            <line x1="0" y1="188" x2="680" y2="188" />
            <line x1="170" y1="0" x2="170" y2="250" />
            <line x1="340" y1="0" x2="340" y2="250" />
            <line x1="510" y1="0" x2="510" y2="250" />
          </g>

          {/* Outer Track Bed */}
          <rect
            x="64"
            y="38"
            width="552"
            height="174"
            rx="87"
            fill="#d6cfc0"
            stroke="#b8af9c"
            strokeWidth="2"
          />

          {/* Inner Track Infield */}
          <rect
            x="108"
            y="82"
            width="464"
            height="86"
            rx="43"
            fill={`url(#${uid}-field)`}
            stroke="#c7bea9"
            strokeWidth="1.5"
          />

          {/* Lane Dashed Divider */}
          <rect
            x="86"
            y="60"
            width="508"
            height="130"
            rx="65"
            fill="none"
            stroke="#faf7f0"
            strokeWidth="1.5"
            strokeDasharray="7 7"
            opacity="0.7"
          />

          {/* Lap 1 Segment: Top Straight (0 -> 60 min) */}
          <path
            d="M 150 60 L 495 60"
            fill="none"
            stroke="#059669"
            strokeWidth={activeLap === 'lap1' ? 22 : 16}
            strokeLinecap="round"
            opacity={activeLap === 'all' || activeLap === 'lap1' ? 1 : 0.25}
            className="transition-all duration-300 motion-reduce:transition-none cursor-pointer"
            onClick={() => setActiveLap('lap1')}
          />

          {/* Lap 2 Segment: Right Curve + Lower Right (60 -> 125 min) */}
          <path
            d="M 495 60 A 65 65 0 0 1 560 125 A 65 65 0 0 1 495 190 L 320 190"
            fill="none"
            stroke="#0284c7"
            strokeWidth={activeLap === 'lap2' ? 22 : 16}
            strokeLinecap="round"
            opacity={activeLap === 'all' || activeLap === 'lap2' ? 1 : 0.25}
            className="transition-all duration-300 motion-reduce:transition-none cursor-pointer"
            onClick={() => setActiveLap('lap2')}
          />

          {/* Lap 3 Segment: Lower Left + Left Curve (125 -> 150 min) */}
          <path
            d="M 320 190 L 150 190 A 65 65 0 0 1 85 125 A 65 65 0 0 1 150 60"
            fill="none"
            stroke="#d97706"
            strokeWidth={activeLap === 'lap3' ? 22 : 16}
            strokeLinecap="round"
            opacity={activeLap === 'all' || activeLap === 'lap3' ? 1 : 0.25}
            className="transition-all duration-300 motion-reduce:transition-none cursor-pointer"
            onClick={() => setActiveLap('lap3')}
          />

          {/* Start / Finish Gate */}
          <line
            x1="150"
            y1="38"
            x2="150"
            y2="82"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
          <rect x="118" y="14" width="64" height="20" rx="10" fill="#0f172a" />
          <text
            x="150"
            y="28"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#faf7f0"
          >
            0 / 150m
          </text>

          {/* 60 min Split Post */}
          <circle
            cx="495"
            cy="60"
            r="6"
            fill="#faf7f0"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
          <text
            x="495"
            y="26"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#065f46"
          >
            60 min
          </text>

          {/* 125 min Split Post */}
          <circle
            cx="320"
            cy="190"
            r="6"
            fill="#faf7f0"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
          <text
            x="320"
            y="228"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#b45309"
          >
            125 min
          </text>

          {/* Segment Badges on Track */}
          <text
            x="322"
            y="64"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#ffffff"
            style={{ pointerEvents: 'none' }}
          >
            PASS 1 • 60 min
          </text>
          <text
            x="440"
            y="194"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#ffffff"
            style={{ pointerEvents: 'none' }}
          >
            PASS 2 • 65 min
          </text>
          <text
            x="220"
            y="194"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#ffffff"
            style={{ pointerEvents: 'none' }}
          >
            PASS 3 • 25m
          </text>

          {/* Center Infield Scoreboard */}
          <text
            x="340"
            y="118"
            textAnchor="middle"
            fontSize="20"
            fontWeight="800"
            fill="#0f172a"
          >
            110 Qs / 150 min
          </text>
          <text
            x="340"
            y="139"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="600"
            fill="#475569"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr
              ? 'معدل الإيقاع: ~82 ثانية لكل سؤال (بلا خصم)'
              : 'Target pace: ~82 sec/question (no penalty)'}
          </text>

          {/* Interactive Runner Marker */}
          <g
            transform={`translate(${runnerPos.x}, ${runnerPos.y})`}
            filter={`url(#${uid}-shadow)`}
            className="transition-transform duration-500 motion-reduce:transition-none"
          >
            <circle
              cx="0"
              cy="0"
              r="11"
              fill={activeColor}
              stroke="#faf7f0"
              strokeWidth="3"
            />
            <circle cx="0" cy="0" r="3.5" fill="#faf7f0" />
          </g>
        </svg>

        {/* Slim Lap Selector */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveLap('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
              activeLap === 'all'
                ? 'bg-slate-800 text-white dark:bg-sky-600'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'السباق الكامل (150 د)' : 'Full Race (150 min)'}
          </button>
          {LAPS.map((lap) => (
            <button
              key={lap.id}
              type="button"
              onClick={() => setActiveLap(lap.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                activeLap === lap.id
                  ? 'text-white shadow-sm'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
              style={
                activeLap === lap.id
                  ? { backgroundColor: lap.color }
                  : undefined
              }
            >
              {isAr ? lap.arTitle : lap.enTitle}
            </button>
          ))}
        </div>

        {/* Single-line Pacing Takeaway */}
        <div className="mt-3 rounded-lg border border-slate-300/80 bg-[#EFECE4] px-4 py-2.5 text-center text-xs sm:text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          {currentLapObj ? (
            <>
              <strong style={{ color: currentLapObj.color }}>
                <span dir="ltr">
                  {currentLapObj.startMin}–{currentLapObj.endMin} min (
                  {currentLapObj.targetQs})
                </span>
                :{' '}
              </strong>
              {isAr ? currentLapObj.arRule : currentLapObj.enRule}
            </>
          ) : isAr ? (
            'اضغط على أي جولة على المسار لترى توقيتها، وميزانيتك الذهبية أن تصل إلى 125 دقيقة وقد أنهيت القراءة الثانية.'
          ) : (
            'Select any lap above to inspect its pacing window — aim to reach minute 125 with your second pass complete.'
          )}
        </div>

        {/* Proportional Official SMRP 5-Pillar Ribbon */}
        <div className="mt-5 border-t border-slate-300/80 pt-4 dark:border-slate-700">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>
              {isAr
                ? 'التوزيع الرسمي لركائز SMRP داخل الـ 110 أسئلة'
                : 'Official SMRP 5-Pillar Weighting (110 Questions)'}
            </span>
            <span
              dir="ltr"
              className="font-mono text-slate-600 dark:text-slate-400"
            >
              {activePillarObj.id}: {activePillarObj.questions} Qs (
              {activePillarObj.pct}%)
            </span>
          </div>

          <div className="flex h-9 w-full overflow-hidden rounded-lg border border-slate-300 shadow-inner dark:border-slate-700">
            {PILLARS.map((p) => {
              const isSelected = p.id === selectedPillar;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPillar(p.id)}
                  style={{
                    width: `${p.pct}%`,
                    backgroundColor: p.color,
                    opacity: isSelected ? 1 : 0.78,
                  }}
                  className={`flex items-center justify-center border-r border-white/40 text-[11px] font-extrabold text-white transition-opacity motion-reduce:transition-none last:border-r-0 ${
                    isSelected
                      ? 'ring-2 ring-inset ring-white'
                      : 'hover:opacity-95'
                  }`}
                  title={`${p.id} — ${isAr ? p.ar : p.en}: ${p.questions} Qs (${p.pct}%)`}
                >
                  <span dir="ltr">{p.id}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {PILLARS.map((p) => {
              const isSelected = p.id === selectedPillar;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPillar(p.id)}
                  className={`rounded-lg border px-2.5 py-2 text-start text-[11px] transition-colors motion-reduce:transition-none ${
                    isSelected
                      ? `${p.lightBg} shadow-sm dark:bg-slate-800 dark:text-white dark:border-sky-500`
                      : 'border-slate-200 bg-white/80 text-slate-700 hover:bg-white dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 font-extrabold">
                    <span dir="ltr">{p.id}</span>
                    <span dir="ltr" style={{ color: p.color }}>
                      {p.questions} ({p.pct}%)
                    </span>
                  </div>
                  <div className="mt-0.5 truncate font-semibold">
                    {isAr ? p.ar : p.en}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </figure>
  );
}
