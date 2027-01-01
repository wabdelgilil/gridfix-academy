import { useId, useState } from 'react';

interface PlannerTimeHorizonVisualProps {
  lang?: 'ar' | 'en';
}

const PRINCIPLES = [
  {
    num: 1,
    titleAr: 'فصل المخططين عن التنفيذ',
    titleEn: 'Separate Planners',
    descAr:
      'يتبع المخططون خطاً إدارياً مستقلاً عن مشرفي الورديات حتى لا يُسحبوا لإطفاء حرائق اليوم.',
    descEn:
      'Planners report independently from field supervisors so they stay focused ahead of execution.',
  },
  {
    num: 2,
    titleAr: 'العمل المستقبلي أولاً',
    titleEn: 'Future Work First',
    descAr:
      '80%–90% من أسبوع المخطط يذهب لحزم الأسبوع القادم وما بعده؛ المشرف يدير تنفيذ اليوم.',
    descEn:
      '80%–90% of the planner’s week goes to next week’s packages while supervisors run today.',
  },
  {
    num: 3,
    titleAr: 'ملفات الأصول الفردية',
    titleEn: 'Minifiles',
    descAr:
      'حفظ التاريخ الفني والرسومات والقطع على مستوى كل معدة فردية (Minifile) لعدم تكرار الأخطاء.',
    descEn:
      'Maintain BOMs, drawings, and notes at the individual asset level so plans compound in quality.',
  },
  {
    num: 4,
    titleAr: 'تقديرات بخبرة المخطط',
    titleEn: 'Planner Estimates',
    descAr:
      'تُبنى ساعات العمل على خبرة المخطط الحقلية وملف المعدة وتُحسَّن تدريجياً بالتغذية الراجعة.',
    descEn:
      'Hour estimates reflect craft judgment and minifile history, sharpened by closeout feedback.',
  },
  {
    num: 5,
    titleAr: 'احترام مهارة الفنيين',
    titleEn: 'Respect Craft Skill',
    descAr:
      'تُكتب المعايير الحرجة والقطع والتصاريح دون إملاء تفاصيل بديهية تُهين خبرة الفني المحترف.',
    descEn:
      'State scope, specs, permits, and parts cleanly without micromanaging basic trade technique.',
  },
  {
    num: 6,
    titleAr: 'قياس الأداء بـ Wrench Time',
    titleEn: 'Measure Wrench Time',
    descAr:
      'النجاح الحقيقي للتخطيط يُقاس بارتفاع زمن الأداة الفعلي عبر عينات العمل لا بكثرة الأوراق.',
    descEn:
      'Judge planning effectiveness through measured Wrench Time improvement, never paperwork count.',
  },
];

export default function PlannerTimeHorizonVisual({
  lang = 'ar',
}: PlannerTimeHorizonVisualProps) {
  const [emgPct, setEmgPct] = useState<number>(10);
  const [activeP, setActiveP] = useState<number>(1);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;

  // Lever physics: tilt gracefully from +8° (protected, lifting 25× crew output) to -14° (collapsed under firefighting)
  const extraPull = Math.max(0, emgPct - 10);
  const tiltDeg = 8 - extraPull * 0.55;
  const crewWt = Math.max(28, Math.round(55 - extraPull * 0.65));
  const lostFte = ((25 * (55 - crewWt)) / 55).toFixed(1);
  const healthy = emgPct <= 15;
  const sel = PRINCIPLES.find((p) => p.num === activeP) ?? PRINCIPLES[0];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'اللوحة 5: رافعة أرخميدس للمخطط (1 مخطط يرفع إنتاجية 25 فنياً)'
            : 'Plate 5: The Planner Leverage Fulcrum (1 Planner Lifting 25 Technicians)'}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-700 dark:text-slate-300">
            {isAr ? 'سحب المخطط للطوارئ:' : 'Emergency pull:'}
          </span>
          <input
            type="range"
            min={0}
            max={50}
            step={5}
            value={emgPct}
            onChange={(e) => setEmgPct(Number(e.target.value))}
            aria-label={
              isAr
                ? 'نسبة سحب المخطط إلى الطوارئ'
                : 'Percentage of planner week pulled into emergencies'
            }
            className="h-1.5 w-28 cursor-pointer accent-emerald-700 sm:w-36"
          />
          <span
            dir="ltr"
            className={`font-mono text-[11px] font-extrabold ${healthy ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}
          >
            {emgPct}%
          </span>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-2 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 284"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'رافعة ميكانيكية توضح أثر حماية وقت المخطط على إنتاجية 25 فنياً'
              : 'Mechanical fulcrum lever illustrating how 1 protected planner leverages 25 technicians'
          }
        >
          <defs>
            <pattern
              id={gridId}
              width="26"
              height="26"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 26 0 L 0 0 0 26"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="0.5"
                opacity="0.5"
              />
            </pattern>
          </defs>
          <rect width="760" height="284" rx="10" fill={`url(#${gridId})`} />

          {/* Drafting baseline ground */}
          <line
            x1="48"
            y1="234"
            x2="712"
            y2="234"
            stroke="#64748b"
            strokeWidth="2"
          />
          {/* Hatch marks under baseline */}
          {[
            70, 110, 150, 190, 230, 270, 310, 350, 390, 430, 470, 510, 550, 590,
            630, 670,
          ].map((hx) => (
            <line
              key={hx}
              x1={hx}
              y1="234"
              x2={hx - 8}
              y2="242"
              stroke="#94a3b8"
              strokeWidth="1"
            />
          ))}

          {/* Editorial top caption */}
          <text
            x="48"
            y="34"
            fontSize="9.5"
            fontWeight="800"
            fill="#475569"
            letterSpacing="1.2"
            fontFamily="ui-monospace, monospace"
          >
            RATIO: 1 PLANNER : 20–30 TECHNICIANS (DOC PALMER)
          </text>
          <text
            x="712"
            y="34"
            textAnchor="end"
            fontSize="10.5"
            fontWeight="900"
            fill={healthy ? '#047857' : '#be123c'}
            fontFamily="ui-monospace, monospace"
          >
            {healthy
              ? `CREW WT: ${crewWt}% (PROTECTED)`
              : `CREW WT: ${crewWt}% (−${lostFte} FTE LOST)`}
          </text>

          {/* Steel triangular fulcrum */}
          <polygon
            points="296,234 328,168 360,234"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="2"
          />
          <circle
            cx="328"
            cy="176"
            r="6"
            fill="#e2e8f0"
            stroke="#0f172a"
            strokeWidth="1.5"
          />
          <text
            x="328"
            y="256"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="800"
            fill="#334155"
            fontFamily="ui-monospace, monospace"
          >
            SEPARATION FULCRUM
          </text>

          {/* Tilting Lever Beam Assembly */}
          <g
            style={{
              transformOrigin: '328px 176px',
              transformBox: 'view-box',
              transform: `rotate(${tiltDeg}deg)`,
              transition: 'transform 320ms cubic-bezier(0.22,1,0.36,1)',
            }}
            className="motion-reduce:transition-none"
          >
            {/* Beam bar */}
            <rect
              x="88"
              y="168"
              width="568"
              height="16"
              rx="5"
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            {/* Ruler ticks along beam */}
            {[120, 170, 220, 270, 380, 430, 480, 530, 580, 630].map((tx) => (
              <line
                key={tx}
                x1={tx}
                y1="168"
                x2={tx}
                y2="174"
                stroke="#94a3b8"
                strokeWidth="1"
              />
            ))}

            {/* Left load: 1 Planner block */}
            <g transform="translate(108, 102)">
              <rect
                x="0"
                y="0"
                width="84"
                height="66"
                rx="8"
                fill="#0f766e"
                stroke="#115e59"
                strokeWidth="2"
              />
              <text
                x="42"
                y="26"
                textAnchor="middle"
                fontSize="11"
                fontWeight="900"
                fill="#ffffff"
                fontFamily="ui-monospace, monospace"
              >
                1 PLANNER
              </text>
              <text
                x="42"
                y="42"
                textAnchor="middle"
                fontSize="8.2"
                fontWeight="700"
                fill="#ccfbf1"
                fontFamily="ui-monospace, monospace"
              >
                {`${Math.max(0, 90 - emgPct)}% FUTURE`}
              </text>
              <text
                x="42"
                y="55"
                textAnchor="middle"
                fontSize="7.4"
                fontWeight="700"
                fill="#99f6e4"
                fontFamily="ui-monospace, monospace"
              >
                10% FEEDBACK
              </text>
            </g>

            {/* Dropping Red Firefighting Anvil on the right side when emergency pull rises */}
            {emgPct > 10 && (
              <g transform="translate(226, 114)">
                <rect
                  x="0"
                  y={Math.max(0, 54 - extraPull * 1.1)}
                  width="64"
                  height={Math.min(54, 18 + extraPull * 0.85)}
                  rx="4"
                  fill="#be123c"
                  stroke="#881337"
                  strokeWidth="1.6"
                />
                <text
                  x="32"
                  y={54 - Math.min(20, extraPull * 0.45)}
                  textAnchor="middle"
                  fontSize="7.6"
                  fontWeight="900"
                  fill="#ffffff"
                  fontFamily="ui-monospace, monospace"
                >
                  EMG {emgPct}%
                </text>
              </g>
            )}

            {/* Right payload: 25 Technician mini-blocks stacked 5x5 */}
            <g transform="translate(494, 72)">
              {Array.from({ length: 25 }).map((_, i) => {
                const col = i % 5;
                const row = Math.floor(i / 5);
                const impaired = Math.round(Number(lostFte));
                const isLost = i >= 25 - impaired;
                return (
                  <rect
                    key={i}
                    x={col * 28}
                    y={row * 18}
                    width="24"
                    height="14"
                    rx="3"
                    fill={isLost ? '#e11d48' : '#059669'}
                    stroke="#ffffff"
                    strokeWidth="1"
                    className="transition-colors duration-200 motion-reduce:transition-none"
                  />
                );
              })}
              <text
                x="68"
                y="-8"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="900"
                fill={healthy ? '#065f46' : '#9f1239'}
                fontFamily="ui-monospace, monospace"
              >
                25 TECHNICIANS
              </text>
            </g>
          </g>

          {/* Reference level arrow for protected state */}
          <text
            x="68"
            y="256"
            fontSize="8.2"
            fontWeight="700"
            fill="#0f766e"
            fontFamily="ui-monospace, monospace"
          >
            {healthy
              ? 'OPTIMAL LEVERAGE: 2.0× OUTPUT'
              : 'WARNING: PIPELINE STARVING'}
          </text>
          <text
            x="692"
            y="256"
            textAnchor="end"
            fontSize="8.2"
            fontWeight="700"
            fill="#475569"
            fontFamily="ui-monospace, monospace"
          >
            RED BLOCKS = LOST EQUIVALENT FTE
          </text>
        </svg>

        {/* Minimal typographic horizontal rail for Doc Palmer's 6 Principles (no heavy cards!) */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-slate-300/80 pt-3 text-[11px] dark:border-slate-700">
          {PRINCIPLES.map((p) => {
            const act = p.num === activeP;
            return (
              <button
                key={p.num}
                type="button"
                onClick={() => setActiveP(p.num)}
                className={`cursor-pointer border-b-2 pb-0.5 font-bold transition-colors motion-reduce:transition-none ${
                  act
                    ? 'border-emerald-600 text-slate-900 dark:border-emerald-400 dark:text-white'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <span dir="ltr" className="me-1 font-mono text-[10px]">
                  0{p.num}
                </span>
                {isAr ? p.titleAr : p.titleEn}
              </button>
            );
          })}
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#EFECE4] px-5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
        <strong className="text-slate-900 dark:text-slate-100">
          {isAr ? `${sel.num}. ${sel.titleAr}:` : `${sel.num}. ${sel.titleEn}:`}
        </strong>{' '}
        {isAr ? sel.descAr : sel.descEn}
      </figcaption>
    </figure>
  );
}
