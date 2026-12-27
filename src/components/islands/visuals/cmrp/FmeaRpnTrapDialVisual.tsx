import { useId, useState } from 'react';

interface FmeaRpnTrapDialVisualProps {
  lang?: 'ar' | 'en';
}

type ActionPriority = 'H' | 'M' | 'L';

/**
 * Simplified AIAG-VDA (2019) Action Priority matrix.
 * Evaluates Severity first, then Occurrence, then Detection.
 */
function computeActionPriority(
  s: number,
  o: number,
  d: number
): ActionPriority {
  if (s >= 9) {
    if (o >= 4 || (o >= 2 && d >= 5)) return 'H';
    if (o >= 2 && d >= 2) return 'H';
    return d >= 5 ? 'M' : 'L';
  }
  if (s >= 7) {
    if (o >= 6) return 'H';
    if (o >= 4 && d >= 5) return 'H';
    if (o >= 4 || d >= 7) return 'M';
    return o >= 2 && d >= 5 ? 'M' : 'L';
  }
  if (s >= 4) {
    if (o >= 8) return 'H';
    if (o >= 6 && d >= 5) return 'M';
    if (o >= 4 && d >= 7) return 'M';
    return 'L';
  }
  return o >= 8 && d >= 7 ? 'M' : 'L';
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

interface Preset {
  id: 'valve20' | 'drip20' | 'freq80' | 'bearing';
  s: number;
  o: number;
  d: number;
  labelAr: string;
  labelEn: string;
}

const PRESETS: Preset[] = [
  {
    id: 'valve20',
    s: 10,
    o: 1,
    d: 2,
    labelAr: 'صمام أمان قاتل',
    labelEn: 'Lethal Safety Valve',
  },
  {
    id: 'drip20',
    s: 2,
    o: 10,
    d: 1,
    labelAr: 'تنقيط زيت ظاهر',
    labelEn: 'Visible Oil Drip',
  },
  {
    id: 'freq80',
    s: 2,
    o: 8,
    d: 5,
    labelAr: 'عطل متكرر بسيط',
    labelEn: 'Frequent Minor Wear',
  },
  {
    id: 'bearing',
    s: 8,
    o: 6,
    d: 3,
    labelAr: 'محمل مضخة P-201',
    labelEn: 'Pump P-201 Bearing',
  },
];

export default function FmeaRpnTrapDialVisual({
  lang = 'ar',
}: FmeaRpnTrapDialVisualProps) {
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const [severity, setSeverity] = useState(10);
  const [occurrence, setOccurrence] = useState(1);
  const [detection, setDetection] = useState(2);

  const rpn = severity * occurrence * detection;
  const ap = computeActionPriority(severity, occurrence, detection);
  const isCriticalSafety = severity >= 9;
  const isTrapActive = isCriticalSafety && rpn < 100;

  const rpnScale = rpn / 100;
  const hazardScale = isCriticalSafety
    ? 9.6 + Math.min(0.4, (occurrence + detection) * 0.02)
    : Math.min(9, severity * 0.65 + (occurrence + detection) * 0.175);
  const tiltDeg = Math.max(-14, Math.min(14, (hazardScale - rpnScale) * 2.2));

  const sAngle = -125 + ((severity - 1) / 9) * 250;
  const oAngle = -125 + ((occurrence - 1) / 9) * 250;
  const dAngle = -125 + ((detection - 1) / 9) * 250;

  const steelId = `${uid}-steel`;
  const brassId = `${uid}-brass`;
  const beamId = `${uid}-beam`;
  const dangerId = `${uid}-danger`;
  const safeId = `${uid}-safe`;

  const statusText = (() => {
    if (isAr) {
      if (isTrapActive) {
        return `فخ RPN مفعّل: الرقم الحسابي منخفض جداً (${rpn})، ومع ذلك فإن الشدة ${severity}/10 تمثل خطراً كارثياً على الأرواح. لا يُسمح بتأجيله بناءً على حاصل الضرب.`;
      }
      if (isCriticalSafety) {
        return `شدة قصوى (${severity}/10) مع RPN = ${rpn} وAP = ${ap}: يلزم تنفيذ إعادة تصميم أو حاجز حماية مادي يخفض الشدة نفسها.`;
      }
      if (rpn >= 80 && severity <= 3) {
        return `وهم الرقم الأعلى: RPN وصل إلى ${rpn} بسبب كثرة الحدوث (O=${occurrence})، لكن الشدة ${severity}/10 لا تهدد الأرواح ولا توقف المصنع. ترتيبه يأتي بعد بنود السلامة.`;
      }
      if (ap === 'H') {
        return `أولوية عالية (AP = H): مزيج S=${severity} وO=${occurrence} وD=${detection} يرفع RPN إلى ${rpn} ويتطلب خطة تصحيحية موثقة.`;
      }
      return `مستوى مضبوط: الشدة ${severity}/10 وRPN = ${rpn} (AP = ${ap}) — تكفي المراقبة الدورية المسجّلة في نظام CMMS.`;
    }

    if (isTrapActive) {
      return `RPN Trap Active: The product looks tiny (${rpn}), yet Severity ${severity}/10 carries catastrophic life-safety risk. Never defer it based on raw RPN.`;
    }
    if (isCriticalSafety) {
      return `Maximum Severity (${severity}/10) with RPN = ${rpn} and AP = ${ap}: redesign or add a physical protective barrier to lower Severity itself.`;
    }
    if (rpn >= 80 && severity <= 3) {
      return `High-Score Illusion: RPN climbed to ${rpn} from frequent occurrence (O=${occurrence}), yet Severity ${severity}/10 threatens neither lives nor uptime. Schedule behind safety items.`;
    }
    if (ap === 'H') {
      return `High Action Priority (AP = H): S=${severity}, O=${occurrence}, D=${detection} yield RPN = ${rpn} and require a documented corrective plan.`;
    }
    return `Controlled Condition: Severity ${severity}/10 and RPN = ${rpn} (AP = ${ap}) — routine CMMS monitoring is sufficient.`;
  })();

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Single-line learning objective banner */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: إثبات أن رقم RPN متساوٍ بين عطل قاتل (10×1×2=20) وعطل تافه (2×10×1=20) ويفشل أمام عطل متكرر (2×8×5=80).'
          : 'Learning objective: Prove how raw RPN ties a lethal valve (10×1×2=20) with a harmless drip (2×10×1=20) and ranks minor wear higher (2×8×5=80).'}
      </div>

      <div className="space-y-4 p-5">
        {/* Preset buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((p) => {
            const active =
              severity === p.s && occurrence === p.o && detection === p.d;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSeverity(p.s);
                  setOccurrence(p.o);
                  setDetection(p.d);
                }}
                className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[11px] font-bold transition motion-reduce:transition-none ${
                  active
                    ? p.s >= 9
                      ? 'border-rose-700 bg-rose-700 text-white shadow-sm'
                      : 'border-slate-900 bg-slate-900 text-white shadow-sm dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {isAr ? p.labelAr : p.labelEn}{' '}
                <span dir="ltr" className="font-mono opacity-85">
                  ({p.s}×{p.o}×{p.d}={p.s * p.o * p.d})
                </span>
              </button>
            );
          })}
        </div>

        {/* Main canvas: 3 analog dials + balance beam + controls */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-8">
            <svg
              viewBox="0 0 560 272"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label="Severity, Occurrence, and Detection analog dials with physical hazard balance beam"
            >
              <defs>
                <linearGradient id={steelId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f1f5f9" />
                  <stop offset="45%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient
                  id={brassId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="50%" stopColor="#ca8a04" />
                  <stop offset="100%" stopColor="#854d0e" />
                </linearGradient>
                <linearGradient id={beamId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="50%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id={dangerId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="55%" stopColor="#e11d48" />
                  <stop offset="100%" stopColor="#881337" />
                </linearGradient>
                <linearGradient id={safeId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="55%" stopColor="#059669" />
                  <stop offset="100%" stopColor="#064e3b" />
                </linearGradient>
              </defs>

              {/* 3 compact dark-faced dials */}
              {[
                {
                  cx: 105,
                  label: 'SEVERITY (S)',
                  val: severity,
                  angle: sAngle,
                  color:
                    severity >= 9
                      ? '#f43f5e'
                      : severity >= 6
                        ? '#fb923c'
                        : '#38bdf8',
                },
                {
                  cx: 280,
                  label: 'OCCURRENCE (O)',
                  val: occurrence,
                  angle: oAngle,
                  color:
                    occurrence >= 8
                      ? '#f59e0b'
                      : occurrence >= 5
                        ? '#eab308'
                        : '#2dd4bf',
                },
                {
                  cx: 455,
                  label: 'DETECTION (D)',
                  val: detection,
                  angle: dAngle,
                  color:
                    detection >= 8
                      ? '#c084fc'
                      : detection >= 5
                        ? '#60a5fa'
                        : '#34d399',
                },
              ].map((dial) => (
                <g key={dial.label}>
                  <circle
                    cx={dial.cx}
                    cy="62"
                    r="46"
                    fill={`url(#${steelId})`}
                    stroke="#334155"
                    strokeWidth="1.8"
                  />
                  <circle cx={dial.cx} cy="62" r="39" fill="#0f172a" />
                  <path
                    d={describeArc(dial.cx, 62, 30, -125, 125)}
                    fill="none"
                    stroke="#334155"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <path
                    d={describeArc(dial.cx, 62, 30, -125, dial.angle)}
                    fill="none"
                    stroke={dial.color}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <g
                    transform={`rotate(${dial.angle.toFixed(1)} ${dial.cx} 62)`}
                    style={{
                      transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
                    }}
                  >
                    <line
                      x1={dial.cx}
                      y1="68"
                      x2={dial.cx}
                      y2="36"
                      stroke="#f8fafc"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </g>
                  <circle
                    cx={dial.cx}
                    cy="62"
                    r="5.5"
                    fill={`url(#${brassId})`}
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  <text
                    x={dial.cx}
                    y="88"
                    textAnchor="middle"
                    fontSize="12"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill={dial.color}
                  >
                    {dial.val}/10
                  </text>
                  <text
                    x={dial.cx}
                    y="122"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#334155"
                  >
                    {dial.label}
                  </text>
                </g>
              ))}

              {/* Physical balance beam */}
              <rect
                x="215"
                y="246"
                width="130"
                height="14"
                rx="4"
                fill={`url(#${steelId})`}
                stroke="#334155"
                strokeWidth="1.4"
              />
              <polygon
                points="262,246 298,246 280,186"
                fill={`url(#${brassId})`}
                stroke="#334155"
                strokeWidth="1.5"
              />

              <g
                transform={`rotate(${tiltDeg.toFixed(1)} 280 186)`}
                style={{
                  transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)',
                }}
              >
                <rect
                  x="108"
                  y="180"
                  width="344"
                  height="11"
                  rx="4"
                  fill={`url(#${beamId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                {/* Left weight: Apparent RPN */}
                <line
                  x1="150"
                  y1="191"
                  x2="150"
                  y2="208"
                  stroke="#475569"
                  strokeWidth="2.5"
                />
                <rect
                  x="96"
                  y="206"
                  width="108"
                  height="34"
                  rx="5"
                  fill={rpn >= 100 ? `url(#${dangerId})` : `url(#${safeId})`}
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <text
                  x="150"
                  y="221"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill="#f8fafc"
                >
                  RAW RPN
                </text>
                <text
                  x="150"
                  y="235"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {rpn} / 1000
                </text>

                {/* Right weight: True Hazard */}
                <line
                  x1="410"
                  y1="191"
                  x2="410"
                  y2="208"
                  stroke="#475569"
                  strokeWidth="2.5"
                />
                <rect
                  x="350"
                  y="206"
                  width="120"
                  height="34"
                  rx="5"
                  fill={
                    isCriticalSafety || ap === 'H'
                      ? `url(#${dangerId})`
                      : `url(#${safeId})`
                  }
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <text
                  x="410"
                  y="221"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill="#f8fafc"
                >
                  TRUE HAZARD
                </text>
                <text
                  x="410"
                  y="235"
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  S={severity} • AP:{ap}
                </text>
              </g>

              <circle
                cx="280"
                cy="186"
                r="8"
                fill={`url(#${brassId})`}
                stroke="#0f172a"
                strokeWidth="1.4"
              />

              {isTrapActive && (
                <g>
                  <rect
                    x="192"
                    y="138"
                    width="176"
                    height="22"
                    rx="4"
                    fill="#be123c"
                  />
                  <text
                    x="280"
                    y="153"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#fff1f2"
                  >
                    TRAP: LOW RPN, LETHAL S!
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Sliders + Compact dark KPI readout */}
          <div className="space-y-3 rounded-lg border border-slate-300 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/85 lg:col-span-4">
            <div>
              <div className="mb-1 flex justify-between text-xs font-bold">
                <span className="text-rose-700 dark:text-rose-300">
                  {isAr ? 'الشدة (S)' : 'Severity (S)'}
                </span>
                <span dir="ltr" className="font-mono">
                  {severity}/10
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={severity}
                onChange={(e) => setSeverity(Number(e.target.value))}
                className="w-full cursor-pointer accent-rose-600"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-bold">
                <span className="text-amber-700 dark:text-amber-300">
                  {isAr ? 'الحدوث (O)' : 'Occurrence (O)'}
                </span>
                <span dir="ltr" className="font-mono">
                  {occurrence}/10
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={occurrence}
                onChange={(e) => setOccurrence(Number(e.target.value))}
                className="w-full cursor-pointer accent-amber-500"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-bold">
                <span className="text-sky-700 dark:text-sky-300">
                  {isAr ? 'صعوبة الكشف (D)' : 'Detection (D)'}
                </span>
                <span dir="ltr" className="font-mono">
                  {detection}/10
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={detection}
                onChange={(e) => setDetection(Number(e.target.value))}
                className="w-full cursor-pointer accent-sky-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="rounded-md bg-[#0f172a] p-2.5 text-center text-white">
                <div className="font-mono text-[10px] text-slate-400">RPN</div>
                <div dir="ltr" className="font-mono text-lg font-extrabold">
                  {rpn}
                </div>
              </div>
              <div className="rounded-md bg-[#0f172a] p-2.5 text-center text-white">
                <div className="font-mono text-[10px] text-slate-400">
                  AIAG-VDA AP
                </div>
                <div
                  dir="ltr"
                  className={`font-mono text-lg font-extrabold ${
                    ap === 'H'
                      ? 'text-rose-400'
                      : ap === 'M'
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                  }`}
                >
                  {ap === 'H' ? 'HIGH' : ap === 'M' ? 'MED' : 'LOW'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live status footer */}
      <div
        className={`border-t px-5 py-2.5 text-xs font-medium leading-relaxed sm:text-sm ${
          isCriticalSafety
            ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
            : 'border-slate-300 bg-[#E6E2D8]/80 text-slate-800 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200'
        }`}
      >
        {statusText}
      </div>
    </figure>
  );
}
