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
          viewBox="0 0 820 330"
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
            <linearGradient id={`${uid}-hill`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d1fae5" />
              <stop offset="100%" stopColor="#6ee7b7" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="820" height="330" fill="#fefcf6" />

          {/* Slope */}
          <polygon
            points="0,96 820,308 820,330 0,330"
            fill={`url(#${uid}-hill)`}
          />
          <line
            x1="0"
            y1="96"
            x2="820"
            y2="308"
            stroke="#059669"
            strokeWidth="3.5"
          />

          {/* Milestone pegs */}
          {MILESTONES.map((m, idx) => {
            const active = idx === stepIdx;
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
                <circle
                  cx={m.x}
                  cy={m.y + 18}
                  r={active ? 8 : 6}
                  fill={active ? '#047857' : '#ffffff'}
                  stroke="#047857"
                  strokeWidth="2.5"
                />
                <text
                  x={m.x}
                  y={m.y + 42}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill="#065f46"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr ? m.labelAr : m.labelEn}
                </text>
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
                strokeWidth="2.5"
                strokeDasharray="6 5"
                opacity="0.65"
              />
            )}
            {stepIdx >= 2 && (
              <circle
                r={current.r + 20}
                fill="none"
                stroke="#d97706"
                strokeWidth="2"
                strokeDasharray="4 6"
                opacity="0.6"
              />
            )}
            <circle
              r={current.r}
              fill="#ffffff"
              stroke="#0f766e"
              strokeWidth="3.5"
            />
            <circle
              cx={-current.r * 0.28}
              cy={-current.r * 0.26}
              r={current.r * 0.22}
              fill="#ccfbf1"
            />
            <text
              y="5"
              textAnchor="middle"
              fontSize={stepIdx >= 2 ? 13 : 10}
              fontWeight="900"
              fill="#0f766e"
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
