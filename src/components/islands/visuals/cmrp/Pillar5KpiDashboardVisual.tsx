import { useId, useState } from 'react';

interface Pillar5KpiDashboardVisualProps {
  lang?: 'ar' | 'en';
}

interface DialSpec {
  id: string;
  cx: number;
  labelAr: string;
  labelEn: string;
  targetAr: string;
  targetEn: string;
  eliteVal: number;
  reactiveVal: number;
  displayElite: string;
  displayReactive: string;
  max: number;
  inverted?: boolean; // Lower is better (Overtime, Reactive %)
  greenStartPct: number;
  greenEndPct: number;
}

const DIALS: DialSpec[] = [
  {
    id: 'pm',
    cx: 105,
    labelAr: 'الالتزام الوقائي',
    labelEn: 'PM Compliance',
    targetAr: '≥ 90% (عالمي 95–99%)',
    targetEn: '≥ 90% (Elite 95–99%)',
    eliteVal: 97,
    reactiveVal: 68,
    displayElite: '97%',
    displayReactive: '68%',
    max: 100,
    greenStartPct: 0.9,
    greenEndPct: 1.0,
  },
  {
    id: 'sched',
    cx: 288,
    labelAr: 'الالتزام بالجدول',
    labelEn: 'Schedule Comp.',
    targetAr: '80% – 90%',
    targetEn: '80% – 90%',
    eliteVal: 86,
    reactiveVal: 48,
    displayElite: '86%',
    displayReactive: '48%',
    max: 100,
    greenStartPct: 0.8,
    greenEndPct: 0.95,
  },
  {
    id: 'ot',
    cx: 472,
    labelAr: 'العمل الإضافي',
    labelEn: 'Overtime %',
    targetAr: '≤ 5% (حد صحي 10%)',
    targetEn: '≤ 5% (Max 10%)',
    eliteVal: 4,
    reactiveVal: 22,
    displayElite: '4%',
    displayReactive: '22%',
    max: 30,
    inverted: true,
    greenStartPct: 0,
    greenEndPct: 0.2,
  },
  {
    id: 'reactive',
    cx: 655,
    labelAr: 'الصيانة التفاعلية',
    labelEn: 'Reactive %',
    targetAr: '≤ 10%',
    targetEn: '≤ 10%',
    eliteVal: 8,
    reactiveVal: 45,
    displayElite: '8%',
    displayReactive: '45%',
    max: 60,
    inverted: true,
    greenStartPct: 0,
    greenEndPct: 0.17,
  },
];

const DIAL_CY = 128;
const DIAL_R = 66;
const ARC_R = 54;

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const s = polar(cx, cy, r, startDeg);
  const e = polar(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

export default function Pillar5KpiDashboardVisual({
  lang = 'ar',
}: Pillar5KpiDashboardVisualProps) {
  const [plant, setPlant] = useState<'firefighting' | 'elite'>('elite');
  const isAr = lang === 'ar';
  const isElite = plant === 'elite';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const bgGradId = `${uid}-bg`;
  const bezelGradId = `${uid}-bezel`;

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex items-center justify-between border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'لوحة العدادات الأربعة للركن الخامس (SMRP)'
            : 'Pillar 5 Studio Instrument Cluster (4 SMRP Dials)'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          {isElite ? 'World-Class Plant' : 'Firefighting Plant'}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 265"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `لوحة عدادات دائرية لمؤشرات الركن الخامس الأربعة في وضع ${isElite ? 'مصنع النخبة' : 'مصنع إطفاء الحرائق'}`
              : `Four-dial studio instrument cluster showing Pillar 5 SMRP KPIs for a ${isElite ? 'world-class plant' : 'firefighting plant'}`
          }
        >
          <defs>
            <linearGradient id={bgGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#ECE6D8" />
            </linearGradient>

            <linearGradient id={bezelGradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#D6D1C4" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>

          <rect width="760" height="265" fill={`url(#${bgGradId})`} />

          {/* Subtle horizontal brass console rail behind dials */}
          <rect
            x="28"
            y="38"
            width="704"
            height="196"
            rx="18"
            fill="#F3EFE6"
            stroke="#D4CEC0"
            strokeWidth="1.5"
          />

          {DIALS.map((d) => {
            const val = isElite ? d.eliteVal : d.reactiveVal;
            const ratio = Math.max(0, Math.min(1, val / d.max));
            // Sweep spans -130deg to +130deg (260deg total)
            const needleDeg = -130 + ratio * 260;
            const greenStartDeg = -130 + d.greenStartPct * 260;
            const greenEndDeg = -130 + d.greenEndPct * 260;
            const valueColor = isElite ? '#047857' : '#BE123C';

            return (
              <g key={d.id}>
                {/* Soft console shadow */}
                <circle
                  cx={d.cx}
                  cy={DIAL_CY + 5}
                  r={DIAL_R}
                  fill="#64748B"
                  opacity="0.12"
                />
                {/* Metallic outer bezel */}
                <circle
                  cx={d.cx}
                  cy={DIAL_CY}
                  r={DIAL_R}
                  fill={`url(#${bezelGradId})`}
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                {/* Crisp white instrument face */}
                <circle
                  cx={d.cx}
                  cy={DIAL_CY}
                  r={DIAL_R - 6}
                  fill="#FFFDF8"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />

                {/* Full track background arc */}
                <path
                  d={arcPath(d.cx, DIAL_CY, ARC_R, -130, 130)}
                  fill="none"
                  stroke={d.inverted ? '#FECDD3' : '#FECDD3'}
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Target green zone arc */}
                <path
                  d={arcPath(d.cx, DIAL_CY, ARC_R, greenStartDeg, greenEndDeg)}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Sweeping indicator needle */}
                <g
                  transform={`translate(${d.cx}, ${DIAL_CY}) rotate(${needleDeg})`}
                  className="transition-transform duration-500 motion-reduce:transition-none"
                >
                  <line
                    x1="0"
                    y1="8"
                    x2="0"
                    y2={-ARC_R + 4}
                    stroke="#1E293B"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </g>
                <circle
                  cx={d.cx}
                  cy={DIAL_CY}
                  r="6"
                  fill="#334155"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />

                {/* Digital crisp value readout at bottom of dial */}
                <text
                  x={d.cx}
                  y={DIAL_CY + 34}
                  textAnchor="middle"
                  fill={valueColor}
                  fontSize="19"
                  fontWeight="900"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {isElite ? d.displayElite : d.displayReactive}
                </text>

                {/* Label & Target below dial */}
                <text
                  x={d.cx}
                  y={DIAL_CY + 82}
                  textAnchor="middle"
                  fill="#1E293B"
                  fontSize="11.5"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? d.labelAr : d.labelEn}
                </text>
                <text
                  x={d.cx}
                  y={DIAL_CY + 97}
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="9.5"
                  fontWeight="700"
                  style={arabicTextStyle}
                >
                  {isAr ? d.targetAr : d.targetEn}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlant('firefighting')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                !isElite
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-rose-50 hover:text-rose-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'مصنع إطفاء الحرائق' : 'Firefighting Plant'}
            </button>
            <button
              type="button"
              onClick={() => setPlant('elite')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                isElite
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'مصنع عالمي (World-Class)' : 'World-Class Plant'}
            </button>
          </div>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr
            ? 'لا يُحكم على المصنع بمؤشر واحد منفرد — بل بتناغم العدادات الأربعة معاً في المنطقة الخضراء.'
            : 'Never judge a plant on a single metric — true discipline puts all four needles in the green simultaneously.'}
        </figcaption>
      </div>
    </figure>
  );
}
