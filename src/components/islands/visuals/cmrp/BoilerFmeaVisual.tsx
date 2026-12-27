import { useId, useState } from 'react';

interface BoilerFmeaVisualProps {
  lang?: 'ar' | 'en';
}

export default function BoilerFmeaVisual({
  lang = 'ar',
}: BoilerFmeaVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [selectedCase, setSelectedCase] = useState<'valve' | 'leak'>('valve');
  const [boilerPressure, setBoilerPressure] = useState(21);
  const isAr = lang === 'ar';
  const isValve = selectedCase === 'valve';

  const vesselId = `${uid}-vessel`;
  const steamId = `${uid}-steam`;
  const metalId = `${uid}-metal`;
  const waterId = `${uid}-water`;
  const dangerGlowId = `${uid}-glow`;

  const overMAWP = boilerPressure > 20;
  const gaugeAngle = -115 + ((boilerPressure - 10) / 14) * 230;
  const dripY = 178 + (boilerPressure - 10) * 1.1;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Single-line learning objective banner */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: مقارنة التطور الفيزيائي لصمام أمان غلاية ملتصق (S=10) مقابل تسريب زيت خفيف (S=3) رغم انخفاض RPN الأول.'
          : 'Learning objective: Compare the physical failure progression of a seized boiler PSV (S=10) against a minor oil drip (S=3) despite its lower RPN.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Case selector + pressure slider */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCase('valve');
                setBoilerPressure(21);
              }}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
                isValve
                  ? 'border-rose-700 bg-rose-700 text-white shadow-sm'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr
                ? 'صمام أمان غلاية ملتصق (RPN = 60)'
                : 'Seized Boiler PSV (RPN = 60)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedCase('leak');
                setBoilerPressure(14);
              }}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
                !isValve
                  ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr
                ? 'تسريب جوان زيت خفيف (RPN = 180)'
                : 'Minor Oil Drip (RPN = 180)'}
            </button>
          </div>

          {isValve && (
            <div className="flex items-center gap-3 rounded-md border border-slate-300 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800">
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                {isAr ? 'ضغط البخار:' : 'Steam Pressure:'}
              </label>
              <input
                type="range"
                min={10}
                max={24}
                step={1}
                value={boilerPressure}
                onChange={(e) => setBoilerPressure(Number(e.target.value))}
                className="w-28 cursor-pointer accent-rose-600"
              />
              <span
                dir="ltr"
                className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${
                  overMAWP
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {boilerPressure} bar
              </span>
            </div>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* Drafting paper cutaway SVG */}
          <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-7">
            <svg
              viewBox="0 0 460 235"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label="Boiler safety valve seized versus minor oil gasket drip comparison"
            >
              <defs>
                <linearGradient id={vesselId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="30%" stopColor="#94a3b8" />
                  <stop offset="65%" stopColor="#cbd5e1" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id={metalId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="50%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id={waterId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id={steamId} x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop
                    offset="0%"
                    stopColor={overMAWP ? '#fb7185' : '#93c5fd'}
                    stopOpacity="0.45"
                  />
                  <stop
                    offset="100%"
                    stopColor={overMAWP ? '#e11d48' : '#cbd5e1'}
                    stopOpacity="0.15"
                  />
                </linearGradient>
                <radialGradient id={dangerGlowId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#e11d48" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
                </radialGradient>
              </defs>

              {isValve ? (
                <>
                  {overMAWP && (
                    <ellipse
                      cx="148"
                      cy="132"
                      rx="116"
                      ry="78"
                      fill={`url(#${dangerGlowId})`}
                    />
                  )}

                  {/* Ground shadow */}
                  <ellipse
                    cx="148"
                    cy="210"
                    rx="105"
                    ry="9"
                    fill="rgba(15,23,42,0.16)"
                  />

                  {/* Boiler shell */}
                  <rect
                    x="56"
                    y="72"
                    width="184"
                    height="132"
                    rx="22"
                    fill={`url(#${vesselId})`}
                    stroke={overMAWP ? '#be123c' : '#334155'}
                    strokeWidth={overMAWP ? '3.5' : '2'}
                  />
                  {/* Inner cavity */}
                  <rect
                    x="68"
                    y="84"
                    width="160"
                    height="108"
                    rx="14"
                    fill="#f8fafc"
                  />
                  {/* Steam zone */}
                  <rect
                    x="68"
                    y="84"
                    width="160"
                    height="56"
                    rx="14"
                    fill={`url(#${steamId})`}
                  />
                  {/* Water zone */}
                  <rect
                    x="68"
                    y="138"
                    width="160"
                    height="54"
                    rx="10"
                    fill={`url(#${waterId})`}
                  />
                  {/* Stress arcs if over MAWP */}
                  {overMAWP && (
                    <g stroke="#e11d48" strokeWidth="2.2" fill="none">
                      <path d="M 48 112 Q 40 132 48 152" />
                      <path d="M 248 112 Q 256 132 248 152" />
                    </g>
                  )}

                  {/* Seized PSV neck */}
                  <rect
                    x="130"
                    y="30"
                    width="36"
                    height="44"
                    rx="3"
                    fill={`url(#${metalId})`}
                    stroke="#334155"
                    strokeWidth="1.8"
                  />
                  {/* Stuck seat / scale bar */}
                  <rect
                    x="126"
                    y="48"
                    width="44"
                    height="9"
                    rx="2"
                    fill="#be123c"
                    stroke="#881337"
                    strokeWidth="1.2"
                  />
                  <text
                    x="148"
                    y="22"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#be123c"
                  >
                    PSV SEIZED (SCALE)
                  </text>

                  {/* Boiler labels */}
                  <text
                    x="148"
                    y="116"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill={overMAWP ? '#9f1239' : '#1e3a8a'}
                  >
                    {overMAWP ? 'OVERPRESSURE!' : 'STEAM SPACE'}
                  </text>
                  <text
                    x="148"
                    y="169"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    MAWP LIMIT: 20 bar
                  </text>

                  {/* Analog Pressure Gauge on right */}
                  <g>
                    <circle
                      cx="350"
                      cy="108"
                      r="50"
                      fill={`url(#${metalId})`}
                      stroke="#334155"
                      strokeWidth="2"
                    />
                    <circle cx="350" cy="108" r="42" fill="#0f172a" />
                    <path
                      d="M 318 128 A 36 36 0 1 1 382 128"
                      fill="none"
                      stroke="#334155"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 372 80 A 36 36 0 0 1 382 128"
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <g
                      transform={`rotate(${gaugeAngle.toFixed(1)} 350 108)`}
                      style={{
                        transition:
                          'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
                      }}
                    >
                      <line
                        x1="350"
                        y1="114"
                        x2="350"
                        y2="78"
                        stroke="#f8fafc"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </g>
                    <circle cx="350" cy="108" r="5" fill="#eab308" />
                    <text
                      x="350"
                      y="136"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="monospace"
                      fontWeight="800"
                      fill={overMAWP ? '#fda4af' : '#7dd3fc'}
                    >
                      {boilerPressure} bar
                    </text>
                  </g>

                  {/* Pipe from boiler to gauge */}
                  <path d="M 240 108 H 300" stroke="#475569" strokeWidth="6" />

                  {/* Status readout tag */}
                  <rect
                    x="284"
                    y="174"
                    width="132"
                    height="32"
                    rx="6"
                    fill="#0f172a"
                  />
                  <text
                    x="350"
                    y="194"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#fda4af"
                  >
                    RPN 60 • AP = H
                  </text>
                </>
              ) : (
                <>
                  {/* Ground shadow */}
                  <ellipse
                    cx="155"
                    cy="210"
                    rx="95"
                    ry="8"
                    fill="rgba(15,23,42,0.14)"
                  />

                  {/* Bearing lube housing */}
                  <rect
                    x="72"
                    y="72"
                    width="166"
                    height="98"
                    rx="10"
                    fill={`url(#${vesselId})`}
                    stroke="#334155"
                    strokeWidth="2"
                  />
                  <rect
                    x="86"
                    y="86"
                    width="138"
                    height="62"
                    rx="6"
                    fill="#e2e8f0"
                  />
                  <rect
                    x="86"
                    y="118"
                    width="138"
                    height="30"
                    rx="4"
                    fill="#f59e0b"
                    opacity="0.7"
                  />
                  <text
                    x="155"
                    y="108"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#334155"
                  >
                    LUBE SUMP (1 bar)
                  </text>
                  <text
                    x="155"
                    y="138"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#78350f"
                  >
                    OIL COVER GASKET
                  </text>

                  {/* Tiny oil drip into containment pan */}
                  <circle
                    cx="155"
                    cy={Math.min(194, dripY)}
                    r="4.5"
                    fill="#d97706"
                  />
                  <path
                    d="M 96 196 L 106 208 H 204 L 214 196 Z"
                    fill="#cbd5e1"
                    stroke="#475569"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="114"
                    y="200"
                    width="82"
                    height="6"
                    rx="3"
                    fill="#d97706"
                    opacity="0.75"
                  />

                  {/* Right summary box */}
                  <rect
                    x="278"
                    y="72"
                    width="144"
                    height="84"
                    rx="8"
                    fill="#ffffff"
                    stroke="#0d9488"
                    strokeWidth="2"
                  />
                  <text
                    x="350"
                    y="98"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#0f766e"
                  >
                    NO SAFETY THREAT
                  </text>
                  <text
                    x="350"
                    y="118"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fill="#334155"
                  >
                    S=3 O=10 D=6
                  </text>
                  <text
                    x="350"
                    y="138"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#475569"
                  >
                    Housekeeping only
                  </text>

                  <rect
                    x="284"
                    y="174"
                    width="132"
                    height="32"
                    rx="6"
                    fill="#0f172a"
                  />
                  <text
                    x="350"
                    y="194"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#5eead4"
                  >
                    RPN 180 • AP = L
                  </text>
                </>
              )}
            </svg>
          </div>

          {/* Right verdict column */}
          <div className="space-y-3 lg:col-span-5">
            <div
              className={`rounded-lg border-s-4 bg-white p-4 shadow-sm dark:bg-slate-800/85 ${
                isValve ? 'border-rose-600' : 'border-teal-600'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-extrabold ${
                    isValve
                      ? 'text-rose-700 dark:text-rose-400'
                      : 'text-teal-700 dark:text-teal-400'
                  }`}
                >
                  {isValve
                    ? isAr
                      ? 'أولوية سلامة مطلقة #1'
                      : 'Priority #1 — Life Safety'
                    : isAr
                      ? 'أولوية ثانوية مجدولة'
                      : 'Secondary — Scheduled Repair'}
                </span>
                <span
                  dir="ltr"
                  className="rounded bg-[#0f172a] px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                >
                  {isValve ? 'S=10 O=2 D=3' : 'S=3 O=10 D=6'}
                </span>
              </div>

              <p className="!mb-0 !mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {isValve
                  ? isAr
                    ? `عندما يلتصق صمام الأمان بسبب الترسبات الكلسية، يتصاعد الضغط الداخلي فوق حد التصميم (20 بار) بلا أي مخرج، فيحدث انفجار كارثي يهدد الأرواح. الرقم ${60} لا يُبرر أبداً تأجيله.`
                    : `When scale seizes the relief valve closed, steam pressure climbs past the 20 bar MAWP with no escape path, risking a lethal rupture. A score of 60 never justifies delay.`
                  : isAr
                    ? 'تسريب الزيت البسيط يتكرر كل أسبوع فيرفع O إلى 10 وRPN إلى 180، لكن طاقته الكامنة منخفضة (ضغط جوي، لا خطر حريق أو توقف)، فيُجدول في العمرة القادمة.'
                    : 'Frequent weeping pushes O to 10 and RPN to 180, yet energy is minimal (ambient pressure, no fire or shutdown risk), so it waits cleanly for the planned outage.'}
              </p>
            </div>

            <div className="rounded-lg border border-slate-300 bg-white/80 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
              <strong className="font-bold text-slate-900 dark:text-white">
                {isAr ? 'القاعدة الذهبية: ' : 'Golden Rule: '}
              </strong>
              {isAr
                ? 'لا تفرز جدول FMEA أبداً حسب أكبر رقم RPN؛ افرزه أولاً حسب أعلى شدة (9 أو 10) ثم تصنيف AP = H.'
                : 'Never sort an FMEA sheet by highest RPN alone; sort first by Severity 9–10 and AP = H.'}
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
