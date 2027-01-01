import { useId, useState } from 'react';

interface LeadingLaggingGaugeVisualProps {
  lang?: 'ar' | 'en';
}

export default function LeadingLaggingGaugeVisual({
  lang = 'ar',
}: LeadingLaggingGaugeVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [domain, setDomain] = useState<'car' | 'plant'>('car');
  const [mode, setMode] = useState<'forward' | 'mirror-only'>('forward');
  const isAr = lang === 'ar';
  const isCar = domain === 'car';
  const isMirrorOnly = mode === 'mirror-only';

  const windshieldItems = isCar
    ? isAr
      ? [
          { x: 170, y: 158, label: 'الوقود' },
          { x: 410, y: 132, label: 'الطريق أمامك' },
          { x: 650, y: 158, label: 'حرارة المحرك' },
        ]
      : [
          { x: 170, y: 158, label: 'Fuel Level' },
          { x: 410, y: 132, label: 'Road Ahead' },
          { x: 650, y: 158, label: 'Engine Temp' },
        ]
    : isAr
      ? [
          { x: 170, y: 158, label: 'PM / CBM' },
          { x: 410, y: 132, label: 'الالتزام بالجدول' },
          { x: 650, y: 158, label: 'فحص الزيت' },
        ]
      : [
          { x: 170, y: 158, label: 'PM / CBM' },
          { x: 410, y: 132, label: 'Schedule Comp.' },
          { x: 650, y: 158, label: 'Oil & Vibe' },
        ];

  const mirrorText = isCar
    ? isAr
      ? 'كيلومترات مضت'
      : 'Past Miles'
    : isAr
      ? 'أعطال • MTBF • تكلفة'
      : 'Breakdowns • MTBF • Cost';

  const gaugeLeftVal = isCar ? '78%' : '95%';
  const gaugeRightVal = isCar ? '88°C' : '92%';
  const gaugeLeftLbl = isCar ? (isAr ? 'الوقود' : 'FUEL') : isAr ? 'PM' : 'PM';
  const gaugeRightLbl = isCar
    ? isAr
      ? 'حرارة'
      : 'TEMP'
    : isAr
      ? 'تجهيز'
      : 'KIT';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الزجاج الأمامي (القيادي Leading) مقابل المرآة الخلفية (التأخيري Lagging)'
            : 'Windshield (Leading) vs. Rearview Mirror (Lagging)'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setDomain('car')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              isCar
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'تشبيه السيارة' : 'Car Scene'}
          </button>
          <button
            type="button"
            onClick={() => setDomain('plant')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              !isCar
                ? 'border-sky-700 bg-sky-700 text-white'
                : 'border-slate-400 bg-[#FAF7F0] text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'داخل المصنع' : 'Plant View'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 340"
          className="mx-auto h-auto w-full max-w-[820px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مشهد الزجاج الأمامي للمؤشرات القيادية مقابل المرآة الخلفية للمؤشرات التأخيرية'
              : 'Windshield view for leading KPIs vs rearview mirror for lagging KPIs'
          }
        >
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="65%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id={`${uid}-road`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id={`${uid}-dash`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id={`${uid}-mirror`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id={`${uid}-fog`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.92" />
            </linearGradient>
            <clipPath id={`${uid}-glass`}>
              <path d="M 48 228 L 92 26 Q 410 4 728 26 L 772 228 Z" />
            </clipPath>
          </defs>

          {/* Outer car A-pillar frame */}
          <rect
            x="16"
            y="8"
            width="788"
            height="324"
            rx="22"
            fill="#e2ddd1"
            stroke="#94a3b8"
            strokeWidth="2"
          />

          {/* Windshield clipped landscape */}
          <g clipPath={`url(#${uid}-glass)`}>
            <rect
              x="40"
              y="0"
              width="740"
              height="235"
              fill={`url(#${uid}-sky)`}
            />

            {/* Warm sun */}
            <circle cx="410" cy="112" r="34" fill="#fbbf24" opacity="0.45" />
            <circle cx="410" cy="112" r="20" fill="#f59e0b" opacity="0.7" />

            {/* Rolling sunlit hills */}
            <path
              d="M 40 165 Q 190 120 350 158 T 780 150 L 780 235 L 40 235 Z"
              fill="#a7d7c5"
            />
            <path
              d="M 40 182 Q 250 148 470 176 T 780 168 L 780 235 L 40 235 Z"
              fill="#74b49b"
            />

            {/* Open highway ahead */}
            <polygon
              points="372,162 448,162 670,235 150,235"
              fill={`url(#${uid}-road)`}
            />
            {/* Shoulder lines */}
            <line
              x1="374"
              y1="162"
              x2="162"
              y2="235"
              stroke="#fef3c7"
              strokeWidth="3"
            />
            <line
              x1="446"
              y1="162"
              x2="658"
              y2="235"
              stroke="#fef3c7"
              strokeWidth="3"
            />
            {/* Center dashed line */}
            <line
              x1="410"
              y1="166"
              x2="410"
              y2="232"
              stroke="#fef08a"
              strokeWidth="4"
              strokeDasharray="10 10"
            />

            {/* Subtle forward chevron markers on road */}
            <path
              d="M 386 202 L 410 188 L 434 202"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.9"
            />

            {/* Windshield leading callout pills */}
            {!isMirrorOnly &&
              windshieldItems.map((item) => (
                <g key={item.label}>
                  <line
                    x1={item.x}
                    y1={item.y + 14}
                    x2={item.x}
                    y2={item.y + 30}
                    stroke="#0f766e"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <rect
                    x={item.x - 62}
                    y={item.y - 14}
                    width="124"
                    height="28"
                    rx="14"
                    fill="#faf7f0"
                    stroke="#0d9488"
                    strokeWidth="2"
                  />
                  <text
                    x={item.x}
                    y={item.y + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#0f766e"
                    style={
                      isAr
                        ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                        : undefined
                    }
                  >
                    {item.label}
                  </text>
                </g>
              ))}

            {/* Fog overlay when looking only in mirror */}
            {isMirrorOnly && (
              <g>
                <rect
                  x="40"
                  y="0"
                  width="740"
                  height="235"
                  fill={`url(#${uid}-fog)`}
                />
                <text
                  x="410"
                  y="175"
                  textAnchor="middle"
                  fontSize="17"
                  fontWeight="800"
                  fill="#991b1b"
                  style={
                    isAr
                      ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                      : undefined
                  }
                >
                  {isAr
                    ? 'رؤية أمامية محجوبة — قيادة عمياء نحو الأعطال!'
                    : 'Windshield Fogged — Driving Blind!'}
                </text>
              </g>
            )}
          </g>

          {/* Windshield outer trim */}
          <path
            d="M 48 228 L 92 26 Q 410 4 728 26 L 772 228 Z"
            fill="none"
            stroke="#334155"
            strokeWidth="5"
          />

          {/* Leading badge top-left corner */}
          <rect
            x="104"
            y="38"
            width="136"
            height="26"
            rx="13"
            fill={isMirrorOnly ? '#64748b' : '#0f766e'}
          />
          <text
            x="172"
            y="55"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#ffffff"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'قيادي: أمامك الآن' : 'LEADING: AHEAD'}
          </text>

          {/* Rearview mirror mount stem */}
          <rect x="404" y="14" width="12" height="22" rx="3" fill="#1e293b" />
          {/* Rearview mirror housing */}
          <rect
            x="294"
            y="34"
            width="232"
            height="66"
            rx="14"
            fill="#0f172a"
            stroke={isMirrorOnly ? '#e11d48' : '#64748b'}
            strokeWidth={isMirrorOnly ? '4' : '2.5'}
          />
          <rect
            x="301"
            y="41"
            width="218"
            height="52"
            rx="9"
            fill={`url(#${uid}-mirror)`}
          />
          {/* Receding past road in mirror */}
          <polygon
            points="356,93 396,52 424,52 464,93"
            fill="#64748b"
            opacity="0.55"
          />
          <line
            x1="410"
            y1="54"
            x2="410"
            y2="92"
            stroke="#fb7185"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          <text
            x="410"
            y="60"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#fda4af"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'تأخيري: المرآة الخلفية' : 'LAGGING: REARVIEW'}
          </text>
          <text
            x="410"
            y="82"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="#fecdd3"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {mirrorText}
          </text>

          {/* Dashboard arc */}
          <path
            d="M 42 228 Q 410 198 778 228 L 796 328 L 24 328 Z"
            fill={`url(#${uid}-dash)`}
          />
          {/* Warm wood/brass accent trim along dashboard lip */}
          <path
            d="M 52 232 Q 410 204 768 232"
            fill="none"
            stroke="#d97706"
            strokeWidth="2.5"
            opacity="0.8"
          />

          {/* Left steering wheel rim arc */}
          <path
            d="M 285 328 A 125 90 0 0 1 535 328"
            fill="none"
            stroke="#0f172a"
            strokeWidth="16"
          />
          <path
            d="M 285 328 A 125 90 0 0 1 535 328"
            fill="none"
            stroke="#475569"
            strokeWidth="3"
          />
          <circle
            cx="410"
            cy="316"
            r="24"
            fill="#1e293b"
            stroke="#64748b"
            strokeWidth="2"
          />

          {/* Left Analog Gauge */}
          <g>
            <circle
              cx="205"
              cy="278"
              r="38"
              fill="#0f172a"
              stroke="#94a3b8"
              strokeWidth="3"
            />
            <path
              d="M 178 292 A 30 30 0 0 1 232 292"
              fill="none"
              stroke="#334155"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 178 292 A 30 30 0 0 1 226 262"
              fill="none"
              stroke="#14b8a6"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="205"
              y1="278"
              x2="225"
              y2="262"
              stroke="#fef08a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="205" cy="278" r="4" fill="#e2e8f0" />
            <text
              x="205"
              y="302"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#5eead4"
            >
              {gaugeLeftVal}
            </text>
            <text
              x="205"
              y="262"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#cbd5e1"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {gaugeLeftLbl}
            </text>
          </g>

          {/* Right Analog Gauge */}
          <g>
            <circle
              cx="615"
              cy="278"
              r="38"
              fill="#0f172a"
              stroke="#94a3b8"
              strokeWidth="3"
            />
            <path
              d="M 588 292 A 30 30 0 0 1 642 292"
              fill="none"
              stroke="#334155"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 588 292 A 30 30 0 0 1 636 263"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="615"
              y1="278"
              x2="635"
              y2="264"
              stroke="#fef08a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="615" cy="278" r="4" fill="#e2e8f0" />
            <text
              x="615"
              y="302"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#7dd3fc"
            >
              {gaugeRightVal}
            </text>
            <text
              x="615"
              y="262"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#cbd5e1"
              style={
                isAr
                  ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                  : undefined
              }
            >
              {gaugeRightLbl}
            </text>
          </g>
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode('forward')}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
                !isMirrorOnly
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr
                ? 'القيادة للأمام (قيادي + مرآة)'
                : 'Drive Forward (Balanced)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('mirror-only')}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
                isMirrorOnly
                  ? 'border-rose-700 bg-rose-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr
                ? 'النظر للمرآة فقط (فخ التأخيري)'
                : 'Mirror Only (Lagging Trap)'}
            </button>
          </div>
          <p className="!m-0 text-xs font-medium text-slate-700 dark:text-slate-300">
            {isMirrorOnly
              ? isAr
                ? 'محاسبة الفريق على الأعطال والتكلفة فقط كالقيادة عبر المرآة الخلفية: تكتشف الكارثة بعد وقوعها.'
                : 'Judging teams solely on downtime and cost is driving by rearview mirror: you only see crashes after impact.'
              : isAr
                ? 'المؤشر القيادي يدير الحاضر عبر الزجاج الأمامي، بينما تؤكد المرآة الخلفية صدق النتيجة.'
                : 'Leading KPIs steer today through the windshield; lagging KPIs verify results in the mirror.'}
          </p>
        </div>
      </div>
    </figure>
  );
}
