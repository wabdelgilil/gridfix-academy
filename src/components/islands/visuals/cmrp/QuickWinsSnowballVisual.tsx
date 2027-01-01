import { useId, useState } from 'react';

interface QuickWinsSnowballVisualProps {
  lang?: 'ar' | 'en';
}

const MILESTONES = [
  {
    day: 30,
    x: 150,
    y: 120,
    r: 16,
    labelAr: 'اليوم 30',
    labelEn: 'Day 30',
    titleAr: 'تنظيف أصل حرج واحد وإيقاف تسريب متكرر',
    titleEn: 'Clean 1 critical asset and stop 1 repeat leak',
    descAr: 'فوز صغير سريع بتكلفة ضئيلة يكسر حاجز التشكيك في الورشة.',
    descEn: 'A tiny, low-cost win breaks skepticism on the shop floor.',
  },
  {
    day: 60,
    x: 330,
    y: 166,
    r: 24,
    labelAr: 'اليوم 60',
    labelEn: 'Day 60',
    titleAr: 'إلغاء عطل مزمن متكرر في مضخة عنق الزجاجة',
    titleEn: 'Eliminate chronic failure on a bottleneck pump',
    descAr: 'المشكّكون يبدأون بالمشاركة بعد أن رأوا ليالي طوارئ أقل.',
    descEn: 'Former skeptics join in after experiencing fewer night callouts.',
  },
  {
    day: 90,
    x: 515,
    y: 214,
    r: 34,
    labelAr: 'اليوم 90',
    labelEn: 'Day 90',
    titleAr: 'ثقة الميزانية ودعم المدير التنفيذي',
    titleEn: 'Budget trust and executive sponsorship',
    descAr: 'تقرير مالي موثق يشتري لك صبر الإدارة العليا للعام القادم.',
    descEn:
      'Documented results buy executive patience for the full transformation.',
  },
  {
    day: 365,
    x: 705,
    y: 262,
    r: 46,
    labelAr: 'السنة 1',
    labelEn: 'Year 1',
    titleAr: 'ثقافة اعتمادية راسخة في المصنع كله',
    titleEn: 'Full plant-wide reliability culture',
    descAr: 'الأرقام والمكافآت والترقيات تدور جميعها حول منع الأعطال.',
    descEn: 'KPIs, rewards, and promotions all reinforce failure prevention.',
  },
];

export default function QuickWinsSnowballVisual({
  lang = 'ar',
}: QuickWinsSnowballVisualProps) {
  const isAr = lang === 'ar';
  const [stepIdx, setStepIdx] = useState(1);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const current = MILESTONES[stepIdx];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'كرة ثلج المكاسب السريعة — كيف يتحوّل فوز صغير إلى ثقافة مصنع؟'
            : 'The Quick-Wins Snowball — From One Win to Plant Culture'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-emerald-700 dark:text-emerald-400"
        >
          {isAr ? current.labelAr : current.labelEn}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 340"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'منحدر تتدحرج عليه كرة ثلج تكبر من اليوم 30 إلى السنة الأولى'
              : 'Downhill slope showing a momentum snowball growing from Day 30 to Year 1'
          }
        >
          <defs>
            <pattern
              id={`${uid}-grid`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(100,116,139,0.09)"
                strokeWidth="0.6"
              />
            </pattern>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FAF7F0" />
              <stop offset="100%" stopColor="#EFECE4" />
            </linearGradient>
            <linearGradient id={`${uid}-hill`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e6f4ee" />
              <stop offset="55%" stopColor="#c6e9d9" />
              <stop offset="100%" stopColor="#8ed4b7" />
            </linearGradient>
            <radialGradient id={`${uid}-ball`} cx="35%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#f0fdfa" />
              <stop offset="100%" stopColor="#ccfbf1" />
            </radialGradient>
            <linearGradient id={`${uid}-streak`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0f766e" stopOpacity="0" />
              <stop offset="100%" stopColor="#0f766e" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          {/* Warm drafting paper sky + faint grid */}
          <rect
            x="0"
            y="0"
            width="820"
            height="340"
            fill={`url(#${uid}-sky)`}
          />
          <rect
            x="0"
            y="0"
            width="820"
            height="340"
            fill={`url(#${uid}-grid)`}
          />

          {/* Distant soft ridge layer for depth */}
          <path
            d="M 0 128 Q 160 88, 340 132 T 690 176 Q 760 184, 820 162 L 820 340 L 0 340 Z"
            fill="#E6E2D8"
            opacity="0.7"
          />
          <path
            d="M 0 156 Q 210 112, 430 164 T 820 226 L 820 340 L 0 340 Z"
            fill="#dde8e2"
            opacity="0.65"
          />

          {/* Main slope */}
          <polygon
            points="0,96 820,308 820,340 0,340"
            fill={`url(#${uid}-hill)`}
          />

          {/* Subtle snow-drift contour texture layers inside the slope */}
          <path
            d="M 0 122 Q 190 166, 390 210 T 820 320 L 820 340 L 0 340 Z"
            fill="#ffffff"
            opacity="0.32"
          />
          <path
            d="M 0 164 Q 240 212, 490 264 T 820 336 L 820 340 L 0 340 Z"
            fill="#047857"
            opacity="0.09"
          />
          <path
            d="M 0 212 Q 200 246, 420 288 T 760 340 L 0 340 Z"
            fill="#065f46"
            opacity="0.07"
          />
          {/* Fine drift contour lines */}
          <path
            d="M 22 142 Q 140 168, 250 198"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M 210 218 Q 360 250, 505 288"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M 420 246 Q 570 282, 740 324"
            fill="none"
            stroke="#059669"
            strokeWidth="1.1"
            strokeDasharray="6 6"
            opacity="0.32"
          />

          {/* Top crisp slope rail */}
          <line
            x1="0"
            y1="96"
            x2="820"
            y2="308"
            stroke="#059669"
            strokeWidth="3.5"
          />
          <line
            x1="0"
            y1="99.5"
            x2="820"
            y2="311.5"
            stroke="#ffffff"
            strokeWidth="1.2"
            opacity="0.7"
          />

          {/* Directional momentum streaks trailing behind active snowball */}
          {(() => {
            const ballCx = current.x;
            const ballCy = current.y - current.r + 16;
            const dx = -0.968;
            const dy = -0.25;
            const nx = -dy;
            const ny = dx;
            const streakLen = 58 + stepIdx * 36;
            const offsets = [-0.62, -0.28, 0.08, 0.42, 0.72];
            return (
              <g aria-hidden="true">
                {offsets.map((factor, i) => {
                  const spread = factor * current.r;
                  const len = streakLen * (i % 2 === 0 ? 1 : 0.68);
                  const x1 = ballCx + dx * (current.r + 10) + nx * spread;
                  const y1 = ballCy + dy * (current.r + 10) + ny * spread;
                  const x2 = x1 + dx * len;
                  const y2 = y1 + dy * len;
                  return (
                    <line
                      key={i}
                      x1={x2}
                      y1={y2}
                      x2={x1}
                      y2={y1}
                      stroke={i === 2 ? '#0284c7' : `url(#${uid}-streak)`}
                      strokeWidth={i === 2 ? 2.4 : 1.7}
                      strokeLinecap="round"
                      opacity={i === 2 ? 0.52 : 0.85}
                    />
                  );
                })}
                {/* Deterministic compacted snow flecks trailing the ball */}
                {[
                  { back: 18, side: -0.5, r: 3.2 },
                  { back: 34, side: 0.45, r: 2.5 },
                  { back: 52, side: -0.2, r: 2.1 },
                  { back: 72, side: 0.25, r: 1.8 },
                ]
                  .slice(0, stepIdx + 1)
                  .map((p, idx) => (
                    <circle
                      key={idx}
                      cx={ballCx + dx * (current.r + p.back) + nx * p.side * 24}
                      cy={ballCy + dy * (current.r + p.back) + ny * p.side * 24}
                      r={p.r}
                      fill="#ffffff"
                      stroke="#0f766e"
                      strokeWidth="0.9"
                      opacity="0.75"
                    />
                  ))}
              </g>
            );
          })()}

          {/* Slope milestone pegs + tiny vector landmark icons */}
          {MILESTONES.map((m, idx) => {
            const active = idx === stepIdx;
            const passed = idx <= stepIdx;
            const iconY = m.y + 62;
            return (
              <g
                key={m.day}
                onClick={() => setStepIdx(idx)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={isAr ? m.labelAr : m.labelEn}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setStepIdx(idx);
                  }
                }}
              >
                {/* Vertical drafting guide tick */}
                <line
                  x1={m.x}
                  y1={m.y + 18}
                  x2={m.x}
                  y2={m.y + 30}
                  stroke={active ? '#047857' : '#64748b'}
                  strokeWidth="1.5"
                  opacity={passed ? 0.9 : 0.45}
                />
                <circle
                  cx={m.x}
                  cy={m.y + 18}
                  r={active ? 8 : 6}
                  fill={active ? '#047857' : '#FAF7F0'}
                  stroke="#047857"
                  strokeWidth="2.5"
                />
                <text
                  x={m.x}
                  y={m.y + 44}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill={active ? '#064e3b' : '#065f46'}
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? m.labelAr : m.labelEn}
                </text>

                {/* Tiny vector landmark icon per milestone */}
                <g
                  transform={`translate(${m.x}, ${iconY})`}
                  opacity={passed ? 0.95 : 0.45}
                >
                  <circle
                    r="11"
                    fill="#FAF7F0"
                    stroke={active ? '#047857' : '#64748b'}
                    strokeWidth="1.2"
                  />
                  {idx === 0 && (
                    /* Clean asset / leak-stop drop */
                    <path
                      d="M 0 -6 C 4 -1, 5 2, 5 4 A 5 5 0 0 1 -5 4 C -5 2, -4 -1, 0 -6 Z"
                      fill="none"
                      stroke="#0f766e"
                      strokeWidth="1.5"
                    />
                  )}
                  {idx === 1 && (
                    /* Bottleneck pump / gear */
                    <g fill="none" stroke="#0f766e" strokeWidth="1.4">
                      <circle r="3.2" />
                      <path d="M 0 -6.5 V -4.5 M 0 4.5 V 6.5 M -6.5 0 H -4.5 M 4.5 0 H 6.5 M -4.6 -4.6 L -3.2 -3.2 M 3.2 3.2 L 4.6 4.6 M -4.6 4.6 L -3.2 3.2 M 3.2 -3.2 L 4.6 -4.6" />
                    </g>
                  )}
                  {idx === 2 && (
                    /* Executive budget / bar chart */
                    <g fill="#0f766e">
                      <rect x="-5.5" y="1" width="2.6" height="4.5" rx="0.6" />
                      <rect x="-1.3" y="-2" width="2.6" height="7.5" rx="0.6" />
                      <rect x="2.9" y="-5.5" width="2.6" height="11" rx="0.6" />
                    </g>
                  )}
                  {idx === 3 && (
                    /* Plant-wide culture summit flag */
                    <g>
                      <line
                        x1="-4"
                        y1="-6"
                        x2="-4"
                        y2="6"
                        stroke="#0f766e"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M -3.5 -5.5 L 5.5 -2.5 L -3.5 0.5 Z"
                        fill="#059669"
                      />
                    </g>
                  )}
                </g>
              </g>
            );
          })}

          {/* Expanding momentum snowball */}
          <g
            transform={`translate(${current.x}, ${current.y - current.r + 16})`}
            className="transition-transform duration-300 motion-reduce:transition-none"
          >
            {/* Outer trust aura rings */}
            {stepIdx >= 1 && (
              <circle
                r={current.r + 10}
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.2"
                strokeDasharray="6 5"
                opacity="0.65"
              />
            )}
            {stepIdx >= 2 && (
              <circle
                r={current.r + 20}
                fill="none"
                stroke="#d97706"
                strokeWidth="1.8"
                strokeDasharray="4 6"
                opacity="0.6"
              />
            )}
            <circle
              r={current.r}
              fill={`url(#${uid}-ball)`}
              stroke="#0f766e"
              strokeWidth="3.2"
            />
            {/* Inner compounding rings showing prior wins inside */}
            {stepIdx >= 1 && (
              <circle
                r={current.r * 0.72}
                fill="none"
                stroke="#5eead4"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
            )}
            {stepIdx >= 2 && (
              <circle
                r={current.r * 0.48}
                fill="none"
                stroke="#99f6e4"
                strokeWidth="1.1"
              />
            )}
            <circle
              cx={-current.r * 0.28}
              cy={-current.r * 0.26}
              r={current.r * 0.2}
              fill="#ffffff"
              opacity="0.85"
            />
            <text
              y="5"
              textAnchor="middle"
              fontSize={stepIdx >= 2 ? 13 : 10.5}
              fontWeight="900"
              fill="#0f766e"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {isAr ? `م ${stepIdx + 1}` : `W${stepIdx + 1}`}
            </text>
          </g>
        </svg>

        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
          {MILESTONES.map((m, idx) => (
            <button
              key={m.day}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition ${
                idx === stepIdx
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? m.labelAr : m.labelEn}
            </button>
          ))}
        </div>

        <p className="mt-2.5 text-sm font-black text-slate-900 dark:text-white">
          {isAr ? current.titleAr : current.titleEn}
        </p>
        <p className="mt-0.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {isAr ? current.descAr : current.descEn}
        </p>
      </div>
    </figure>
  );
}
