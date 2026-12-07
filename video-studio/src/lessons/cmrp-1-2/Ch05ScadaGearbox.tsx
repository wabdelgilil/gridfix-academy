import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

const LAB = {
  bench: '#1C1F24',
  steel: '#262B33',
  recess: '#101318',
  border: '#3A414E',
  brass: '#D4A037',
  text: '#F1F5F9',
  muted: '#94A3B8',
  emerald: '#16A34A',
  red: '#DC2626',
  blue: '#1482DB',
};

/** Generates crisp involute-style spur gear SVG path */
function createGearPath(cx: number, cy: number, outerR: number, innerR: number, teeth: number): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.48;
    const a3 = a0 + step * 0.68;
    pts.push(
      `${i === 0 ? 'M' : 'L'} ${(cx + Math.cos(a0) * innerR).toFixed(1)} ${(cy + Math.sin(a0) * innerR).toFixed(1)}`,
    );
    pts.push(`L ${(cx + Math.cos(a1) * outerR).toFixed(1)} ${(cy + Math.sin(a1) * outerR).toFixed(1)}`);
    pts.push(`L ${(cx + Math.cos(a2) * outerR).toFixed(1)} ${(cy + Math.sin(a2) * outerR).toFixed(1)}`);
    pts.push(`L ${(cx + Math.cos(a3) * innerR).toFixed(1)} ${(cy + Math.sin(a3) * innerR).toFixed(1)}`);
  }
  return pts.join(' ') + ' Z';
}

const BIG_GEAR_PATH = createGearPath(0, 0, 118, 98, 16);
const SMALL_GEAR_PATH = createGearPath(0, 0, 74, 57, 10);

export const Ch05ScadaGearbox: React.FC<{ subBeats?: Record<string, number> }> = ({ subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const pivotFrame = subBeats?.early ?? Math.floor(durationInFrames * 0.5);
  const isEarly = frame >= pivotFrame;
  const localPivot = Math.max(0, frame - pivotFrame);
  const enterS = spring({ frame, fps, config: SPRING_CRISP });

  // Exact counter-rotating meshing gear kinematics (16 teeth vs 10 teeth = 1.6x ratio!)
  const bigGearDeg = (frame * (isEarly ? 1.6 : 2.8)) % 360;
  const smallGearDeg = -(bigGearDeg * 1.6) + 18;

  // Thermal FLIR scan crosshair gentle drift
  const crosshairX = 290 + Math.sin(frame / 18) * 14;
  const crosshairY = 205 + Math.cos(frame / 14) * 10;

  // Oil microscope floating microscopic iron wear particles (Fe ppm)
  const particles = [
    { bx: 90, by: 115, r: 4.2, sx: 0.7, sy: 0.4 },
    { bx: 155, by: 90, r: 3.1, sx: -0.5, sy: 0.6 },
    { bx: 185, by: 155, r: 5.0, sx: 0.4, sy: -0.5 },
    { bx: 118, by: 175, r: 3.6, sx: -0.6, sy: -0.4 },
    { bx: 145, by: 135, r: 4.5, sx: 0.5, sy: 0.5 },
  ];

  const thermalPulse = 0.72 + Math.sin(frame / 6) * 0.22;
  const savingsPct = Math.round(
    interpolate(localPivot, [0, 45], [0, 96], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }),
  );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: LAB.bench,
        color: LAB.text,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        position: 'relative',
        backgroundImage: `
          linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '36px 36px',
      }}
    >
      {/* Workbench Steel Perimeter Frame */}
      <div
        style={{
          position: 'absolute',
          inset: 30,
          border: `1.5px solid ${LAB.border}`,
          display: 'flex',
          flexDirection: 'column',
          opacity: enterS,
        }}
      >
        {/* Diagnostic Workshop Header Bar */}
        <div
          style={{
            height: 62,
            borderBottom: `1.5px solid ${LAB.border}`,
            backgroundColor: LAB.steel,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 26px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 12, height: 12, backgroundColor: isEarly ? LAB.emerald : LAB.brass }} />
            <span style={{ fontSize: 19, fontWeight: 700 }}>
              {isEarly
                ? 'معمل تحليل الزيوت والموجات فوق الصوتية — الرصد المبكر عند النقطة P'
                : 'ورشة الفحص بالكاميرا الحرارية (FLIR) — تشخيص الانهيار عند النقطة F'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: 22, fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, direction: 'ltr' }}>
            <span style={{ color: LAB.brass }}>DIAGNOSTIC LAB // GBX-201</span>
            <span style={{ color: isEarly ? LAB.emerald : LAB.red }}>
              {isEarly ? 'LENS: OIL MICROSCOPE + ULTRASOUND' : 'LENS: FLIR IRONBOW THERMAL'}
            </span>
            <span style={{ color: LAB.muted }}>SHEET 05 / 07</span>
          </div>
        </div>

        {/* Main Diagnostic Split Stage */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 24, padding: 26 }}>
          {/* Right Column (RTL): Live 3D Cutaway Interlocking Gearbox Assembly */}
          <div
            style={{
              backgroundColor: LAB.recess,
              border: `1.5px solid ${LAB.border}`,
              padding: '22px 26px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 20, fontWeight: 700 }}>
                مقطع داخلي حي لصندوق التروس (Cutaway Gearbox 3D)
              </span>
              <span style={{ fontFamily: IBM_MONO, fontSize: 14, color: LAB.brass, fontWeight: 700 }}>
                RATIO 1.6:1 • MESH CONTACT
              </span>
            </div>

            <svg width="100%" height="490" viewBox="0 0 640 440" style={{ direction: 'ltr' }}>
              <defs>
                {/* Machined Steel Gear Gradient */}
                <linearGradient id="gearMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="40%" stopColor="#64748b" />
                  <stop offset="85%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                {/* Cast-Iron Gearbox Sump Housing */}
                <linearGradient id="sumpHousing" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2a303c" />
                  <stop offset="100%" stopColor="#141820" />
                </linearGradient>
                {/* Authentic FLIR Ironbow Hotspot Radial Gradient */}
                <radialGradient id="flirHotspot" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fcfdbf" stopOpacity="0.95" />
                  <stop offset="28%" stopColor="#fe9f6d" stopOpacity="0.85" />
                  <stop offset="58%" stopColor="#de4968" stopOpacity="0.55" />
                  <stop offset="82%" stopColor="#51127c" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#1b0c41" stopOpacity="0" />
                </radialGradient>
                {/* Ironbow Color Legend Bar */}
                <linearGradient id="ironbowBar" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#1b0c41" />
                  <stop offset="25%" stopColor="#721f81" />
                  <stop offset="55%" stopColor="#f1605d" />
                  <stop offset="82%" stopColor="#feaf77" />
                  <stop offset="100%" stopColor="#fcfdbf" />
                </linearGradient>
                {/* Golden Lubricating Oil Bath */}
                <linearGradient id="oilBath" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(212, 160, 55, 0.32)" />
                  <stop offset="100%" stopColor="rgba(161, 98, 7, 0.55)" />
                </linearGradient>
              </defs>

              {/* Cutaway Gearbox Cast-Iron Frame */}
              <rect x="34" y="34" width="520" height="360" rx="14" fill="url(#sumpHousing)" stroke="#475569" strokeWidth="3" />
              <rect x="52" y="52" width="484" height="324" rx="8" fill="#0b0e14" stroke="#1e293b" strokeWidth="2" />

              {/* Oil Sump Level at Bottom of Gearbox */}
              <rect x="54" y="294" width="480" height="80" fill="url(#oilBath)" />
              <text x="72" y="358" fill={LAB.brass} fontSize="13" fontFamily={IBM_MONO} fontWeight="700">
                LUBE OIL SUMP (ISO VG 220)
              </text>

              {/* Big Driven Spur Gear (Left-Center) */}
              <g transform={`translate(210, 215) rotate(${bigGearDeg})`}>
                <path d={BIG_GEAR_PATH} fill="url(#gearMetal)" stroke="#0f172a" strokeWidth="2.5" />
                <circle cx="0" cy="0" r="68" fill="#171b24" stroke="#64748b" strokeWidth="2" />
                {[0, 90, 180, 270].map((a) => (
                  <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 44} cy={Math.sin((a * Math.PI) / 180) * 44} r="13" fill="#0b0e14" stroke="#475569" strokeWidth="1.5" />
                ))}
                <circle cx="0" cy="0" r="22" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
                <rect x="-6" y="-22" width="12" height="10" fill={LAB.brass} />
              </g>

              {/* Small Drive Pinion Gear (Meshing Right-Center!) */}
              <g transform={`translate(384, 215) rotate(${smallGearDeg})`}>
                <path d={SMALL_GEAR_PATH} fill="url(#gearMetal)" stroke="#0f172a" strokeWidth="2.5" />
                <circle cx="0" cy="0" r="34" fill="#171b24" stroke="#64748b" strokeWidth="2" />
                <circle cx="0" cy="0" r="16" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
                <rect x="-4" y="-16" width="8" height="8" fill={LAB.brass} />
              </g>

              {/* PHASE 1 OVERLAY: Live FLIR Thermal Hotspot & Crosshair at Mesh Contact! */}
              {!isEarly && (
                <g>
                  <circle cx="312" cy="215" r="128" fill="url(#flirHotspot)" opacity={thermalPulse} />
                  {/* Thermal Reticle Crosshair */}
                  <g stroke="#fcfdbf" strokeWidth="1.8">
                    <line x1={crosshairX - 24} y1={crosshairY} x2={crosshairX - 8} y2={crosshairY} />
                    <line x1={crosshairX + 8} y1={crosshairY} x2={crosshairX + 24} y2={crosshairY} />
                    <line x1={crosshairX} y1={crosshairY - 24} x2={crosshairX} y2={crosshairY - 8} />
                    <line x1={crosshairX} y1={crosshairY + 8} x2={crosshairX} y2={crosshairY + 24} />
                    <circle cx={crosshairX} cy={crosshairY} r="5" fill="none" />
                  </g>
                  <rect x={crosshairX + 18} y={crosshairY - 40} width="126" height="32" fill="rgba(16,19,24,0.9)" stroke="#feaf77" strokeWidth="1.5" />
                  <text x={crosshairX + 81} y={crosshairY - 19} textAnchor="middle" fill="#fcfdbf" fontSize="16" fontFamily={IBM_MONO} fontWeight="700">
                    MAX 108.0°C
                  </text>

                  {/* FLIR Ironbow Vertical Temperature Scale */}
                  <rect x="574" y="64" width="22" height="295" fill="url(#ironbowBar)" stroke="#475569" strokeWidth="1.5" />
                  <text x="585" y="54" textAnchor="middle" fill="#fcfdbf" fontSize="13" fontFamily={IBM_MONO} fontWeight="700">115°</text>
                  <text x="585" y="378" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily={IBM_MONO} fontWeight="700">30°C</text>
                </g>
              )}

              {/* PHASE 2 OVERLAY: Ultrasonic Probe & Oil Sampling Port Highlight */}
              {isEarly && (
                <g>
                  <circle cx="312" cy="215" r="34" fill="none" stroke={LAB.emerald} strokeWidth="2.5" strokeDasharray="6 4" />
                  <line x1="312" y1="180" x2="312" y2="90" stroke={LAB.emerald} strokeWidth="2" />
                  <rect x="218" y="62" width="188" height="32" fill={LAB.emerald} />
                  <text x="312" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontFamily={IBM_MONO} fontWeight="700">
                    ULTRASOUND: 38 dBμV
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Left Column (RTL): Lab Inspection Lens + Maintenance Work Order Comparison */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
            {/* Top Diagnostic Instrument Card */}
            <div
              style={{
                backgroundColor: LAB.steel,
                border: `1.5px solid ${isEarly ? LAB.emerald : LAB.red}`,
                padding: '22px 26px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 13, fontWeight: 700, color: isEarly ? LAB.emerald : LAB.red }}>
                  {isEarly ? 'WORK ORDER: PLANNED CBM INTERVENTION' : 'WORK ORDER: EMERGENCY BREAKDOWN'}
                </div>
                <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>
                  {isEarly ? 'كشف مبكر عند النقطة P (توفير 96%)' : 'تجاهل الإنذار حتى النقطة F (كارثة 40x)'}
                </div>
              </div>
              <div style={{ textAlign: 'left', fontFamily: IBM_MONO, direction: 'ltr' }}>
                <div style={{ fontSize: 13, color: LAB.muted }}>TOTAL COST</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: isEarly ? LAB.emerald : LAB.red }}>
                  {isEarly ? '12,000 EGP' : '320,000 EGP'}
                </div>
              </div>
            </div>

            {/* Center Visual Viewport: Oil Lab Microscope (Phase 2) OR Breakdown Impact Ticket (Phase 1) */}
            <div
              style={{
                flex: 1,
                backgroundColor: LAB.recess,
                border: `1.5px solid ${LAB.border}`,
                padding: '20px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 24,
              }}
            >
              {isEarly ? (
                <>
                  {/* Circular Brass-Rimmed Oil Microscope Lens */}
                  <svg width="240" height="240" viewBox="0 0 260 260" style={{ direction: 'ltr', flexShrink: 0 }}>
                    <defs>
                      <radialGradient id="oilLens" cx="45%" cy="40%" r="60%">
                        <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
                        <stop offset="70%" stopColor="#a16207" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#422006" stopOpacity="0.95" />
                      </radialGradient>
                    </defs>
                    <circle cx="130" cy="130" r="118" fill="#1e2430" stroke={LAB.brass} strokeWidth="6" />
                    <circle cx="130" cy="130" r="106" fill="url(#oilLens)" />
                    {/* Microscope Grid Crosshairs */}
                    <line x1="24" y1="130" x2="236" y2="130" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                    <line x1="130" y1="24" x2="130" y2="236" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                    {/* Animated Floating Microscopic Iron Wear Debris */}
                    {particles.map((p, idx) => (
                      <circle
                        key={idx}
                        cx={p.bx + Math.sin(frame / 16 + idx) * 14 * p.sx}
                        cy={p.by + Math.cos(frame / 14 + idx) * 12 * p.sy}
                        r={p.r}
                        fill="#f8fafc"
                        stroke="#0f172a"
                        strokeWidth="1"
                      />
                    ))}
                    <text x="130" y="218" textAnchor="middle" fill="#fef08a" fontSize="13" fontFamily={IBM_MONO} fontWeight="700">
                      400x OIL LAB: Fe 18 ppm
                    </text>
                  </svg>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: LAB.emerald }}>
                      مختبر تحليل الزيت رصد البرادة مبكراً
                    </div>
                    <div style={{ fontSize: 19, color: LAB.muted, lineHeight: 1.55 }}>
                      تم رصد جزيئات حديد مجهرية قبل تآكل أسنان التروس بأربعة أسابيع، فتم طلب المحمل وتغييره في توقف مخطط.
                    </div>
                    <div style={{ fontFamily: IBM_MONO, fontSize: 38, fontWeight: 700, color: LAB.brass }}>
                      SAVINGS: {savingsPct}%
                    </div>
                  </div>
                </>
              ) : (
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: LAB.red }}>
                    FLIR THERMAL DIAGNOSTIC REPORT // CRITICAL HOTSPOT
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 700, lineHeight: 1.5 }}>
                    ارتفاع حرارة التروس إلى <span style={{ fontFamily: IBM_MONO, color: '#feaf77' }}>108.0°C</span> مع اهتزاز <span style={{ fontFamily: IBM_MONO, color: LAB.red }}>9.8 mm/s</span> أدى لكسر السن وتوقف خط الإنتاج بالكامل.
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <div style={{ backgroundColor: LAB.steel, border: `1px solid ${LAB.border}`, padding: '14px 16px' }}>
                      <div style={{ fontSize: 14, color: LAB.muted }}>مدة التوقف الاضطراري</div>
                      <div style={{ fontFamily: IBM_MONO, fontSize: 26, fontWeight: 700, color: LAB.red, marginTop: 4 }}>48 HOURS</div>
                    </div>
                    <div style={{ backgroundColor: LAB.steel, border: `1px solid ${LAB.border}`, padding: '14px 16px' }}>
                      <div style={{ fontSize: 14, color: LAB.muted }}>مضاعف الخسارة الفعلية</div>
                      <div style={{ fontFamily: IBM_MONO, fontSize: 26, fontWeight: 700, color: LAB.brass, marginTop: 4 }}>40x COST</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom 3 Workshop Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
              {[
                { label: 'حرارة التلامس', val: isEarly ? '58.4°C' : '108.0°C', col: isEarly ? LAB.emerald : '#feaf77' },
                { label: 'مستوى الاهتزاز', val: isEarly ? '2.1 mm/s' : '9.8 mm/s', col: isEarly ? LAB.blue : LAB.red },
                { label: 'سلامة الأصل', val: isEarly ? '95%' : '28%', col: isEarly ? LAB.emerald : LAB.red },
              ].map((m) => (
                <div key={m.label} style={{ backgroundColor: LAB.steel, border: `1px solid ${LAB.border}`, padding: '14px 16px' }}>
                  <div style={{ fontSize: 14, color: LAB.muted }}>{m.label}</div>
                  <div style={{ fontFamily: IBM_MONO, fontSize: 24, fontWeight: 700, color: m.col, marginTop: 4 }}>{m.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
