import { useState } from 'react';

interface PumpCaseStudyVisualProps {
  lang?: 'ar' | 'en';
}

export default function PumpCaseStudyVisual({
  lang = 'ar',
}: PumpCaseStudyVisualProps) {
  const [mode, setMode] = useState<'fault' | 'cbm'>('fault');
  const isAr = lang === 'ar';
  const isCbm = mode === 'cbm';

  const gaugeVal = isCbm ? 96 : 54;
  const needleAngle = -110 + (gaugeVal / 100) * 220;

  const ringTop = isCbm ? '#38bdf8' : '#f87171';
  const ringMid = isCbm ? '#1482DB' : '#dc2626';
  const ringDark = isCbm ? '#08467d' : '#7f1d1d';

  const wavePoints = Array.from({ length: 48 }, (_, i) => {
    const x = i * 10;
    const amp = isCbm ? 14 : 38;
    const y = 62 + Math.sin(i * 0.55) * amp + Math.sin(i * 1.45) * (amp * 0.35);
    return `${x},${Math.max(10, Math.min(114, y)).toFixed(1)}`;
  }).join(' ');

  return (
    <figure className="my-8 overflow-hidden border border-[#2A303C] bg-[#111317] text-slate-100">
      {/* Top Matte SCADA Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A303C] bg-[#171A21] px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 ${isCbm ? 'bg-[#16A34A]' : 'bg-[#DC2626]'}`}
          />
          <span className="text-sm font-bold">
            {isAr
              ? 'غرفة التحكم التفاعلية — دراسة حالة الطلمبة P-104'
              : 'Interactive Field SCADA — Boiler Feed Pump P-104'}
          </span>
        </div>

        {/* Toggle Switch */}
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('fault')}
            className={`cursor-pointer border px-3 py-1.5 text-xs font-bold transition ${
              !isCbm
                ? 'border-[#DC2626] bg-[#DC2626] text-white'
                : 'border-[#2A303C] bg-[#0C0E12] text-slate-400 hover:text-white'
            }`}
          >
            {isAr
              ? 'قبل CBM: عمرة زمنية (185,000 ج.م)'
              : 'Before CBM: Overhaul (185k EGP)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('cbm')}
            className={`cursor-pointer border px-3 py-1.5 text-xs font-bold transition ${
              isCbm
                ? 'border-[#16A34A] bg-[#16A34A] text-white'
                : 'border-[#2A303C] bg-[#0C0E12] text-slate-400 hover:text-white'
            }`}
          >
            {isAr
              ? 'بعد CBM: مراقبة بالحالة (14,000 ج.م)'
              : 'After CBM: Monitoring (14k EGP)'}
          </button>
        </div>
      </div>

      {/* Main SCADA Body */}
      <div className="grid gap-5 p-5 lg:grid-cols-[290px_1fr]">
        {/* 3D Machined Pump + 3D Steel-Bezel Gauge Column */}
        <div className="flex flex-col items-center justify-between gap-4 border border-[#2A303C] bg-[#171A21] p-4">
          <div
            className="flex w-full justify-between font-mono text-xs text-slate-400"
            dir="ltr"
          >
            <span>PUMP P-104</span>
            <span className={isCbm ? 'text-[#16A34A]' : 'text-[#DC2626]'}>
              {isCbm ? 'ISO ZONE A' : 'ALARM: FAULT'}
            </span>
          </div>

          {/* 3D Machined Centrifugal Pump SVG */}
          <svg
            width="230"
            height="205"
            viewBox="0 0 390 350"
            style={{ direction: 'ltr' }}
            aria-label="3D Machined Centrifugal Pump P-104"
          >
            <defs>
              <linearGradient
                id="webCasing"
                x1="15%"
                y1="10%"
                x2="85%"
                y2="90%"
              >
                <stop offset="0%" stopColor="#4b5563" />
                <stop offset="40%" stopColor="#262c36" />
                <stop offset="100%" stopColor="#151921" />
              </linearGradient>
              <linearGradient
                id={`webEnamel-${mode}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={ringTop} />
                <stop offset="35%" stopColor={ringMid} />
                <stop offset="100%" stopColor={ringDark} />
              </linearGradient>
              <radialGradient id="webChamber" cx="42%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#1e2430" />
                <stop offset="100%" stopColor="#05070a" />
              </radialGradient>
              <linearGradient id="webBlade" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <radialGradient id="webBrass" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#854d0e" />
              </radialGradient>
              <linearGradient id="webPipe" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            <ellipse
              cx="185"
              cy="322"
              rx="122"
              ry="13"
              fill="rgba(0,0,0,0.5)"
            />
            <path
              d="M 92 278 L 122 278 L 114 316 L 78 316 Z"
              fill="url(#webCasing)"
            />
            <path
              d="M 278 278 L 248 278 L 256 316 L 292 316 Z"
              fill="url(#webCasing)"
            />
            <rect
              x="64"
              y="312"
              width="242"
              height="12"
              rx="2"
              fill="url(#webCasing)"
            />

            <rect x="158" y="22" width="54" height="62" fill="url(#webPipe)" />
            <rect
              x="142"
              y="16"
              width="86"
              height="13"
              rx="2"
              fill="url(#webPipe)"
            />

            <circle
              cx="185"
              cy="182"
              r="126"
              fill="url(#webCasing)"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <circle
              cx="185"
              cy="182"
              r="110"
              fill={`url(#webEnamel-${mode})`}
              stroke="#0f172a"
              strokeWidth="2"
            />
            <circle
              cx="185"
              cy="182"
              r="96"
              fill="url(#webCasing)"
              stroke="#0f172a"
              strokeWidth="2"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={185 + Math.cos(rad) * 118}
                  cy={182 + Math.sin(rad) * 118}
                  r="5"
                  fill="url(#webBlade)"
                />
              );
            })}

            <circle
              cx="185"
              cy="182"
              r="88"
              fill="url(#webChamber)"
              stroke="#020617"
              strokeWidth="3"
            />

            {/* Smooth CSS Rotating Metallic Impeller */}
            <g
              style={{
                transformOrigin: '185px 182px',
                transformBox: 'view-box',
                animation: `spin ${isCbm ? '3.5s' : '1.4s'} linear infinite`,
              }}
            >
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <path
                  key={a}
                  d="M 185 182 Q 212 142 256 136"
                  fill="none"
                  stroke="url(#webBlade)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  transform={`rotate(${a} 185 182)`}
                />
              ))}
              <circle
                cx="185"
                cy="182"
                r="24"
                fill="url(#webCasing)"
                stroke="#94a3b8"
                strokeWidth="2"
              />
              <circle cx="185" cy="182" r="13" fill="url(#webBrass)" />
            </g>

            {/* Bolted Sensor Probe */}
            <g transform="translate(278, 102) rotate(-32)">
              <rect
                x="0"
                y="0"
                width="28"
                height="16"
                rx="2"
                fill="url(#webBrass)"
              />
            </g>
          </svg>

          {/* 3D Brushed-Steel Bezel Reliability Gauge */}
          <div className="flex w-full items-center justify-between border-t border-[#2A303C] pt-3">
            <div>
              <div className="text-xs text-slate-400">
                {isAr ? 'مؤشر الموثوقية' : 'Reliability Index'}
              </div>
              <div
                className={`font-mono text-3xl font-bold ${isCbm ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}
              >
                {gaugeVal}%
              </div>
            </div>
            <svg
              width="118"
              height="98"
              viewBox="0 0 210 176"
              style={{ direction: 'ltr' }}
            >
              <defs>
                <linearGradient
                  id="webBezel"
                  x1="12%"
                  y1="8%"
                  x2="88%"
                  y2="92%"
                >
                  <stop offset="0%" stopColor="#e2e8f0" />
                  <stop offset="40%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <radialGradient id="webDial" cx="45%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#1e232d" />
                  <stop offset="100%" stopColor="#090b0f" />
                </radialGradient>
              </defs>
              <circle cx="105" cy="96" r="74" fill="url(#webBezel)" />
              <circle cx="105" cy="96" r="64" fill="url(#webDial)" />
              <path
                d="M 55 124 A 56 56 0 0 1 68 54"
                fill="none"
                stroke="#991b1b"
                strokeWidth="8"
              />
              <path
                d="M 68 54 A 56 56 0 0 1 132 47"
                fill="none"
                stroke="#b45309"
                strokeWidth="8"
              />
              <path
                d="M 132 47 A 56 56 0 0 1 155 124"
                fill="none"
                stroke="#16A34A"
                strokeWidth="8"
              />
              <g
                style={{
                  transformOrigin: '105px 96px',
                  transformBox: 'view-box',
                  transform: `rotate(${needleAngle}deg)`,
                  transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <polygon points="102,104 108,104 105,40" fill="#f8fafc" />
              </g>
              <circle cx="105" cy="96" r="10" fill="url(#webBrass)" />
            </svg>
          </div>
        </div>

        {/* Right Column: Live Vibration Waveform + Telemetry KPIs */}
        <div className="flex flex-col justify-between gap-4">
          <div
            className={`border p-4 ${
              isCbm
                ? 'border-[#16A34A]/60 bg-[#16A34A]/10'
                : 'border-[#DC2626]/60 bg-[#DC2626]/10'
            }`}
          >
            <div className="font-mono text-xs font-bold tracking-wide text-slate-300">
              {isCbm
                ? 'CONDITION-BASED MONITORING (CBM)'
                : 'TIME-BASED OVERHAUL // MAINTENANCE-INDUCED FAILURE'}
            </div>
            <div className="mt-1 text-base font-bold text-white">
              {isAr
                ? isCbm
                  ? 'القرار الهندسي: لا تفك المعدة — توفير 92% من التكلفة السنوية'
                  : 'فك طلمبة سليمة بالتقويم الزمني ← خطأ محاذاة 0.35mm وانهيار محمل بعد 11 يوماً!'
                : isCbm
                  ? 'Engineering Decision: Do not dismantle — 92% annual cost savings'
                  : 'Calendar overhaul on a healthy pump → 0.35mm misalignment & bearing failure in 11 days!'}
            </div>
          </div>

          {/* Vibration Oscilloscope */}
          <div className="border border-[#2A303C] bg-[#0C0E12] p-4">
            <div className="mb-2 flex items-center justify-between text-xs font-bold">
              <span className="text-slate-300">
                {isAr
                  ? 'طيف سرعة الاهتزاز (ISO 10816)'
                  : 'Vibration Velocity (ISO 10816)'}
              </span>
              <span
                className={`font-mono ${isCbm ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}
              >
                {isCbm ? '2.2 mm/s RMS' : '6.4 mm/s RMS'}
              </span>
            </div>
            <svg
              width="100%"
              height="115"
              viewBox="0 0 470 124"
              style={{ direction: 'ltr' }}
            >
              <line
                x1="0"
                y1="26"
                x2="470"
                y2="26"
                stroke="#DC2626"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <text
                x="8"
                y="19"
                fill="#DC2626"
                fontSize="11"
                fontFamily="monospace"
              >
                ISO ALARM LIMIT: 4.5 mm/s
              </text>
              <polyline
                fill="none"
                stroke={isCbm ? '#1482DB' : '#DC2626'}
                strokeWidth="2.5"
                points={wavePoints}
              />
            </svg>
          </div>

          {/* 3 Telemetry Readout Tiles */}
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                label: isAr ? 'التكلفة السنوية' : 'Annual Cost',
                val: isCbm
                  ? isAr
                    ? '14,000 ج.م'
                    : '14k EGP'
                  : isAr
                    ? '185,000 ج.م'
                    : '185k EGP',
                col: isCbm ? 'text-[#16A34A]' : 'text-[#DC2626]',
              },
              {
                label: isAr ? 'حرارة المحمل' : 'Bearing Temp',
                val: isCbm ? '60.8°C' : '94.2°C',
                col: isCbm ? 'text-slate-100' : 'text-[#EAB308]',
              },
              {
                label: isAr ? 'ساعات التوقف' : 'Downtime',
                val: isCbm
                  ? isAr
                    ? '0 ساعة'
                    : '0 hrs'
                  : isAr
                    ? '36 ساعة'
                    : '36 hrs',
                col: isCbm ? 'text-[#16A34A]' : 'text-[#DC2626]',
              },
            ].map((tile) => (
              <div
                key={tile.label}
                className="border border-[#2A303C] bg-[#171A21] p-3"
              >
                <div className="text-xs text-slate-400">{tile.label}</div>
                <div
                  className={`mt-1 font-mono text-base font-bold ${tile.col}`}
                >
                  {tile.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
