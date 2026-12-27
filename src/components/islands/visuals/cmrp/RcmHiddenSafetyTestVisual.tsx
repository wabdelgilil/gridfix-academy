import { useId, useState } from 'react';

interface RcmHiddenSafetyTestVisualProps {
  lang?: 'ar' | 'en';
}

type ValveState = 'healthy' | 'hidden-fault' | 'tested-repaired';

const GAUGE_TICKS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

export default function RcmHiddenSafetyTestVisual({
  lang = 'ar',
}: RcmHiddenSafetyTestVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const isAr = lang === 'ar';

  const [valveState, setValveState] = useState<ValveState>('healthy');
  const [pressureBar, setPressureBar] = useState<number>(7.2);
  const [mtbfMonths, setMtbfMonths] = useState<number>(120);
  const [fftInterval, setFftInterval] = useState<number>(2);

  const mawpBar = 10.0;
  const isOverpressure = pressureBar >= mawpBar;
  const isValveLifted = isOverpressure && valveState !== 'hidden-fault';
  const isDanger = isOverpressure && valveState === 'hidden-fault';

  // Exact exponential average unavailability over [0, T]:
  // U_avg = 1 - (1 - e^(-x)) / x, where x = T / MTBF.
  const x = fftInterval / mtbfMonths;
  const exactUnavailability = x < 0.0001 ? x / 2 : 1 - (1 - Math.exp(-x)) / x;
  const approxUnavailability = x / 2;
  const availabilityPct = (1 - exactUnavailability) * 100;
  const recommendedFfi99 = 2 * 0.01 * mtbfMonths;

  const clampedP = Math.max(0, Math.min(14, pressureBar));
  const needleAngle = -120 + (clampedP / 14) * 240;
  const discLift = isValveLifted ? 16 : 0;

  // Sanitized SVG defs IDs
  const gridId = `${uid}-grid`;
  const pipeId = `${uid}-pipe`;
  const steelId = `${uid}-steel`;
  const brassId = `${uid}-brass`;
  const bonnetId = `${uid}-bonnet`;
  const steamId = `${uid}-steam`;
  const ventId = `${uid}-vent`;
  const bezelId = `${uid}-bezel`;

  const statusText = isAr
    ? isDanger
      ? `الضغط وصل ${pressureBar.toFixed(1)} بار (فوق حد التصميم ${mawpBar} بار) وصمام الأمان PRV-401 متجمد في وضع الإغلاق بعطل مخفي! هذا فشل مزدوج (Multiple Failure) كان اختبار FFT سيمنعه.`
      : isValveLifted
        ? `الضغط ارتفع إلى ${pressureBar.toFixed(1)} بار فوق ${mawpBar} بار، ورفع صمام PRV-401 قرصه فوراً لتصريف البخار بأمان لأن الاختبار الدوري (FFT) أبقاه جاهزاً.`
        : valveState === 'hidden-fault'
          ? `الضغط يبدو هادئاً عند ${pressureBar.toFixed(1)} بار، لكن صمام PRV-401 متكلس ومتجمد داخلياً دون أي إنذار في غرفة التحكم.`
          : valveState === 'tested-repaired'
            ? `نُفّذ اختبار اكتشاف العطل (FFT) قبل الطوارئ: اكتُشف التكلس ونُظف الصمام، وأصبحت الجاهزية المتوقعة ${availabilityPct.toFixed(2)}%.`
            : `تشغيل طبيعي عند ${pressureBar.toFixed(1)} بار (أقل من حد الأمان ${mawpBar} بار). صمام PRV-401 ساكن وجاهز للعمل عند الطلب.`
    : isDanger
      ? `Header pressure reached ${pressureBar.toFixed(1)} bar (above ${mawpBar} bar MAWP) while PRV-401 stayed frozen shut with a hidden fault! That is a Multiple Failure a periodic FFT would prevent.`
      : isValveLifted
        ? `Overpressure hit ${pressureBar.toFixed(1)} bar and PRV-401 lifted immediately to vent steam safely — periodic FFT kept it alive on demand.`
        : valveState === 'hidden-fault'
          ? `The header looks calm at ${pressureBar.toFixed(1)} bar, yet PRV-401 is internally seized with zero control-room alarm.`
          : valveState === 'tested-repaired'
            ? `FFT proof test executed before demand: seat fouling caught and restored. Expected availability on demand is now ${availabilityPct.toFixed(2)}%.`
            : `Normal operation at ${pressureBar.toFixed(1)} bar (below ${mawpBar} bar MAWP). PRV-401 sits dormant and healthy on standby.`;

  const statusColor = isDanger
    ? 'border-rose-300 bg-rose-100/85 text-rose-950 dark:border-rose-800 dark:bg-rose-950/45 dark:text-rose-100'
    : isValveLifted
      ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-100'
      : valveState === 'hidden-fault'
        ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-100'
        : 'border-slate-300 bg-[#E6E2D8] text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Learning objective */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: رؤية كيف يبقى عطل صمام الأمان PRV مخفياً أثناء التشغيل العادي، وكيف يحدد اختبار FFT جاهزيته عند الطلب.'
          : 'Learning objective: Observe how a PRV hidden failure stays invisible during normal duty and how FFT interval math governs demand availability.'}
      </div>

      {/* State selector bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/80 bg-[#E8E4DA] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800/50">
        <span className="font-mono text-[11px] font-bold tracking-wider text-slate-700 dark:text-slate-300">
          {isAr
            ? 'PRV-401 // محاكي صمام الأمان والأعطال المخفية'
            : 'PRV-401 // HIDDEN SAFETY VALVE & FFT SIMULATOR'}
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setValveState('healthy')}
            className={`cursor-pointer rounded-md border px-3 py-1.5 transition motion-reduce:transition-none ${
              valveState === 'healthy'
                ? 'border-sky-700 bg-sky-700 text-white shadow-sm'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'صمام سليم' : 'Healthy Valve'}
          </button>
          <button
            type="button"
            onClick={() => setValveState('hidden-fault')}
            className={`cursor-pointer rounded-md border px-3 py-1.5 transition motion-reduce:transition-none ${
              valveState === 'hidden-fault'
                ? 'border-rose-700 bg-rose-700 text-white shadow-sm'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'حقن عطل مخفي' : 'Inject Hidden Fault'}
          </button>
          <button
            type="button"
            onClick={() => setValveState('tested-repaired')}
            className={`cursor-pointer rounded-md border px-3 py-1.5 transition motion-reduce:transition-none ${
              valveState === 'tested-repaired'
                ? 'border-emerald-700 bg-emerald-700 text-white shadow-sm'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'تنفيذ اختبار FFT' : 'Run FFT Proof Test'}
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid gap-4 p-5 lg:grid-cols-12 lg:items-center">
        {/* 3D Engineering-Manual PRV-401 Cutaway SVG */}
        <div className="overflow-hidden rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-2 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-7">
          <svg
            viewBox="0 0 540 288"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'مقطع ثلاثي الأبعاد لصمام الأمان PRV-401 ومقياس الضغط التناظري'
                : '3D cutaway of spring-loaded pressure relief valve PRV-401 with analog Bourdon pressure gauge'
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
              <linearGradient id={pipeId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="32%" stopColor="#64748b" />
                <stop offset="76%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id={steelId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="36%" stopColor="#cbd5e1" />
                <stop offset="72%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={brassId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="46%" stopColor="#ca8a04" />
                <stop offset="100%" stopColor="#713f12" />
              </linearGradient>
              <linearGradient id={bonnetId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="38%" stopColor="#94a3b8" />
                <stop offset="74%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={steamId} x1="0%" y1="100%" x2="0%" y2="0%">
                <stop
                  offset="0%"
                  stopColor={isDanger ? '#dc2626' : '#0284c7'}
                  stopOpacity="0.92"
                />
                <stop
                  offset="100%"
                  stopColor={isDanger ? '#fca5a5' : '#bae6fd'}
                  stopOpacity="0.32"
                />
              </linearGradient>
              <linearGradient id={ventId} x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.88" />
                <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id={bezelId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="45%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>

            <rect width="540" height="288" fill={`url(#${gridId})`} rx="6" />

            {/* Ground ambient shadow under steam header */}
            <ellipse
              cx="270"
              cy="269"
              rx="244"
              ry="7"
              fill="rgba(15,23,42,0.16)"
            />

            {/* 1. Flanged Pressurized Steam Header Pipe */}
            <rect
              x="28"
              y="214"
              width="484"
              height="48"
              rx="3"
              fill={`url(#${pipeId})`}
              stroke={isDanger ? '#dc2626' : '#0f172a'}
              strokeWidth={isDanger ? 2.4 : 1.6}
            />
            {/* Header end flanges */}
            <rect
              x="20"
              y="206"
              width="10"
              height="64"
              rx="2"
              fill={`url(#${steelId})`}
              stroke="#0f172a"
              strokeWidth="1.3"
            />
            <rect
              x="510"
              y="206"
              width="10"
              height="64"
              rx="2"
              fill={`url(#${steelId})`}
              stroke="#0f172a"
              strokeWidth="1.3"
            />
            {[214, 260].map((by) => (
              <g key={by}>
                <circle cx="25" cy={by} r="2" fill="#0f172a" />
                <circle cx="515" cy={by} r="2" fill="#0f172a" />
              </g>
            ))}
            {/* Internal pressurized steam band */}
            <rect
              x="32"
              y="223"
              width="476"
              height="30"
              rx="2"
              fill={`url(#${steamId})`}
              opacity={0.45 + (clampedP / 14) * 0.5}
            />
            {/* Directional steam flow arrows */}
            {[86, 168, 344, 412].map((ax) => (
              <path
                key={ax}
                d={`M ${ax - 10} 238 H ${ax + 8} M ${ax + 3} 233 L ${ax + 9} 238 L ${ax + 3} 243`}
                fill="none"
                stroke="#f8fafc"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.6"
              />
            ))}
            <text
              x="42"
              y="251"
              fill="#f8fafc"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="800"
            >
              STEAM HEADER: {pressureBar.toFixed(1)} BAR
            </text>
            <text
              x="498"
              y="251"
              textAnchor="end"
              fill={isDanger ? '#fef08a' : '#e2e8f0'}
              fontSize="9"
              fontFamily="monospace"
              fontWeight="800"
            >
              MAWP: {mawpBar.toFixed(1)} BAR
            </text>

            {/* 2. Bolted Inlet Neck & Saddle Flange */}
            <rect
              x="224"
              y="168"
              width="52"
              height="46"
              fill={`url(#${steelId})`}
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            {/* Lower bolted flange on header */}
            <rect
              x="208"
              y="206"
              width="84"
              height="9"
              rx="1.5"
              fill="#cbd5e1"
              stroke="#0f172a"
              strokeWidth="1.3"
            />
            {[216, 232, 268, 284].map((bx) => (
              <rect
                key={bx}
                x={bx - 2.5}
                y="201"
                width="5"
                height="6"
                rx="0.8"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth="0.7"
              />
            ))}
            {/* Internal upward pressure channel */}
            <rect
              x="234"
              y="168"
              width="32"
              height="46"
              fill={`url(#${steamId})`}
              opacity={isOverpressure ? '0.9' : '0.55'}
            />

            {/* 3. Beveled Stainless Valve Body Cutaway & Side Discharge Flange */}
            <path
              d="M 206 122 L 294 122 L 294 134 L 368 134 L 368 172 L 294 172 L 294 182 L 206 182 Z"
              fill={`url(#${bonnetId})`}
              stroke="#0f172a"
              strokeWidth="1.7"
            />
            {/* Discharge outlet flange */}
            <rect
              x="366"
              y="125"
              width="10"
              height="56"
              rx="1.8"
              fill="#cbd5e1"
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            {[132, 174].map((fy) => (
              <rect
                key={fy}
                x="376"
                y={fy - 2}
                width="4"
                height="4"
                fill="#334155"
              />
            ))}
            {/* Recessed inner cutaway flow chamber */}
            <rect
              x="220"
              y="132"
              width="60"
              height="42"
              rx="2"
              fill="#0f172a"
            />
            <rect x="278" y="142" width="88" height="22" fill="#0f172a" />

            {/* Tapered brass valve seat */}
            <polygon
              points="222,167 278,167 272,174 228,174"
              fill={
                valveState === 'hidden-fault' ? '#78350f' : `url(#${brassId})`
              }
              stroke="#0f172a"
              strokeWidth="1"
            />

            {/* Corrosion / mineral scale crust when seized */}
            {valveState === 'hidden-fault' && (
              <g>
                <path
                  d="M 224 166 Q 232 158 238 164 Q 246 156 254 165 Q 262 157 270 163 L 276 169 H 224 Z"
                  fill="#b45309"
                  stroke="#78350f"
                  strokeWidth="1"
                />
                <path
                  d="M 228 163 Q 240 160 252 162 Q 264 159 272 164"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="1.4"
                  opacity="0.7"
                />
                {/* Crisp SEIZED warning badge */}
                <rect
                  x="212"
                  y="185"
                  width="76"
                  height="16"
                  rx="3.5"
                  fill="#92400e"
                  stroke="#fef08a"
                  strokeWidth="1"
                />
                <text
                  x="250"
                  y="196"
                  textAnchor="middle"
                  fill="#fef08a"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="800"
                >
                  SEIZED SCALE
                </text>
              </g>
            )}

            {/* Moving tapered brass valve disc, guide & brushed stem */}
            <g
              style={{
                transform: `translateY(${-discLift}px)`,
                transition: 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <polygon
                points="226,154 274,154 268,167 232,167"
                fill={`url(#${brassId})`}
                stroke="#0f172a"
                strokeWidth="1.1"
              />
              <rect
                x="236"
                y="148"
                width="28"
                height="6"
                rx="1"
                fill="#e2e8f0"
                stroke="#0f172a"
                strokeWidth="0.9"
              />
              <rect
                x="245"
                y="54"
                width="10"
                height="94"
                fill={`url(#${steelId})`}
                stroke="#0f172a"
                strokeWidth="1"
              />
            </g>

            {/* 4. Bolted Bonnet Flange & Real Helical Spring Coils */}
            {/* Mid-body bolted flange joining bonnet to body */}
            <rect
              x="202"
              y="115"
              width="96"
              height="8"
              rx="1.5"
              fill="#cbd5e1"
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            {[210, 290].map((bx) => (
              <rect
                key={bx}
                x={bx - 2.5}
                y="110"
                width="5"
                height="6"
                fill="#334155"
              />
            ))}
            {/* Bonnet housing */}
            <rect
              x="216"
              y="44"
              width="68"
              height="71"
              rx="2"
              fill={`url(#${bonnetId})`}
              stroke="#0f172a"
              strokeWidth="1.6"
            />
            <rect x="226" y="52" width="48" height="58" fill="#0f172a" />

            {/* Lower spring seat washer */}
            <rect
              x="229"
              y={104 - discLift * 0.45}
              width="42"
              height="4"
              rx="1"
              fill="#cbd5e1"
            />
            {/* True 3D helical spring coils (back dark + front bright) */}
            {[0, 1, 2, 3, 4].map((i) => {
              const topY = 58 + discLift * 0.35;
              const botY = 104 - discLift * 0.45;
              const stepY = (botY - topY) / 5;
              const y1 = topY + i * stepY;
              const y2 = y1 + stepY * 0.5;
              const y3 = y1 + stepY;
              return (
                <g key={i}>
                  <path
                    d={`M 271 ${y2} L 229 ${y3}`}
                    stroke="#475569"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M 229 ${y1} L 271 ${y2}`}
                    stroke="#cbd5e1"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M 232 ${y1 + 0.5} L 268 ${y2 - 0.5}`}
                    stroke="#f8fafc"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </g>
              );
            })}

            {/* Top brass adjusting nut & hinged FFT test lever */}
            <rect
              x="226"
              y="28"
              width="48"
              height="18"
              rx="3"
              fill={`url(#${brassId})`}
              stroke="#0f172a"
              strokeWidth="1.3"
            />
            <g
              style={{
                transformOrigin: '250px 33px',
                transform:
                  valveState === 'tested-repaired' && !isValveLifted
                    ? 'rotate(-10deg)'
                    : 'rotate(0deg)',
                transition: 'transform 260ms ease',
              }}
            >
              <path
                d="M 250 30 L 304 20 L 308 26 L 250 36 Z"
                fill={`url(#${brassId})`}
                stroke="#0f172a"
                strokeWidth="1.1"
              />
            </g>
            <text
              x="250"
              y="18"
              textAnchor="middle"
              fill="#334155"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="800"
            >
              PRV-401 • FFT TEST LEVER
            </text>

            {/* 5. Dramatic Vented Steam Plume when lifting */}
            {isValveLifted && (
              <g>
                <polygon
                  points="376,138 524,104 524,196 376,168"
                  fill={`url(#${ventId})`}
                />
                <path
                  d="M 382 146 Q 422 134 468 128 T 518 118"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.4"
                  strokeDasharray="7 5"
                />
                <path
                  d="M 382 154 Q 430 151 478 154 T 520 152"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.4"
                  strokeDasharray="9 5"
                />
                <path
                  d="M 382 162 Q 428 172 474 178 T 516 186"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.2"
                  strokeDasharray="6 6"
                />
                <rect
                  x="384"
                  y="90"
                  width="110"
                  height="18"
                  rx="4"
                  fill="#047857"
                />
                <text
                  x="439"
                  y="102"
                  textAnchor="middle"
                  fill="#ecfdf5"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="800"
                >
                  VENTING SAFE
                </text>
              </g>
            )}

            {/* TEST PASS badge when tested & healthy in standby */}
            {valveState === 'tested-repaired' && !isValveLifted && (
              <g>
                <rect
                  x="324"
                  y="62"
                  width="120"
                  height="22"
                  rx="4"
                  fill="#065f46"
                  stroke="#34d399"
                  strokeWidth="1.4"
                />
                <text
                  x="384"
                  y="76"
                  textAnchor="middle"
                  fill="#d1fae5"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="800"
                >
                  FFT: TEST PASS
                </text>
              </g>
            )}

            {/* Danger alert when overpressure hits seized valve */}
            {isDanger && (
              <g>
                <rect
                  x="326"
                  y="56"
                  width="176"
                  height="44"
                  rx="5"
                  fill="#450a0a"
                  stroke="#ef4444"
                  strokeWidth="1.8"
                  className="animate-pulse motion-reduce:animate-none"
                />
                <text
                  x="414"
                  y="74"
                  textAnchor="middle"
                  fill="#fecaca"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="800"
                >
                  MULTIPLE FAILURE
                </text>
                <text
                  x="414"
                  y="90"
                  textAnchor="middle"
                  fill="#fca5a5"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  PRV STUCK CLOSED!
                </text>
              </g>
            )}

            {/* 6. Steel-Bezel Analog Pressure Gauge with Brass Pigtail Siphon */}
            <path
              d="M 104 214 V 192 C 104 176 80 176 80 192 C 80 202 104 202 104 186 V 176"
              fill="none"
              stroke="#0f172a"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 104 214 V 192 C 104 176 80 176 80 192 C 80 202 104 202 104 186 V 176"
              fill="none"
              stroke="#eab308"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Brass hex fitting at gauge bottom */}
            <rect
              x="98"
              y="172"
              width="12"
              height="6"
              rx="1"
              fill={`url(#${brassId})`}
              stroke="#0f172a"
              strokeWidth="0.9"
            />

            <g transform="translate(104, 126)">
              {/* Brushed stainless outer bezel */}
              <circle
                cx="0"
                cy="0"
                r="49"
                fill={`url(#${bezelId})`}
                stroke="#0f172a"
                strokeWidth="1.8"
              />
              <circle cx="0" cy="0" r="42" fill="#0f172a" />
              <circle cx="0" cy="0" r="39" fill="#f8fafc" />

              {/* Safe green arc (0-10 bar) & Red MAWP danger arc (10-14 bar) */}
              <path
                d="M -30.3 17.5 A 35 35 0 0 1 18.6 -29.6"
                fill="none"
                stroke="#10b981"
                strokeWidth="4.2"
              />
              <path
                d="M 18.6 -29.6 A 35 35 0 0 1 30.3 17.5"
                fill="none"
                stroke="#dc2626"
                strokeWidth="5"
              />

              {/* Graduated ticks & numeric labels */}
              {GAUGE_TICKS.map((val) => {
                const angDeg = -120 + (val / 14) * 240;
                const rad = ((angDeg - 90) * Math.PI) / 180;
                const isMajor = val % 2 === 0;
                const rOut = 37;
                const rIn = isMajor ? 29.5 : 33;
                const rTxt = 22.5;
                return (
                  <g key={val}>
                    <line
                      x1={Math.cos(rad) * rIn}
                      y1={Math.sin(rad) * rIn}
                      x2={Math.cos(rad) * rOut}
                      y2={Math.sin(rad) * rOut}
                      stroke={val >= 10 ? '#dc2626' : '#0f172a'}
                      strokeWidth={isMajor ? 1.6 : 0.9}
                    />
                    {isMajor && (
                      <text
                        x={Math.cos(rad) * rTxt}
                        y={Math.sin(rad) * rTxt + 2.5}
                        textAnchor="middle"
                        fontSize="6.8"
                        fontFamily="monospace"
                        fontWeight="800"
                        fill={val >= 10 ? '#b91c1c' : '#1e293b'}
                      >
                        {val}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Counterweighted needle */}
              <g
                style={{
                  transform: `rotate(${needleAngle}deg)`,
                  transition: 'transform 260ms ease-out',
                }}
              >
                <line
                  x1="0"
                  y1="8"
                  x2="0"
                  y2="-31"
                  stroke="#dc2626"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
              </g>
              <circle
                cx="0"
                cy="0"
                r="4.5"
                fill="#0f172a"
                stroke="#eab308"
                strokeWidth="1.5"
              />
              {/* Bottom digital readout pill */}
              <rect
                x="-22"
                y="18"
                width="44"
                height="13"
                rx="3"
                fill="#0f172a"
              />
              <text
                x="0"
                y="27.5"
                textAnchor="middle"
                fill={isOverpressure ? '#fca5a5' : '#7dd3fc'}
                fontSize="8"
                fontFamily="monospace"
                fontWeight="800"
              >
                {pressureBar.toFixed(1)} BAR
              </text>
              {/* Glass reflection sheen */}
              <path
                d="M -28 -18 A 34 34 0 0 1 12 -32"
                fill="none"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        {/* Controls & Compact Readout */}
        <div className="space-y-3.5 lg:col-span-5">
          <div className="rounded-lg border border-slate-300 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800/80">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>
                {isAr ? 'ضغط خط البخار (bar)' : 'Steam Header Pressure (bar)'}
              </span>
              <span
                dir="ltr"
                className={`font-mono ${
                  isOverpressure
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-sky-700 dark:text-sky-400'
                }`}
              >
                {pressureBar.toFixed(1)} / {mawpBar.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={13.5}
              step={0.1}
              value={pressureBar}
              onChange={(e) => setPressureBar(parseFloat(e.target.value))}
              aria-label={isAr ? 'ضغط خط البخار' : 'Steam header pressure'}
              className="mt-2 w-full cursor-pointer accent-sky-700"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPressureBar(7.2)}
                className="cursor-pointer rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
              >
                {isAr ? 'طبيعي (7.2 بار)' : 'Normal (7.2 bar)'}
              </button>
              <button
                type="button"
                onClick={() => setPressureBar(11.8)}
                className="cursor-pointer rounded border border-rose-400 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-800 hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
              >
                {isAr ? 'طوارئ (11.8 بار)' : 'Overpressure (11.8 bar)'}
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-slate-300 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800/80">
            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span>
                    {isAr
                      ? 'متوسط عمر العطل المخفي (MTBF)'
                      : 'Hidden Failure MTBF'}
                  </span>
                  <span dir="ltr" className="font-mono">
                    {mtbfMonths} mo
                  </span>
                </div>
                <input
                  type="range"
                  min={24}
                  max={240}
                  step={12}
                  value={mtbfMonths}
                  onChange={(e) => setMtbfMonths(parseInt(e.target.value, 10))}
                  className="mt-1 w-full cursor-pointer accent-amber-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span>
                    {isAr ? 'فترة الاختبار (FFI)' : 'Test Interval (FFI)'}
                  </span>
                  <span dir="ltr" className="font-mono">
                    {fftInterval} {isAr ? 'شهر' : 'mo'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={24}
                  step={1}
                  value={fftInterval}
                  onChange={(e) => setFftInterval(parseInt(e.target.value, 10))}
                  className="mt-1 w-full cursor-pointer accent-emerald-700"
                />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded bg-slate-900 p-2 text-white">
                <div className="text-[10px] text-slate-300">
                  {isAr ? 'الجاهزية' : 'Availability'}
                </div>
                <div
                  dir="ltr"
                  className={`font-mono text-xs font-extrabold ${
                    availabilityPct >= 99
                      ? 'text-emerald-400'
                      : availabilityPct >= 97
                        ? 'text-amber-400'
                        : 'text-rose-400'
                  }`}
                >
                  {availabilityPct.toFixed(2)}%
                </div>
              </div>
              <div className="rounded bg-slate-900 p-2 text-white">
                <div className="text-[10px] text-slate-300">
                  {isAr ? 'عدم الجاهزية' : 'Unavail. (U)'}
                </div>
                <div dir="ltr" className="font-mono text-xs font-extrabold">
                  {(approxUnavailability * 100).toFixed(2)}%
                </div>
              </div>
              <div className="rounded bg-slate-900 p-2 text-white">
                <div className="text-[10px] text-slate-300">
                  {isAr ? 'FFI لـ 99%' : 'FFI for 99%'}
                </div>
                <div
                  dir="ltr"
                  className="font-mono text-xs font-extrabold text-sky-300"
                >
                  {recommendedFfi99.toFixed(1)} mo
                </div>
              </div>
            </div>

            <div
              dir="ltr"
              className="mt-2.5 rounded border border-slate-200 bg-slate-100 px-2.5 py-1.5 font-mono text-[10.5px] text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
            >
              U ≈ FFI / (2 × MTBF) = {fftInterval} / (2 × {mtbfMonths}) ={' '}
              {(approxUnavailability * 100).toFixed(2)}%
            </div>
          </div>
        </div>
      </div>

      {/* Live status footer */}
      <figcaption
        className={`border-t px-5 py-3 text-xs font-semibold leading-relaxed ${statusColor}`}
      >
        {statusText}
      </figcaption>
    </figure>
  );
}
