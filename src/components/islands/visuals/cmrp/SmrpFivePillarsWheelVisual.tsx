import { useState } from 'react';

interface SmrpFivePillarsWheelVisualProps {
  lang?: 'ar' | 'en';
}

interface PillarData {
  code: string;
  nameAr: string;
  nameEn: string;
  stationAr: string;
  stationEn: string;
  questions: number;
  pct: number;
  color: string;
  focusAr: string;
  focusEn: string;
}

const PILLARS: PillarData[] = [
  {
    code: 'P3',
    nameAr: 'موثوقية المعدات',
    nameEn: 'Equipment Reliability',
    stationAr: 'المحطة 1 و 2',
    stationEn: 'Stations 1 & 2',
    questions: 33,
    pct: 30,
    color: '#0284c7',
    focusAr:
      'أنماط الأعطال، منحنى P-F، المراقبة بالحالة، تحليل FMEA، إطار RCM، وتوزيع ويبول.',
    focusEn:
      'Failure patterns, P-F curve, CBM diagnostics, FMEA risk scoring, RCM logic, and Weibull analysis.',
  },
  {
    code: 'P5',
    nameAr: 'إدارة العمل',
    nameEn: 'Work Management',
    stationAr: 'المحطة 4',
    stationEn: 'Station 4',
    questions: 25,
    pct: 23,
    color: '#ea580c',
    focusAr:
      'بوابة أوامر الشغل، التخطيط والتجهيز (Kitting)، الجدولة الأسبوعية، زمن المفتاح، وتراكم العمل.',
    focusEn:
      'Work order screening, planning and kitting, weekly scheduling, wrench time, and backlog KPIs.',
  },
  {
    code: 'P1',
    nameAr: 'الأعمال والإدارة',
    nameEn: 'Business & Management',
    stationAr: 'المحطة 6',
    stationEn: 'Station 6',
    questions: 22,
    pct: 20,
    color: '#d97706',
    focusAr:
      'لغة الإدارة العليا: ISO 55000، تكلفة دورة الحياة LCC، قيمة الاستبدال ERV، بطاقة الأداء المتوازن، والسلامة.',
    focusEn:
      'Executive alignment: ISO 55000, lifecycle cost (LCC), replacement value (ERV), balanced scorecard, and EHS.',
  },
  {
    code: 'P2',
    nameAr: 'موثوقية العمليات',
    nameEn: 'Process Reliability',
    stationAr: 'المحطة 3',
    stationEn: 'Station 3',
    questions: 16,
    pct: 14,
    color: '#0d9488',
    focusAr:
      'نظرية القيود والاختناقات (TOC)، الكفاءة الكلية للمعدات (OEE)، والتحليل الجذري للأعطال (RCA).',
    focusEn:
      'Theory of Constraints bottlenecks (TOC), Overall Equipment Effectiveness (OEE), and Root Cause Analysis (RCA).',
  },
  {
    code: 'P4',
    nameAr: 'التنظيم والقيادة',
    nameEn: 'Organization & Leadership',
    stationAr: 'المحطة 5',
    stationEn: 'Station 5',
    questions: 14,
    pct: 13,
    color: '#6366f1',
    focusAr:
      'مصفوفة الصلاحيات RACI، بناء الكفاءات والتدريب، الموثوقية بقيادة المشغّل (ODR)، وإدارة التغيير الثقافي.',
    focusEn:
      'RACI accountability, competency training, operator-driven reliability (ODR), and change leadership.',
  },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildDonutArc(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number
) {
  const p1 = polarToCartesian(cx, cy, rOuter, endAngle);
  const p2 = polarToCartesian(cx, cy, rOuter, startAngle);
  const p3 = polarToCartesian(cx, cy, rInner, startAngle);
  const p4 = polarToCartesian(cx, cy, rInner, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 0 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 1 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ');
}

export default function SmrpFivePillarsWheelVisual({
  lang = 'ar',
}: SmrpFivePillarsWheelVisualProps) {
  const isAr = lang === 'ar';
  const [activeCode, setActiveCode] = useState<string>('P3');

  const active = PILLARS.find((p) => p.code === activeCode) ?? PILLARS[0];
  const totalQuestions = 110;
  const gapDeg = 2.4;

  let cursor = 0;
  const segments = PILLARS.map((p) => {
    const span = (p.questions / totalQuestions) * 360;
    const start = cursor + gapDeg / 2;
    const end = cursor + span - gapDeg / 2;
    const mid = cursor + span / 2;
    cursor += span;
    const rad = ((mid - 90) * Math.PI) / 180;
    const offset = p.code === activeCode ? 8 : 0;
    return {
      ...p,
      path: buildDonutArc(176, 158, 114, 66, start, end),
      tx: Math.cos(rad) * offset,
      ty: Math.sin(rad) * offset,
      labelPos: polarToCartesian(176, 158, 90, mid),
    };
  });

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'عجلة أوزان امتحان CMRP الرسمية (ركائز SMRP الخمس)'
            : 'Official CMRP Exam Weight Wheel (5 SMRP Pillars)'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-extrabold text-slate-700 dark:text-slate-200"
        >
          110 Qs · 150 min · ~82 s/Q
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300/80 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-900">
          <svg
            viewBox="0 0 680 316"
            className="mx-auto block h-auto w-full max-w-[680px]"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مخطط دائري يوضح توزيع الـ 110 سؤال في امتحان CMRP على ركائز SMRP الخمس'
                : 'Interactive donut chart showing all 110 CMRP exam questions split across the 5 SMRP pillars'
            }
          >
            {/* Donut Wheel */}
            {segments.map((seg) => {
              const isSelected = seg.code === activeCode;
              return (
                <g
                  key={seg.code}
                  transform={`translate(${seg.tx}, ${seg.ty})`}
                  onClick={() => setActiveCode(seg.code)}
                  className="cursor-pointer"
                  style={{
                    transition: 'transform 0.22s ease, opacity 0.22s ease',
                  }}
                  opacity={isSelected ? 1 : 0.72}
                >
                  <path
                    d={seg.path}
                    fill={seg.color}
                    stroke="#FAF7F0"
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  />
                  <text
                    x={seg.labelPos.x}
                    y={seg.labelPos.y + 4}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    {seg.pct}%
                  </text>
                </g>
              );
            })}

            {/* Center hub readout */}
            <circle
              cx="176"
              cy="158"
              r="54"
              fill="#FAF7F0"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <text
              x="176"
              y="148"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={active.color}
            >
              {active.code}
            </text>
            <text
              x="176"
              y="174"
              textAnchor="middle"
              fontSize="28"
              fontWeight="900"
              fill="#0f172a"
            >
              {active.questions}
            </text>
            <text
              x="176"
              y="191"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#475569"
            >
              {isAr ? `من 110 (${active.pct}%)` : `of 110 (${active.pct}%)`}
            </text>

            {/* Right side: proportional horizontal bars */}
            {PILLARS.map((p, idx) => {
              const y = 44 + idx * 52;
              const isSelected = p.code === activeCode;
              const barMaxW = 248;
              const barW = (p.questions / 33) * barMaxW;
              return (
                <g
                  key={p.code}
                  onClick={() => setActiveCode(p.code)}
                  className="cursor-pointer"
                  opacity={isSelected ? 1 : 0.72}
                  style={{ transition: 'opacity 0.2s ease' }}
                >
                  <rect
                    x="352"
                    y={y - 14}
                    width="306"
                    height="42"
                    rx="8"
                    fill={isSelected ? '#f8fafc' : 'transparent'}
                    stroke={isSelected ? p.color : 'transparent'}
                    strokeWidth="1.8"
                  />
                  {/* Pillar code pill */}
                  <rect
                    x="362"
                    y={y - 5}
                    width="28"
                    height="18"
                    rx="4"
                    fill={p.color}
                  />
                  <text
                    x="376"
                    y={y + 8}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    {p.code}
                  </text>
                  {/* Name */}
                  <text
                    x={isAr ? 610 : 398}
                    y={y + 7}
                    textAnchor={isAr ? 'end' : 'start'}
                    fontSize="11.5"
                    fontWeight="700"
                    fill="#0f172a"
                    style={
                      isAr
                        ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                        : undefined
                    }
                  >
                    {isAr ? p.nameAr : p.nameEn}
                  </text>
                  {/* Count right aligned */}
                  <text
                    x="646"
                    y={y + 7}
                    textAnchor="end"
                    fontSize="11"
                    fontWeight="800"
                    fill={p.color}
                  >
                    {p.questions}Q
                  </text>
                  {/* Track & Fill */}
                  <rect
                    x="398"
                    y={y + 15}
                    width={barMaxW}
                    height="6"
                    rx="3"
                    fill="#e2e8f0"
                  />
                  <rect
                    x="398"
                    y={y + 15}
                    width={barW}
                    height="6"
                    rx="3"
                    fill={p.color}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Single-line focused detail strip */}
        <div
          className="mt-4 rounded-lg border-s-4 bg-white p-3.5 shadow-sm dark:bg-slate-900"
          style={{ borderColor: active.color }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white">
              <span
                className="rounded px-2 py-0.5 font-mono text-[11px] text-white"
                style={{ backgroundColor: active.color }}
              >
                {active.code}
              </span>
              <span>{isAr ? active.nameAr : active.nameEn}</span>
              <span className="font-normal text-slate-500 dark:text-slate-400">
                ({isAr ? active.stationAr : active.stationEn})
              </span>
            </div>
            <span
              dir="ltr"
              className="rounded bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200"
            >
              {active.questions} / 110 ({active.pct}%)
            </span>
          </div>
          <p className="!mb-0 !mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {isAr ? active.focusAr : active.focusEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
