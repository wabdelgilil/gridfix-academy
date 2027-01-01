import { useId, useState } from 'react';

interface ErvBenchmarkScaleVisualProps {
  lang?: 'ar' | 'en';
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 180) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startVal: number,
  endVal: number,
  maxVal: number
) {
  const startAngle = (startVal / maxVal) * 180;
  const endAngle = (endVal / maxVal) * 180;
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

export default function ErvBenchmarkScaleVisual({
  lang = 'ar',
}: ErvBenchmarkScaleVisualProps) {
  const isAr = lang === 'ar';
  const [maintM, setMaintM] = useState(8);
  const [ervM, setErvM] = useState(100);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const pct = (maintM / ervM) * 100;
  const maxGauge = 8.5;
  const clamped = Math.min(pct, maxGauge);
  const needleAngle = -90 + (clamped / maxGauge) * 180;

  let zone: 'starved' | 'world' | 'reactive' | 'bleeding';
  if (pct < 1.5) zone = 'starved';
  else if (pct <= 3.2) zone = 'world';
  else if (pct <= 5.0) zone = 'reactive';
  else zone = 'bleeding';

  const zoneMeta = {
    starved: {
      color: '#7c3aed',
      labelAr: 'فخ تأجيل الصيانة',
      labelEn: 'Deferred-Maintenance Trap',
      noteAr:
        'الإنفاق المنخفض جداً قد يخفي إهمالاً مؤقتاً وتدهوراً متراكماً للأصول.',
      noteEn:
        'Suspiciously low spend often signals starved assets and deferred failure risk.',
    },
    world: {
      color: '#059669',
      labelAr: 'منطقة الريادة العالمية',
      labelEn: 'World-Class Benchmark',
      noteAr: 'يتطابق مع معيار SMRP للأصول عالية الاعتمادية (2%–3%).',
      noteEn: 'Aligned with the SMRP top-quartile benchmark (2%–3% of ERV).',
    },
    reactive: {
      color: '#d97706',
      labelAr: 'صيانة تفاعلية مرتفعة',
      labelEn: 'Reactive-Heavy Zone',
      noteAr:
        'إشارات واضحة لاعتماد زائد على العمل الطارئ وضعف التخطيط الوقائي.',
      noteEn:
        'Clear signs of unplanned break-ins and under-planned weekly schedules.',
    },
    bleeding: {
      color: '#e11d48',
      labelAr: 'نزيف نقدي وإطفاء حرائق',
      labelEn: 'Bleeding Cash / Firefighting',
      noteAr: 'تكلفة مفرطة تتجاوز ضعف المعدل العالمي وتلتهم هامش الربح.',
      noteEn:
        'Severe reactive waste — more than double the world-class benchmark.',
    },
  }[zone];

  const cx = 310;
  const cy = 224;
  const r = 158;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'عداد مؤشر الصيانة من القيمة الاستبدالية (% of ERV)'
            : 'Maintenance Cost % of ERV Benchmark Meter'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-slate-600 dark:text-slate-300"
        >
          SMRP 5.1.1
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 620 278"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'عداد نصف دائري يحدد موقع نسبة تكلفة الصيانة إلى ERV'
              : 'Semicircular gauge placing maintenance cost as a percentage of ERV across four zones'
          }
        >
          <defs>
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
                stdDeviation="2"
                floodOpacity="0.16"
              />
            </filter>
          </defs>

          {/* Outer dial track */}
          <path
            d={describeArc(cx, cy, r, 0, maxGauge, maxGauge)}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="30"
            strokeLinecap="butt"
          />

          {/* Four benchmark arcs */}
          <path
            d={describeArc(cx, cy, r, 0, 1.5, maxGauge)}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="26"
          />
          <path
            d={describeArc(cx, cy, r, 1.5, 2.0, maxGauge)}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="26"
            opacity="0.55"
          />
          <path
            d={describeArc(cx, cy, r, 2.0, 3.2, maxGauge)}
            fill="none"
            stroke="#10b981"
            strokeWidth="26"
          />
          <path
            d={describeArc(cx, cy, r, 3.2, 5.0, maxGauge)}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="26"
          />
          <path
            d={describeArc(cx, cy, r, 5.0, maxGauge, maxGauge)}
            fill="none"
            stroke="#f43f5e"
            strokeWidth="26"
          />

          {/* Tick markers */}
          {[0, 1.5, 2, 3, 5, 8].map((val) => {
            const ang = (val / maxGauge) * 180;
            const inner = polarToCartesian(cx, cy, r - 20, ang);
            const outer = polarToCartesian(cx, cy, r + 20, ang);
            const lbl = polarToCartesian(cx, cy, r + 35, ang);
            return (
              <g key={val}>
                <line
                  x1={inner.x}
                  y1={inner.y}
                  x2={outer.x}
                  y2={outer.y}
                  stroke="#1e293b"
                  strokeWidth="2"
                />
                <text
                  x={lbl.x}
                  y={lbl.y + 4}
                  textAnchor="middle"
                  fontFamily="ui-monospace, monospace"
                  fontSize="11.5"
                  fontWeight="800"
                  fill="#334155"
                >
                  {`${val}%`}
                </text>
              </g>
            );
          })}

          {/* Inner gauge bezel readout */}
          <rect
            x={cx - 86}
            y={cy - 86}
            width="172"
            height="62"
            rx="12"
            fill="#0f172a"
            filter={`url(#${uid}-shadow)`}
          />
          <text
            x={cx}
            y={cy - 49}
            textAnchor="middle"
            fontFamily="ui-monospace, monospace"
            fontSize="28"
            fontWeight="900"
            fill={
              zoneMeta.color === '#7c3aed'
                ? '#c4b5fd'
                : zoneMeta.color === '#059669'
                  ? '#6ee7b7'
                  : zoneMeta.color === '#d97706'
                    ? '#fcd34d'
                    : '#fda4af'
            }
          >
            {`${pct.toFixed(1)}%`}
          </text>
          <text
            x={cx}
            y={cy - 32}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#cbd5e1"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? zoneMeta.labelAr : zoneMeta.labelEn}
          </text>

          {/* Rotating precision needle */}
          <g
            transform={`rotate(${needleAngle.toFixed(1)} ${cx} ${cy})`}
            className="transition-transform duration-300 ease-out motion-reduce:transition-none"
          >
            <polygon
              points={`${cx - 5},${cy} ${cx},${cy - r + 14} ${cx + 5},${cy}`}
              fill="#0f172a"
            />
            <circle cx={cx} cy={cy} r="13" fill="#0f172a" />
            <circle cx={cx} cy={cy} r="5.5" fill={zoneMeta.color} />
          </g>

          {/* Zone legend line at bottom */}
          <g transform="translate(52, 248)">
            <circle cx="8" cy="8" r="5" fill="#8b5cf6" />
            <text x="19" y="12" fontSize="10.5" fontWeight="700" fill="#334155">
              {'<1.5%'}
            </text>
            <circle cx="118" cy="8" r="5" fill="#10b981" />
            <text
              x="129"
              y="12"
              fontSize="10.5"
              fontWeight="700"
              fill="#334155"
            >
              {'2%–3%'}
            </text>
            <circle cx="242" cy="8" r="5" fill="#f59e0b" />
            <text
              x="253"
              y="12"
              fontSize="10.5"
              fontWeight="700"
              fill="#334155"
            >
              {'3.5%–5%'}
            </text>
            <circle cx="386" cy="8" r="5" fill="#f43f5e" />
            <text
              x="397"
              y="12"
              fontSize="10.5"
              fontWeight="700"
              fill="#334155"
            >
              {'>5%'}
            </text>
          </g>
        </svg>

        <div className="mt-4 grid gap-4 border-t border-slate-300/80 pt-4 sm:grid-cols-2 dark:border-slate-800">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
            <span className="flex items-center justify-between">
              <span>
                {isAr ? 'تكلفة الصيانة السنوية' : 'Annual Maintenance Cost'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-sm text-sky-700 dark:text-sky-400"
              >
                {`$${maintM.toFixed(1)}M`}
              </span>
            </span>
            <input
              type="range"
              min={0.5}
              max={15}
              step={0.5}
              value={maintM}
              onChange={(e) => setMaintM(Number(e.target.value))}
              className="mt-2 w-full accent-sky-600"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
            <span className="flex items-center justify-between">
              <span>
                {isAr
                  ? 'القيمة الاستبدالية للمصنع (ERV)'
                  : 'Plant Replacement Value (ERV)'}
              </span>
              <span
                dir="ltr"
                className="font-mono text-sm text-emerald-700 dark:text-emerald-400"
              >
                {`$${ervM}M`}
              </span>
            </span>
            <input
              type="range"
              min={50}
              max={600}
              step={25}
              value={ervM}
              onChange={(e) => setErvM(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-600"
            />
          </label>
        </div>

        <p className="mt-3 text-center text-xs font-semibold text-slate-700 dark:text-slate-300">
          {isAr ? zoneMeta.noteAr : zoneMeta.noteEn}
        </p>
      </div>
    </figure>
  );
}
