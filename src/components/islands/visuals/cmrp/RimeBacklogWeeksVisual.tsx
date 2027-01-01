import { useId, useState } from 'react';

interface RimeBacklogWeeksVisualProps {
  lang?: 'ar' | 'en';
}

export default function RimeBacklogWeeksVisual({
  lang = 'ar',
}: RimeBacklogWeeksVisualProps) {
  const [readyHours, setReadyHours] = useState(1120);
  const [crewSize, setCrewSize] = useState(10);
  const [netHrsPerTech, setNetHrsPerTech] = useState(32);

  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;

  const weeklyCapacity = crewSize * netHrsPerTech;
  const weeks = weeklyCapacity > 0 ? readyHours / weeklyCapacity : 0;
  const clampedBoards = Math.min(8, Math.max(0, Math.ceil(weeks)));

  const status =
    weeks < 2
      ? {
          zone: 'STARVED',
          color: '#d97706',
          bg: '#fffbeb',
          textDark: '#92400e',
          badgeAr: 'منخفض (أقل من أسبوعين)',
          badgeEn: 'Low (Below 2 Weeks)',
          noteAr:
            'فائض عمالة أو ضعف في تسجيل الأعمال داخل نظام CMMS — لا يوجد عمل مُجهّز كافٍ لحماية الطاقم.',
          noteEn:
            'Overstaffed crew or unlogged work outside CMMS — insufficient ready-to-schedule buffer.',
        }
      : weeks <= 4
        ? {
            zone: 'WORLD-CLASS',
            color: '#0f766e',
            bg: '#ecfdf5',
            textDark: '#115e59',
            badgeAr: 'النطاق العالمي المثالي (2–4 أسابيع)',
            badgeEn: 'World-Class Target (2–4 Weeks)',
            noteAr:
              'توازن قياسي بين استقرار الجدول الأسبوعي وسرعة الاستجابة؛ كل فني أمامه عمل جاهز بالقطع والتصاريح.',
            noteEn:
              'Optimal SMRP target: stable weekly scheduling with rapid response and fully kitted work.',
          }
        : weeks <= 6
          ? {
              zone: 'ACCEPTABLE',
              color: '#0284c7',
              bg: '#f0f9ff',
              textDark: '#075985',
              badgeAr: 'مقبول مع مراقبة (4–6 أسابيع)',
              badgeEn: 'Acceptable / Watch (4–6 Weeks)',
              noteAr:
                'لا يزال ضمن الهامش الصحي الأعلى، لكن استمرار الارتفاع يستدعي مراجعة إنتاجية التخطيط أو الدعم بمقاولين.',
              noteEn:
                'Within the upper healthy margin, but upward drift warrants reviewing planner capacity or contract support.',
            }
          : {
              zone: 'OVERLOADED',
              color: '#be123c',
              bg: '#fff1f2',
              textDark: '#9f1239',
              badgeAr: 'تراكم خطر (أكثر من 6 أسابيع)',
              badgeEn: 'Overloaded (Above 6 Weeks)',
              noteAr:
                'تراكم يختنق عنده الفريق؛ تتحول الأعمال المتأخرة إلى طوارئ متكررة وتزداد ضغوط الصوت الأعلى.',
              noteEn:
                'Drowning backlog: deferred jobs degrade into chronic emergencies and fuel loudest-voice overrides.',
            };

  const maxSlots = 8;
  const boardW = 72;
  const startX = 76;
  const shelfY = 192;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الهدف: قياس التراكم بالأسابيع (Crew-Weeks) على رفّ الجداول الأسبوعية'
            : 'Objective: Measure ready backlog in crew-weeks on the planning shelf'}
        </span>
        <span
          dir="ltr"
          className="rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] text-emerald-300"
        >
          Weeks = Ready hrs ÷ (Crew × Net hrs)
        </span>
      </div>

      <div className="bg-[#F7F5F0] p-3 sm:p-4 dark:bg-slate-950/60">
        {/* SVG Shelf Gauge */}
        <svg
          viewBox="0 0 760 250"
          className="h-auto w-full rounded-lg border border-slate-300/90 bg-[#FBF9F5] dark:border-slate-700"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مقياس التراكم بالأسابيع يعرض لوحات الأسابيع المكدّسة على رف التخطيط'
              : 'Crew-weeks backlog shelf gauge showing stacked weekly schedule boards'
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
                stroke="#e2ddd2"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>

          <rect width="760" height="250" fill={`url(#${gridId})`} />

          {/* Target zone shading behind boards */}
          <rect
            x={startX + 2 * boardW + 4}
            y="38"
            width={2 * boardW - 8}
            height="156"
            rx="6"
            fill="#d1fae5"
            fillOpacity="0.45"
            stroke="#0f766e"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <text
            x={startX + 3 * boardW}
            y="30"
            textAnchor="middle"
            fill="#0f766e"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            WORLD-CLASS 2–4 WKS
          </text>

          {/* Upper acceptable zone bracket */}
          <rect
            x={startX + 4 * boardW + 4}
            y="38"
            width={2 * boardW - 8}
            height="156"
            rx="6"
            fill="#e0f2fe"
            fillOpacity="0.45"
            stroke="#0284c7"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <text
            x={startX + 5 * boardW}
            y="30"
            textAnchor="middle"
            fill="#0369a1"
            fontSize="9"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            WATCH 4–6 WKS
          </text>

          {/* Overload zone */}
          <text
            x={startX + 7 * boardW}
            y="30"
            textAnchor="middle"
            fill="#be123c"
            fontSize="9"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            OVERLOAD &gt;6
          </text>

          {/* 8 Weekly Board Slots */}
          {Array.from({ length: maxSlots }, (_, idx) => {
            const wkNum = idx + 1;
            const x = startX + idx * boardW + 6;
            const isFull = weeks >= wkNum;
            const isPartial = !isFull && weeks > wkNum - 1;
            const frac = isFull ? 1 : isPartial ? weeks - (wkNum - 1) : 0;
            const maxH = 122;
            const fillH = Math.round(frac * maxH);
            const boardColor =
              wkNum <= 2
                ? weeks < 2
                  ? '#d97706'
                  : '#0f766e'
                : wkNum <= 4
                  ? '#0f766e'
                  : wkNum <= 6
                    ? '#0284c7'
                    : '#be123c';

            return (
              <g key={wkNum}>
                {/* Ghost empty frame */}
                <rect
                  x={x}
                  y={shelfY - maxH}
                  width="60"
                  height={maxH}
                  rx="5"
                  fill="#ffffff"
                  stroke="#cbd5e1"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                />
                {/* Active filled board portion */}
                {fillH > 0 && (
                  <g>
                    <rect
                      x={x}
                      y={shelfY - fillH}
                      width="60"
                      height={fillH}
                      rx="5"
                      fill={boardColor}
                      fillOpacity={wkNum <= clampedBoards ? 0.92 : 0.4}
                    />
                    {fillH >= 28 && (
                      <>
                        <line
                          x1={x + 10}
                          y1={shelfY - fillH + 14}
                          x2={x + 50}
                          y2={shelfY - fillH + 14}
                          stroke="#ffffff"
                          strokeOpacity="0.6"
                          strokeWidth="2"
                        />
                        <text
                          x={x + 30}
                          y={shelfY - Math.max(10, fillH / 2 - 4)}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="10.5"
                          fontWeight="800"
                          fontFamily="ui-monospace, SFMono-Regular, monospace"
                        >
                          W+{wkNum}
                        </text>
                      </>
                    )}
                  </g>
                )}
                {/* X-axis tick label */}
                <text
                  x={x + 30}
                  y={shelfY + 20}
                  textAnchor="middle"
                  fill="#334155"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {wkNum} wk
                </text>
              </g>
            );
          })}

          {/* Steel Shelf Base */}
          <rect
            x="56"
            y={shelfY}
            width="648"
            height="10"
            rx="3"
            fill="#1e293b"
          />

          {/* Compact Legend Footer */}
          <text
            x="56"
            y="236"
            fill="#475569"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {`READY: ${readyHours.toLocaleString()} h  ÷  CAPACITY: ${weeklyCapacity.toLocaleString()} h/wk  =  ${weeks.toFixed(1)} CREW-WEEKS`}
          </text>
          <text
            x="704"
            y="236"
            textAnchor="end"
            fill={status.color}
            fontSize="10"
            fontWeight="900"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {status.zone}
          </text>
        </svg>

        {/* Live Sliders + KPI Telemetry */}
        <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_270px]">
          <div className="grid gap-3 rounded-xl border border-slate-300 bg-white p-3.5 sm:grid-cols-3 dark:border-slate-700 dark:bg-slate-900">
            <label className="block text-xs">
              <div className="mb-1 flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                <span>{isAr ? 'الساعات الجاهزة' : 'Ready Backlog'}</span>
                <span
                  dir="ltr"
                  className="font-mono text-sky-700 dark:text-sky-300"
                >
                  {readyHours.toLocaleString()} h
                </span>
              </div>
              <input
                type="range"
                min={160}
                max={3200}
                step={40}
                value={readyHours}
                onChange={(e) => setReadyHours(Number(e.target.value))}
                className="w-full accent-sky-700"
              />
            </label>

            <label className="block text-xs">
              <div className="mb-1 flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                <span>{isAr ? 'عدد الفنيين' : 'Crew Size'}</span>
                <span
                  dir="ltr"
                  className="font-mono text-sky-700 dark:text-sky-300"
                >
                  {crewSize} techs
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={24}
                step={1}
                value={crewSize}
                onChange={(e) => setCrewSize(Number(e.target.value))}
                className="w-full accent-sky-700"
              />
            </label>

            <label className="block text-xs">
              <div className="mb-1 flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                <span>
                  {isAr ? 'الصافي / فني / أسبوع' : 'Net hrs / tech / wk'}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-sky-700 dark:text-sky-300"
                >
                  {netHrsPerTech} h
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={40}
                step={1}
                value={netHrsPerTech}
                onChange={(e) => setNetHrsPerTech(Number(e.target.value))}
                className="w-full accent-sky-700"
              />
            </label>
          </div>

          <div className="rounded-xl bg-[#0f172a] px-4 py-3 text-slate-100">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-300">
                {isAr ? 'حجم التراكم الحالي' : 'Current Ready Backlog'}
              </span>
              <span
                dir="ltr"
                className="rounded px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                style={{ backgroundColor: status.color }}
              >
                {status.zone}
              </span>
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-2xl font-black text-white"
            >
              {weeks.toFixed(1)}{' '}
              <span className="text-xs font-semibold text-slate-300">
                crew-weeks
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
              {isAr ? status.badgeAr : status.badgeEn}
            </p>
          </div>
        </div>

        <p
          className="mt-2.5 rounded-lg border px-3.5 py-2 text-xs leading-relaxed"
          style={{
            backgroundColor: status.bg,
            borderColor: status.color,
            color: status.textDark,
          }}
        >
          {isAr ? status.noteAr : status.noteEn}
        </p>
      </div>
    </figure>
  );
}
