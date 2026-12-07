import { useState } from 'react';

interface GearboxDiagnosticVisualProps {
  lang?: 'ar' | 'en';
}

function createGearPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  teeth: number
) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.48;
    const a3 = a0 + step * 0.68;
    pts.push(
      `${i === 0 ? 'M' : 'L'} ${(cx + Math.cos(a0) * innerR).toFixed(1)} ${(cy + Math.sin(a0) * innerR).toFixed(1)}`
    );
    pts.push(
      `L ${(cx + Math.cos(a1) * outerR).toFixed(1)} ${(cy + Math.sin(a1) * outerR).toFixed(1)}`
    );
    pts.push(
      `L ${(cx + Math.cos(a2) * outerR).toFixed(1)} ${(cy + Math.sin(a2) * outerR).toFixed(1)}`
    );
    pts.push(
      `L ${(cx + Math.cos(a3) * innerR).toFixed(1)} ${(cy + Math.sin(a3) * innerR).toFixed(1)}`
    );
  }
  return pts.join(' ') + ' Z';
}

const BIG_GEAR = createGearPath(0, 0, 96, 79, 16);
const SMALL_GEAR = createGearPath(0, 0, 60, 46, 10);

export default function GearboxDiagnosticVisual({
  lang = 'ar',
}: GearboxDiagnosticVisualProps) {
  const [mode, setMode] = useState<'flir' | 'oil'>('flir');
  const isAr = lang === 'ar';
  const isEarly = mode === 'oil';

  return (
    <figure className="my-8 overflow-hidden border border-[#3A414E] bg-[#1C1F24] text-slate-100">
      {/* Top Diagnostic Lab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3A414E] bg-[#262B33] px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 ${isEarly ? 'bg-[#16A34A]' : 'bg-[#D4A037]'}`}
          />
          <span className="text-sm font-bold">
            {isAr
              ? 'معمل التشخيص التفاعلي — صندوق التروس GBX-201 (نقطة P مقابل نقطة F)'
              : 'Interactive Diagnostic Lab — Gearbox GBX-201 (Point P vs Point F)'}
          </span>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('flir')}
            className={`cursor-pointer border px-3 py-1.5 text-xs font-bold transition ${
              !isEarly
                ? 'border-[#DC2626] bg-[#DC2626] text-white'
                : 'border-[#3A414E] bg-[#101318] text-slate-400 hover:text-white'
            }`}
          >
            {isAr
              ? 'كشف متأخر: كاميرا FLIR (320,000 ج.م)'
              : 'Late: FLIR Thermal (320k EGP)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('oil')}
            className={`cursor-pointer border px-3 py-1.5 text-xs font-bold transition ${
              isEarly
                ? 'border-[#16A34A] bg-[#16A34A] text-white'
                : 'border-[#3A414E] bg-[#101318] text-slate-400 hover:text-white'
            }`}
          >
            {isAr
              ? 'كشف مبكر: مجهر الزيت + Ultrasound (12,000 ج.م)'
              : 'Early: Oil Lab + Ultrasound (12k EGP)'}
          </button>
        </div>
      </div>

      <div className="grid gap-5 p-5 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Cutaway 3D Counter-Rotating Gearbox SVG */}
        <div className="border border-[#3A414E] bg-[#101318] p-4">
          <div
            className="mb-2 flex justify-between font-mono text-xs text-slate-400"
            dir="ltr"
          >
            <span className="text-[#D4A037]">CUTAWAY GEARBOX 3D • 1.6:1</span>
            <span className={isEarly ? 'text-[#16A34A]' : 'text-[#DC2626]'}>
              {isEarly ? 'ULTRASOUND 38 dBμV' : 'FLIR MAX 108.0°C'}
            </span>
          </div>

          <svg
            width="100%"
            height="260"
            viewBox="0 0 520 320"
            style={{ direction: 'ltr' }}
          >
            <defs>
              <linearGradient
                id="webGearSteel"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="45%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <radialGradient id="webFlirSpot" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fcfdbf" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#fe9f6d" stopOpacity="0.8" />
                <stop offset="65%" stopColor="#de4968" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1b0c41" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="webIronbow" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#1b0c41" />
                <stop offset="30%" stopColor="#721f81" />
                <stop offset="65%" stopColor="#f1605d" />
                <stop offset="100%" stopColor="#fcfdbf" />
              </linearGradient>
            </defs>

            <rect
              x="20"
              y="18"
              width="430"
              height="284"
              rx="10"
              fill="#181c24"
              stroke="#475569"
              strokeWidth="2.5"
            />
            <rect
              x="32"
              y="30"
              width="406"
              height="260"
              rx="6"
              fill="#0b0e14"
            />
            <rect
              x="34"
              y="226"
              width="402"
              height="62"
              fill="rgba(212,160,55,0.28)"
            />

            {/* Big Driven Gear */}
            <g transform="translate(175, 162)">
              <g
                style={{
                  animation: `spin ${isEarly ? '12s' : '6s'} linear infinite`,
                }}
              >
                <path
                  d={BIG_GEAR}
                  fill="url(#webGearSteel)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="54"
                  fill="#171b24"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="18"
                  fill="#334155"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                />
              </g>
            </g>

            {/* Small Counter-Rotating Pinion */}
            <g transform="translate(316, 162)">
              <g
                style={{
                  animation: `spin ${isEarly ? '7.5s' : '3.75s'} linear infinite reverse`,
                }}
              >
                <path
                  d={SMALL_GEAR}
                  fill="url(#webGearSteel)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="26"
                  fill="#171b24"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="12"
                  fill="#334155"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                />
              </g>
            </g>

            {!isEarly ? (
              <g>
                <circle cx="258" cy="162" r="96" fill="url(#webFlirSpot)" />
                <rect
                  x="242"
                  y="102"
                  width="114"
                  height="26"
                  fill="rgba(16,19,24,0.9)"
                  stroke="#feaf77"
                  strokeWidth="1.2"
                />
                <text
                  x="299"
                  y="120"
                  textAnchor="middle"
                  fill="#fcfdbf"
                  fontSize="13"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  MAX 108.0°C
                </text>
                <rect
                  x="468"
                  y="34"
                  width="18"
                  height="252"
                  fill="url(#webIronbow)"
                  stroke="#475569"
                  strokeWidth="1.2"
                />
                <text
                  x="477"
                  y="26"
                  textAnchor="middle"
                  fill="#fcfdbf"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  115°
                </text>
                <text
                  x="477"
                  y="302"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  30°C
                </text>
              </g>
            ) : (
              <g>
                <circle
                  cx="258"
                  cy="162"
                  r="28"
                  fill="none"
                  stroke="#16A34A"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <rect x="176" y="42" width="166" height="26" fill="#16A34A" />
                <text
                  x="259"
                  y="59"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  ULTRASOUND: 38 dBμV
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Right Column: Oil Microscope / Impact Summary + KPIs */}
        <div className="flex flex-col justify-between gap-4">
          <div
            className={`border p-4 ${
              isEarly
                ? 'border-[#16A34A]/60 bg-[#16A34A]/10'
                : 'border-[#DC2626]/60 bg-[#DC2626]/10'
            }`}
          >
            <div className="font-mono text-xs font-bold text-slate-300">
              {isEarly
                ? '400x OIL LAB: Fe 18 ppm • POINT P'
                : 'POINT F COLLAPSE • 40x COST MULTIPLIER'}
            </div>
            <div className="mt-1 text-base font-bold text-white">
              {isAr
                ? isEarly
                  ? 'رصد برادة حديد مجهرية مبكراً ← تغيير محمل مخطط بتوفير 96%!'
                  : 'تجاهل الإنذار حتى السخونة والضجيج ← كسر الترس وتوقف 48 ساعة!'
                : isEarly
                  ? 'Microscopic iron wear caught early → Planned bearing swap (96% savings)!'
                  : 'Ignored until audible noise & 108°C → Gear tooth fracture & 48h line stoppage!'}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              {
                label: isAr ? 'تكلفة الإصلاح' : 'Repair Cost',
                val: isEarly
                  ? isAr
                    ? '12,000 ج.م'
                    : '12k EGP'
                  : isAr
                    ? '320,000 ج.م'
                    : '320k EGP',
                col: isEarly ? 'text-[#16A34A]' : 'text-[#DC2626]',
              },
              {
                label: isAr ? 'حرارة التلامس' : 'Mesh Temp',
                val: isEarly ? '58.4°C' : '108.0°C',
                col: isEarly ? 'text-[#16A34A]' : 'text-[#feaf77]',
              },
              {
                label: isAr ? 'توقف الإنتاج' : 'Downtime',
                val: isEarly
                  ? isAr
                    ? '0 ساعة'
                    : '0 hrs'
                  : isAr
                    ? '48 ساعة'
                    : '48 hrs',
                col: isEarly ? 'text-[#16A34A]' : 'text-[#DC2626]',
              },
            ].map((m) => (
              <div
                key={m.label}
                className="border border-[#3A414E] bg-[#262B33] p-3"
              >
                <div className="text-xs text-slate-400">{m.label}</div>
                <div className={`mt-1 font-mono text-base font-bold ${m.col}`}>
                  {m.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
