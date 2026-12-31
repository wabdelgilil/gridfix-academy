import { useId, useState } from 'react';

interface TocHighwayBridgeVisualProps {
  lang?: 'ar' | 'en';
}

const CARS_PER_LANE_HR = 1200;

export default function TocHighwayBridgeVisual({
  lang = 'ar',
}: TocHighwayBridgeVisualProps) {
  const [highwayLanes, setHighwayLanes] = useState(6);
  const [bridgeLanes, setBridgeLanes] = useState(1);
  const isAr = lang === 'ar';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const asphaltId = `${uid}-asphalt`;
  const waterId = `${uid}-water`;
  const deckId = `${uid}-deck`;

  const highwayCapacity = highwayLanes * CARS_PER_LANE_HR;
  const bridgeCapacity = bridgeLanes * CARS_PER_LANE_HR;
  const effectiveFlow = Math.min(highwayCapacity, bridgeCapacity);
  const jamRate = Math.max(0, highwayCapacity - bridgeCapacity);

  const highwayTop = 148 - highwayLanes * 11;
  const highwayHeight = highwayLanes * 22;
  const bridgeTop = 148 - bridgeLanes * 11;
  const bridgeHeight = bridgeLanes * 22;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الشكل 3.1.A — تشبيه الطريق السريع والكوبري الضيق: لماذا لا يزيد توسيع المسار السريع سرعة العبور؟'
          : 'Figure 3.1.A — Highway & Narrow Bridge Analogy: Why Widening Approach Lanes Never Increases Throughput'}
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {/* Controls */}
        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          <label className="rounded-lg border border-slate-300 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
              <span>
                {isAr
                  ? 'حارات الطريق السريع (غير خانق)'
                  : 'Highway Lanes (Non-Constraint)'}
              </span>
              <span className="font-mono text-sky-700 dark:text-sky-400">
                {highwayLanes}
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={8}
              step={1}
              value={highwayLanes}
              onChange={(e) => setHighwayLanes(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-sky-600"
              aria-label={isAr ? 'عدد حارات الطريق السريع' : 'Highway lanes'}
            />
          </label>

          <label className="rounded-lg border border-slate-300 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
              <span>
                {isAr
                  ? 'حارات الكوبري (نقطة الاختناق)'
                  : 'Bridge Lanes (Constraint)'}
              </span>
              <span className="font-mono text-amber-700 dark:text-amber-400">
                {bridgeLanes}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              step={1}
              value={bridgeLanes}
              onChange={(e) => setBridgeLanes(Number(e.target.value))}
              className="mt-2 w-full cursor-pointer accent-amber-600"
              aria-label={isAr ? 'عدد حارات الكوبري' : 'Bridge lanes'}
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 800 296"
            className="mx-auto block h-auto w-full min-w-[640px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مخطط يوضح انضغاط حركة المرور من الطريق السريع إلى حارات الكوبري الضيقة'
                : 'Diagram showing traffic funneling from a wide highway into narrow bridge lanes'
            }
          >
            <defs>
              <pattern
                id={gridId}
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#94a3b8"
                  strokeOpacity="0.16"
                  strokeWidth="0.7"
                />
              </pattern>
              <linearGradient id={asphaltId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id={waterId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0369a1" />
              </linearGradient>
              <linearGradient id={deckId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>

            <rect
              x="0"
              y="0"
              width="800"
              height="296"
              fill={`url(#${gridId})`}
            />

            {/* River channel beneath the bridge */}
            <rect
              x="420"
              y="18"
              width="220"
              height="260"
              rx="8"
              fill={`url(#${waterId})`}
              opacity="0.28"
            />
            <text
              x="530"
              y="40"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#0369a1"
              style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
            >
              {isAr ? 'مجرى النهر' : 'River'}
            </text>

            {/* Approach highway trapezoid funneling to bridge */}
            <polygon
              points={`28,${highwayTop} 310,${highwayTop} 420,${bridgeTop} 420,${bridgeTop + bridgeHeight} 310,${highwayTop + highwayHeight} 28,${highwayTop + highwayHeight}`}
              fill={`url(#${asphaltId})`}
              stroke="#0f172a"
              strokeWidth="2"
            />

            {/* Downstream exit road widening after bridge */}
            <polygon
              points={`640,${bridgeTop} 772,${Math.max(60, bridgeTop - 22)} 772,${Math.min(236, bridgeTop + bridgeHeight + 22)} 640,${bridgeTop + bridgeHeight}`}
              fill={`url(#${asphaltId})`}
              stroke="#0f172a"
              strokeWidth="2"
            />

            {/* Lane markings on highway */}
            {Array.from({ length: highwayLanes - 1 }).map((_, idx) => {
              const ly = highwayTop + (idx + 1) * 22;
              return (
                <line
                  key={idx}
                  x1="36"
                  y1={ly}
                  x2="306"
                  y2={ly}
                  stroke="#e2e8f0"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                  strokeDasharray="10 8"
                />
              );
            })}

            {/* Moving cars on highway */}
            {Array.from({ length: highwayLanes }).map((_, laneIdx) => {
              const cy = highwayTop + laneIdx * 22 + 7;
              return (
                <g key={laneIdx}>
                  <rect
                    x={74 + (laneIdx % 3) * 44}
                    y={cy}
                    width="22"
                    height="9"
                    rx="2.5"
                    fill="#38bdf8"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                  {jamRate > 0 && (
                    <rect
                      x={280 + (laneIdx % 2) * 26}
                      y={cy}
                      width="20"
                      height="9"
                      rx="2.5"
                      fill="#f43f5e"
                      stroke="#0f172a"
                      strokeWidth="0.9"
                    />
                  )}
                </g>
              );
            })}

            {/* Jam highlight zone before bridge */}
            {jamRate > 0 && (
              <g>
                <rect
                  x="294"
                  y={Math.max(20, highwayTop - 28)}
                  width="120"
                  height="22"
                  rx="4"
                  fill="#ffe4e6"
                  stroke="#be123c"
                  strokeWidth="1.4"
                />
                <text
                  x="354"
                  y={Math.max(35, highwayTop - 13)}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#9f1239"
                  style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
                >
                  {isAr ? 'منطقة الاختناق والزحام' : 'Queue / Jam Zone'}
                </text>
              </g>
            )}

            {/* Narrow bridge deck */}
            <rect
              x="420"
              y={bridgeTop - 4}
              width="220"
              height={bridgeHeight + 8}
              rx="3"
              fill={`url(#${deckId})`}
              stroke="#0f172a"
              strokeWidth="2.2"
            />
            <rect
              x="420"
              y={bridgeTop}
              width="220"
              height={bridgeHeight}
              fill={`url(#${asphaltId})`}
            />
            {Array.from({ length: bridgeLanes - 1 }).map((_, idx) => {
              const ly = bridgeTop + (idx + 1) * 22;
              return (
                <line
                  key={idx}
                  x1="424"
                  y1={ly}
                  x2="636"
                  y2={ly}
                  stroke="#fde68a"
                  strokeWidth="1.2"
                  strokeDasharray="10 8"
                />
              );
            })}
            {/* Cars passing on the bridge */}
            {Array.from({ length: bridgeLanes }).map((_, laneIdx) => {
              const cy = bridgeTop + laneIdx * 22 + 7;
              return (
                <g key={laneIdx}>
                  <rect
                    x="456"
                    y={cy}
                    width="22"
                    height="9"
                    rx="2.5"
                    fill="#fbbf24"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                  <rect
                    x="536"
                    y={cy}
                    width="22"
                    height="9"
                    rx="2.5"
                    fill="#fbbf24"
                    stroke="#0f172a"
                    strokeWidth="0.9"
                  />
                </g>
              );
            })}

            {/* Exit cars spaced sparsely */}
            <rect
              x="690"
              y="142"
              width="22"
              height="9"
              rx="2.5"
              fill="#34d399"
              stroke="#0f172a"
              strokeWidth="0.9"
            />

            {/* Top labels */}
            <rect
              x="82"
              y="22"
              width="174"
              height="24"
              rx="4"
              fill="#e0f2fe"
              stroke="#0284c7"
              strokeWidth="1.4"
            />
            <text
              x="169"
              y="38"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#0c4a6e"
              style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
            >
              {isAr
                ? `الطريق السريع: ${highwayLanes} حارات`
                : `Highway: ${highwayLanes} Lanes`}
            </text>

            <rect
              x="442"
              y="246"
              width="176"
              height="26"
              rx="4"
              fill="#fef3c7"
              stroke="#b45309"
              strokeWidth="1.6"
            />
            <text
              x="530"
              y="263"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="800"
              fill="#78350f"
              style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
            >
              {isAr
                ? `الكوبري: ${bridgeLanes} حارة (القيد)`
                : `Bridge: ${bridgeLanes} Lane(s)`}
            </text>

            <text
              x="706"
              y="263"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#334155"
              style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
            >
              {isAr ? 'مخرج واسع فارغ' : 'Wide Empty Exit'}
            </text>
          </svg>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-400">
              {isAr ? 'طاقة الطريق السريع' : 'Highway Arrival Capacity'}
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold text-sky-400">
              {highwayCapacity.toLocaleString('en-US')}{' '}
              <span className="text-xs font-normal text-slate-300">veh/hr</span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-400">
              {isAr ? 'معدل العبور الفعلي' : 'Actual System Throughput'}
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold text-amber-400">
              {effectiveFlow.toLocaleString('en-US')}{' '}
              <span className="text-xs font-normal text-slate-300">veh/hr</span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0f172a] p-3.5 text-slate-100">
            <div className="text-[11px] font-semibold text-slate-400">
              {isAr ? 'تكدّس السيارات كل ساعة' : 'Queue Growth / Hr (WIP)'}
            </div>
            <div
              className={`mt-1 font-mono text-xl font-extrabold ${
                jamRate > 0 ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {jamRate > 0 ? `+${jamRate.toLocaleString('en-US')}` : '0'}{' '}
              <span className="text-xs font-normal text-slate-300">veh/hr</span>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'القاعدة: افتراض 1,200 مركبة/ساعة لكل حارة للتوضيح. أي توسعة قبل الكوبري الضيق تزيد الزحام ولا تزيد عدد العابرين.'
          : 'Note: Illustrative 1,200 vehicles/hr per lane. Widening upstream lanes only expands the queue without raising bridge throughput.'}
      </figcaption>
    </figure>
  );
}
