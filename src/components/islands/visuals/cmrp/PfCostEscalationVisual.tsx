import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface PfCostEscalationVisualProps {
  lang?: 'ar' | 'en';
}

interface CostStage {
  id: 'ultrasound' | 'vibration' | 'thermography' | 'audible' | 'pointf';
  labelAr: string;
  labelEn: string;
  mult: number;
  multLabel: string;
  leadAr: string;
  leadEn: string;
  shipAr: string;
  shipEn: string;
  downtimeAr: string;
  downtimeEn: string;
  color: string;
  noteAr: string;
  noteEn: string;
  failed: boolean;
  hot: boolean;
  vibrate: boolean;
}

const STAGES: CostStage[] = [
  {
    id: 'ultrasound',
    labelAr: 'موجات فوق صوتية',
    labelEn: 'Ultrasound',
    mult: 1,
    multLabel: '1×',
    leadAr: '4–6 أسابيع',
    leadEn: '4–6 weeks',
    shipAr: 'شراء قياسي من المخزن',
    shipEn: 'Standard stock issue',
    downtimeAr: '0 ساعة (مجدول)',
    downtimeEn: '0 hrs (scheduled)',
    color: '#0284c7',
    noteAr:
      'رصد مبكر عند النقطة P: إعادة تزييت أو استبدال محمل في وردية مخططة بأدنى تكلفة.',
    noteEn:
      'Earliest Point P catch: precision lubrication or calm swap during a planned shift.',
    failed: false,
    hot: false,
    vibrate: false,
  },
  {
    id: 'vibration',
    labelAr: 'تحليل اهتزازات',
    labelEn: 'Vibration',
    mult: 2.5,
    multLabel: '2–3×',
    leadAr: '2–4 أسابيع',
    leadEn: '2–4 weeks',
    shipAr: 'شراء مخطط بسعر تعاقدي',
    shipEn: 'Planned PO at contract price',
    downtimeAr: '2 ساعة (مخطط)',
    downtimeEn: '2 hrs (planned)',
    color: '#16a34a',
    noteAr:
      'نافذة التخطيط المثالية في المصانع: تجميع قطع الغيار وتنسيق الإيقاف مع الإنتاج بهدوء.',
    noteEn:
      'Ideal planning window: stage spares and execute calmly during a coordinated outage.',
    failed: false,
    hot: false,
    vibrate: false,
  },
  {
    id: 'thermography',
    labelAr: 'تصوير حراري',
    labelEn: 'Thermography',
    mult: 10,
    multLabel: '10×',
    leadAr: '3–7 أيام',
    leadEn: '3–7 days',
    shipAr: 'شحن سريع + وقت إضافي',
    shipEn: 'Expedited freight + OT',
    downtimeAr: '6–12 ساعة',
    downtimeEn: '6–12 hrs',
    color: '#d97706',
    noteAr:
      'ارتفاع واضح في الحرارة يشير لاحتكاك متقدم؛ ترتفع التكلفة بسبب استعجال القطع والعمل الإضافي.',
    noteEn:
      'Elevated friction heat forces expedited logistics, weekend overtime, and minor shaft risk.',
    failed: false,
    hot: true,
    vibrate: true,
  },
  {
    id: 'audible',
    labelAr: 'ضجيج مسموع',
    labelEn: 'Audible Noise',
    mult: 25,
    multLabel: '25×',
    leadAr: '12–48 ساعة',
    leadEn: '12–48 hrs',
    shipAr: 'شحن طارئ ومقاول خارجي',
    shipEn: 'Emergency courier + contractor',
    downtimeAr: '24 ساعة غير مخطط',
    downtimeEn: '24 hrs unplanned',
    color: '#ea580c',
    noteAr:
      'الحواس البشرية متأخرة جداً: يتسع التلف لبيت المحمل والعمود وتضيع نافذة التخطيط.',
    noteEn:
      'Human senses arrive far too late: secondary housing/shaft wear multiplies repair expense.',
    failed: false,
    hot: true,
    vibrate: true,
  },
  {
    id: 'pointf',
    labelAr: 'النقطة F (انهيار)',
    labelEn: 'Point F (Seizure)',
    mult: 60,
    multLabel: '40–100×',
    leadAr: '0 ساعة (طارئ)',
    leadEn: '0 hrs (emergency)',
    shipAr: 'شحن جوي طارئ + غرامات',
    shipEn: 'Air-freight + downtime penalties',
    downtimeAr: '48+ ساعة توقف خط',
    downtimeEn: '48+ hrs line halt',
    color: '#dc2626',
    noteAr:
      'توقف مفاجئ مع تلف ثانوي للمحرك أو القارنة وخسائر إنتاجية تفوق ثمن المحمل بعشرات الأضعاف.',
    noteEn:
      'Catastrophic seizure damages coupling/motor and triggers production penalties 40–100× baseline.',
    failed: true,
    hot: true,
    vibrate: false,
  },
];

export default function PfCostEscalationVisual({
  lang = 'ar',
}: PfCostEscalationVisualProps) {
  const [selected, setSelected] = useState<CostStage['id']>('ultrasound');
  const isAr = lang === 'ar';
  const active = STAGES.find((s) => s.id === selected) ?? STAGES[0];

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const skidId = `${uid}-skid`;
  const glowId = `${uid}-glow`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: مقارنة التكلفة النسبية ومهلة التخطيط وحالة المحرك الصناعي من الكشف المبكر (1×) حتى الانهيار عند النقطة F.'
          : 'Learning objective: Compare relative repair cost, lead time, and motor-skid health from early detection (1×) to Point F seizure.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Stage selector pills */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {STAGES.map((st) => {
            const isSel = st.id === selected;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setSelected(st.id)}
                className={`cursor-pointer rounded-md border px-2 py-2 text-center text-xs font-bold transition motion-reduce:transition-none ${
                  isSel
                    ? 'border-transparent text-white shadow-sm'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
                style={isSel ? { backgroundColor: st.color } : undefined}
              >
                <div>{isAr ? st.labelAr : st.labelEn}</div>
                <div
                  dir="ltr"
                  className="mt-0.5 font-mono text-[10px] opacity-90"
                >
                  {st.multLabel}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* 3D Motor Skid SVG */}
          <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-6">
            <svg
              viewBox="0 0 380 225"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label={
                isAr
                  ? 'حالة المحرك الكهربائي عند مرحلة الكشف المختارة'
                  : 'Electric motor skid condition at the selected detection stage'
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
                    stroke="rgba(100,116,139,0.14)"
                    strokeWidth="0.7"
                  />
                </pattern>
                <linearGradient id={skidId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor={active.color}
                    stopOpacity="0.45"
                  />
                  <stop
                    offset="100%"
                    stopColor={active.color}
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>

              <rect width="380" height="225" fill={`url(#${gridId})`} rx="6" />

              {active.hot && (
                <ellipse
                  cx="196"
                  cy="126"
                  rx="110"
                  ry="68"
                  fill={`url(#${glowId})`}
                  className="gf-pulse-heat"
                />
              )}

              {/* Baseplate steel skid */}
              <ellipse
                cx="190"
                cy="198"
                rx="145"
                ry="8"
                fill="rgba(15,23,42,0.2)"
              />
              <rect
                x="48"
                y="180"
                width="284"
                height="14"
                rx="2"
                fill={`url(#${skidId})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {[68, 184, 302].map((bx) => (
                <rect
                  key={bx}
                  x={bx}
                  y="184"
                  width="10"
                  height="6"
                  rx="1"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
              ))}

              {/* Reused approved 3D RibbedMotorUnitSvg */}
              <g className={active.vibrate ? 'gf-wobble' : undefined}>
                <svg
                  x="76"
                  y="32"
                  width="228"
                  height="168"
                  viewBox="0 0 380 300"
                  overflow="visible"
                >
                  <RibbedMotorUnitSvg
                    failed={active.failed}
                    label="Motor M-102"
                    className="h-full w-full"
                  />
                </svg>
              </g>

              {/* Top-left compact readout */}
              <rect
                x="14"
                y="14"
                width="108"
                height="34"
                rx="5"
                fill="#0f172a"
                stroke={active.color}
                strokeWidth="1.6"
              />
              <text
                x="68"
                y="27"
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
                fill="#94a3b8"
              >
                COST INDEX
              </text>
              <text
                x="68"
                y="41"
                textAnchor="middle"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="800"
                fill={active.color}
              >
                {active.multLabel}
              </text>
            </svg>
          </div>

          {/* Relative Bar Chart + Details */}
          <div className="space-y-3 lg:col-span-6">
            <div className="rounded-lg border border-slate-300 bg-white/85 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
              <div className="mb-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                {isAr
                  ? 'مقارنة نسبية لتضاعف التكلفة (مقياس تقريبي وفق SMRP / Gulati):'
                  : 'Relative cost escalation (indicative SMRP / Gulati scale):'}
              </div>
              <div className="space-y-2">
                {STAGES.map((st) => {
                  const pct = Math.max(4, Math.min(100, (st.mult / 60) * 100));
                  const isSel = st.id === selected;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelected(st.id)}
                      className="block w-full cursor-pointer text-start"
                    >
                      <div className="mb-0.5 flex items-center justify-between text-[11px] font-bold">
                        <span
                          className={
                            isSel
                              ? 'text-slate-900 dark:text-white'
                              : 'text-slate-600 dark:text-slate-400'
                          }
                        >
                          {isAr ? st.labelAr : st.labelEn}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono"
                          style={{ color: st.color }}
                        >
                          {st.multLabel}
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: st.color,
                            opacity: isSel ? 1 : 0.45,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  label: isAr ? 'مهلة التخطيط' : 'Lead Time',
                  val: isAr ? active.leadAr : active.leadEn,
                },
                {
                  label: isAr ? 'التوقف المتوقع' : 'Downtime',
                  val: isAr ? active.downtimeAr : active.downtimeEn,
                },
                {
                  label: isAr ? 'لوجستيات القطع' : 'Spares Mode',
                  val: isAr ? active.shipAr : active.shipEn,
                },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-lg border border-slate-300 bg-white/90 p-2.5 text-center dark:border-slate-700 dark:bg-slate-800/80"
                >
                  <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    {cell.label}
                  </div>
                  <div className="mt-1 text-[11px] font-bold text-slate-900 dark:text-slate-100">
                    {cell.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-3 text-xs font-semibold leading-relaxed dark:border-slate-700 dark:bg-slate-800/80"
        style={{
          borderInlineStartWidth: 4,
          borderInlineStartColor: active.color,
        }}
      >
        {isAr ? active.noteAr : active.noteEn}
      </div>
    </figure>
  );
}
