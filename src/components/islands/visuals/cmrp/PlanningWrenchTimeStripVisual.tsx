import { useId, useState } from 'react';

interface PlanningWrenchTimeStripVisualProps {
  lang?: 'ar' | 'en';
}

interface StreamSlice {
  id: string;
  shortEn: string;
  shortAr: string;
  labelAr: string;
  labelEn: string;
  unplannedMin: number;
  plannedMin: number;
  color: string;
  noteAr: string;
  noteEn: string;
}

const STREAMS: StreamSlice[] = [
  {
    id: 'wrench',
    shortEn: 'WRENCH TIME',
    shortAr: 'أداة فعلياً',
    labelAr: 'العمل المباشر بالأداة',
    labelEn: 'Hands-on-Tools',
    unplannedMin: 134,
    plannedMin: 264,
    color: '#059669',
    noteAr:
      'الوقت المنتج الوحيد الذي يلامس فيه الفني المعدة بأدواته: يقفز من 134 إلى 264 دقيقة (نحو الضعف!).',
    noteEn:
      'The sole productive portion of the shift jumps from 134 to 264 minutes — nearly doubling real output.',
  },
  {
    id: 'parts',
    shortEn: 'PARTS HUNT',
    shortAr: 'بحث قطع',
    labelAr: 'البحث عن القطع',
    labelEn: 'Parts Hunt',
    unplannedMin: 106,
    plannedMin: 24,
    color: '#d97706',
    noteAr:
      'تجميع القطع مسبقاً (Kitting) يحرر 82 دقيقة يومياً من الانتظار والمشي ذهاباً وإياباً للمستودع.',
    noteEn:
      'Advance parts kitting liberates 82 minutes every single day from storeroom trips and queues.',
  },
  {
    id: 'tools',
    shortEn: 'TOOL FETCH',
    shortAr: 'جلب أدوات',
    labelAr: 'جلب الأدوات',
    labelEn: 'Tool Fetch',
    unplannedMin: 62,
    plannedMin: 24,
    color: '#ea580c',
    noteAr:
      'حجز أجهزة المحاذاة ومفاتيح العزم المعايرة يمنع توقف العمل في منتصف الفك.',
    noteEn:
      'Pre-booking laser aligners and calibrated torque wrenches stops mid-job walkbacks.',
  },
  {
    id: 'permits',
    shortEn: 'LOTO / PERMITS',
    shortAr: 'تصاريح وعزل',
    labelAr: 'التصاريح والعزل',
    labelEn: 'LOTO / Permits',
    unplannedMin: 68,
    plannedMin: 58,
    color: '#e11d48',
    noteAr:
      'إجراءات السلامة لا تُختصر أبداً، لكن تجهيز قائمة العزل المسبقة يسرّع توقيع التصريح بأمان.',
    noteEn:
      'Safety is never skipped; pre-mapped isolation lists simply accelerate clean permit sign-off.',
  },
  {
    id: 'travel',
    shortEn: 'TRANSIT',
    shortAr: 'تنقل',
    labelAr: 'التنقل',
    labelEn: 'Transit',
    unplannedMin: 58,
    plannedMin: 62,
    color: '#0284c7',
    noteAr:
      'يبقى التنقل طبيعياً ومحدوداً برحلة واحدة منظمة نحو الموقع بدلاً من التكرار العشوائي.',
    noteEn:
      'Transit stays naturally bounded to a single planned dispatch instead of repeated back-and-forth trips.',
  },
  {
    id: 'scope',
    shortEn: 'SCOPE / BRIEF',
    shortAr: 'نطاق العمل',
    labelAr: 'استيضاح النطاق',
    labelEn: 'Scope & Brief',
    unplannedMin: 52,
    plannedMin: 48,
    color: '#64748b',
    noteAr:
      'يشمل مراجعة الإجراء المكتوب قبل البدء وتدوين ملاحظات الإغلاق في نهاية الوردية.',
    noteEn:
      'Covers reviewing the written scope before work and logging closeout notes afterward.',
  },
];

const CREW_OPTIONS = [10, 20, 30] as const;

export default function PlanningWrenchTimeStripVisual({
  lang = 'ar',
}: PlanningWrenchTimeStripVisualProps) {
  const [activeId, setActiveId] = useState<string>('wrench');
  const [crew, setCrew] = useState<number>(20);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;

  const totalH = 228;
  const topY = 58;
  const leftX = 246;
  const rightX = 550;
  const colW = 100;
  const gap = 4;
  const usableH = totalH - gap * (STREAMS.length - 1);
  const svgTextStyle = isAr
    ? { direction: 'rtl' as const, unicodeBidi: 'plaintext' as const }
    : undefined;

  let cyL = topY;
  const leftSegs = STREAMS.map((s) => {
    const h = (s.unplannedMin / 480) * usableH;
    const y = cyL;
    cyL += h + gap;
    return { ...s, y, h };
  });

  let cyR = topY;
  const rightSegs = STREAMS.map((s) => {
    const h = (s.plannedMin / 480) * usableH;
    const y = cyR;
    cyR += h + gap;
    return { ...s, y, h };
  });

  const active = STREAMS.find((s) => s.id === activeId) ?? STREAMS[0];
  const gainedFte = ((crew * (264 - 134)) / 134).toFixed(1);

  // Clockface arc helper (08:00 -> 16:00 mapped to full 360° shift dial)
  const cx = 116;
  const cy = 166;
  const r = 64;
  const wtAngle = ((active.id === 'wrench' ? 264 : 134) / 480) * 360;
  const rad = ((wtAngle - 90) * Math.PI) / 180;
  const arcX = cx + r * Math.cos(rad);
  const arcY = cy + r * Math.sin(rad);
  const largeArc = wtAngle > 180 ? 1 : 0;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'اللوحة 2: ساعة الوردية وتدفّق استعادة الدقائق (Sankey Stream 08:00 → 16:00)'
            : 'Plate 2: Shift Dial & Time-Recovery Sankey Stream (08:00 → 16:00)'}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-600 dark:text-slate-300">
            {isAr ? 'الطاقم:' : 'Crew:'}
          </span>
          {CREW_OPTIONS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCrew(n)}
              className={`cursor-pointer rounded px-2 py-0.5 font-mono text-[11px] font-bold transition-colors motion-reduce:transition-none ${
                crew === n
                  ? 'bg-emerald-700 text-white'
                  : 'border border-slate-400/70 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-300'
              }`}
              dir="ltr"
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-2 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 326"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مخطط ساعة وتدفق سانكي يوضح كيف تتحول دقائق البحث والانتظار إلى زمن أداة فعلي'
              : 'Shift clock dial and Sankey stream showing wasted minutes converting into Wrench Time'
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
                opacity="0.55"
              />
            </pattern>
          </defs>
          <rect width="760" height="326" rx="10" fill={`url(#${gridId})`} />

          {/* Left: Analog 8-Hour Shift Clockface (NYT infographic style) */}
          <g>
            <text
              x={cx}
              y="34"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="800"
              fill="#475569"
              letterSpacing={isAr ? undefined : '1'}
              fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
              style={svgTextStyle}
            >
              {isAr ? 'ساعة الوردية (480 د)' : '480-MIN SHIFT DIAL'}
            </text>
            <circle
              cx={cx}
              cy={cy}
              r={r + 10}
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="#f1f5f9"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            {/* Shaded Wrench Time wedge */}
            <path
              d={`M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${largeArc} 1 ${arcX} ${arcY} Z`}
              fill={active.id === 'wrench' ? '#059669' : '#e11d48'}
              opacity="0.88"
              className="transition-all duration-300 motion-reduce:transition-none"
            />
            <circle
              cx={cx}
              cy={cy}
              r="33"
              fill="#ffffff"
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />
            <text
              x={cx}
              y={cy - 2}
              textAnchor="middle"
              fontSize="15"
              fontWeight="900"
              fill={active.id === 'wrench' ? '#047857' : '#be123c'}
              fontFamily="ui-monospace, monospace"
            >
              {active.id === 'wrench' ? '55%' : '28%'}
            </text>
            <text
              x={cx}
              y={cy + 13}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#475569"
              fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
              style={svgTextStyle}
            >
              {isAr
                ? active.id === 'wrench'
                  ? 'مخطط'
                  : 'عشوائي'
                : active.id === 'wrench'
                  ? 'PLANNED'
                  : 'AD-HOC'}
            </text>
            {/* Hour tick labels */}
            <text
              x={cx}
              y={cy - r - 15}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#334155"
              fontFamily="ui-monospace, monospace"
            >
              08:00
            </text>
            <text
              x={cx}
              y={cy + r + 23}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#334155"
              fontFamily="ui-monospace, monospace"
            >
              12:00
            </text>
            <text
              x={cx + r + 15}
              y={cy + 3}
              textAnchor="start"
              fontSize="9.5"
              fontWeight="700"
              fill="#334155"
              fontFamily="ui-monospace, monospace"
            >
              10:00
            </text>
            <text
              x={cx - r - 15}
              y={cy + 3}
              textAnchor="end"
              fontSize="9.5"
              fontWeight="700"
              fill="#334155"
              fontFamily="ui-monospace, monospace"
            >
              14:00
            </text>

            {/* Single crisp leverage readout below dial */}
            <line
              x1="40"
              y1="268"
              x2="192"
              y2="268"
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <text
              x={cx}
              y="287"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#0f766e"
              fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
              style={svgTextStyle}
            >
              {isAr
                ? `+${gainedFte} فني افتراضي`
                : `+${gainedFte} VIRTUAL TECHS`}
            </text>
            <text
              x={cx}
              y="303"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#475569"
              fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
              style={svgTextStyle}
            >
              {isAr
                ? `لطاقم ${crew} فني (1.96x)`
                : `FOR ${crew}-TECH CREW (1.96x)`}
            </text>
          </g>

          {/* Column headers */}
          <text
            x={leftX + colW / 2}
            y="34"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="#be123c"
            fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
            style={svgTextStyle}
          >
            {isAr ? 'عشوائي (28%)' : 'UNPLANNED (28%)'}
          </text>
          <text
            x={rightX + colW / 2}
            y="34"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="#047857"
            fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
            style={svgTextStyle}
          >
            {isAr ? 'مخطط RTS (55%)' : 'PLANNED RTS (55%)'}
          </text>

          {/* Sankey connecting ribbons */}
          {STREAMS.map((s, idx) => {
            const L = leftSegs[idx];
            const R = rightSegs[idx];
            const isAct = s.id === activeId;
            const x1 = leftX + colW;
            const x2 = rightX;
            const midX = (x1 + x2) / 2;
            const d = [
              `M ${x1} ${L.y}`,
              `C ${midX} ${L.y}, ${midX} ${R.y}, ${x2} ${R.y}`,
              `L ${x2} ${R.y + R.h}`,
              `C ${midX} ${R.y + R.h}, ${midX} ${L.y + L.h}, ${x1} ${L.y + L.h}`,
              'Z',
            ].join(' ');
            return (
              <path
                key={`rib-${s.id}`}
                d={d}
                fill={s.color}
                opacity={isAct ? 0.42 : 0.14}
                onClick={() => setActiveId(s.id)}
                className="cursor-pointer transition-opacity duration-200 motion-reduce:transition-none"
              />
            );
          })}

          {/* Left stacked bars */}
          {leftSegs.map((L) => {
            const isAct = L.id === activeId;
            return (
              <g
                key={`l-${L.id}`}
                onClick={() => setActiveId(L.id)}
                className="cursor-pointer"
              >
                <rect
                  x={leftX}
                  y={L.y}
                  width={colW}
                  height={L.h}
                  rx="3"
                  fill={L.color}
                  opacity={isAct ? 1 : 0.78}
                  stroke={isAct ? '#0f172a' : 'none'}
                  strokeWidth="2"
                />
                {L.h >= 18 && (
                  <text
                    x={leftX + colW / 2}
                    y={L.y + L.h / 2 + 3.5}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="800"
                    fill="#ffffff"
                    fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
                    style={svgTextStyle}
                  >
                    {isAr ? `${L.unplannedMin} د` : `${L.unplannedMin} min`}
                  </text>
                )}
              </g>
            );
          })}

          {/* Right stacked bars */}
          {rightSegs.map((R) => {
            const isAct = R.id === activeId;
            return (
              <g
                key={`r-${R.id}`}
                onClick={() => setActiveId(R.id)}
                className="cursor-pointer"
              >
                <rect
                  x={rightX}
                  y={R.y}
                  width={colW}
                  height={R.h}
                  rx="3"
                  fill={R.color}
                  opacity={isAct ? 1 : 0.78}
                  stroke={isAct ? '#0f172a' : 'none'}
                  strokeWidth="2"
                />
                {R.h >= 18 && (
                  <text
                    x={rightX + colW / 2}
                    y={R.y + R.h / 2 + 3.5}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="800"
                    fill="#ffffff"
                    fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
                    style={svgTextStyle}
                  >
                    {isAr ? `${R.plannedMin} د` : `${R.plannedMin} min`}
                  </text>
                )}
                {/* Right-side clean hairline labels */}
                <text
                  x={rightX + colW + 55}
                  y={R.y + R.h / 2 + 3}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight={isAct ? '900' : '700'}
                  fill={isAct ? '#0f172a' : '#475569'}
                  fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
                  style={svgTextStyle}
                >
                  {isAr ? R.shortAr : R.shortEn}
                </text>
              </g>
            );
          })}

          {/* Bottom thin editorial delta line */}
          <line
            x1="246"
            y1="304"
            x2="650"
            y2="304"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <text
            x="448"
            y="319"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="800"
            fill="#334155"
            fontFamily={isAr ? 'inherit' : 'ui-monospace, monospace'}
            style={svgTextStyle}
          >
            {isAr
              ? `${active.shortAr}: من ${active.unplannedMin} إلى ${active.plannedMin} د (${active.plannedMin - active.unplannedMin >= 0 ? '+' : ''}${active.plannedMin - active.unplannedMin} د / فني / يوم)`
              : `${active.shortEn}: ${active.unplannedMin}m → ${active.plannedMin}m (${active.plannedMin - active.unplannedMin >= 0 ? '+' : ''}${active.plannedMin - active.unplannedMin}m / TECH / DAY)`}
          </text>
        </svg>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-300 bg-[#EFECE4] px-5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
        <span>
          <strong className="text-slate-900 dark:text-slate-100">
            {isAr ? active.labelAr : active.labelEn}:
          </strong>{' '}
          {isAr ? active.noteAr : active.noteEn}
        </span>
      </figcaption>
    </figure>
  );
}
