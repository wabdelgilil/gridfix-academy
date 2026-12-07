import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont as loadIbmArabic } from '@remotion/google-fonts/IBMPlexSansArabic';
import { loadFont as loadIbmMono } from '@remotion/google-fonts/IBMPlexMono';

const { fontFamily: IBM_ARABIC } = loadIbmArabic('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['arabic', 'latin'],
});

const { fontFamily: IBM_MONO } = loadIbmMono('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

const LIGHT = {
  paper: '#F5F3EC',
  paperGrid: 'rgba(15, 23, 42, 0.055)',
  ink: '#0F172A',
  inkMuted: '#475569',
  rule: 'rgba(15, 23, 42, 0.18)',
  brandBlue: '#1482DB',
  redline: '#D9480F',
  surface: '#ECE9DF',
};

const SCADA = {
  bg: '#111317',
  panel: '#171A21',
  grid: 'rgba(226, 232, 240, 0.06)',
  border: '#2A303C',
  text: '#F1F5F9',
  muted: '#94A3B8',
  brandBlue: '#1482DB',
  amber: '#EAB308',
  emerald: '#16A34A',
  red: '#DC2626',
};

const EditorialLightScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const titleSpring = spring({ frame, fps, config: { damping: 20, stiffness: 120 } });
  const curveAProg = interpolate(frame, [28, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const curveFProg = interpolate(frame, [80, 150], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const counter89 = Math.round(
    interpolate(frame, [16, 68], [0, 89], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    }),
  );

  const PATH_LEN = 900;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT.paper,
        color: LIGHT.ink,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        backgroundImage: `
          linear-gradient(to right, ${LIGHT.paperGrid} 1px, transparent 1px),
          linear-gradient(to bottom, ${LIGHT.paperGrid} 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
      }}
    >
      {/* Architectural Sheet Frame */}
      <div
        style={{
          position: 'absolute',
          inset: 32,
          border: `1.5px solid ${LIGHT.rule}`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Engineering Title Block */}
        <div
          style={{
            height: 64,
            borderBottom: `1.5px solid ${LIGHT.rule}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 28px',
            backgroundColor: LIGHT.surface,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 14,
                height: 14,
                backgroundColor: LIGHT.brandBlue,
              }}
            />
            <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: 0.2 }}>
              أكاديمية GridFix الهندسية
            </span>
            <span style={{ color: LIGHT.rule }}>|</span>
            <span style={{ fontSize: 18, fontWeight: 500, color: LIGHT.inkMuted }}>
              المسار المفاهيمي — أنماط الأعطال ونظرية التقادم
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              fontFamily: IBM_MONO,
              fontSize: 15,
              fontWeight: 700,
              color: LIGHT.inkMuted,
              direction: 'ltr',
            }}
          >
            <span>FIG 1.1</span>
            <span>NOWLAN &amp; HEAP (1978)</span>
            <span style={{ color: LIGHT.brandBlue }}>SHEET 01 / 02</span>
          </div>
        </div>

        {/* Main Drafting Split Stage */}
        <div style={{ flex: 1, display: 'flex' }}>
          {/* Right Column (RTL): Editorial Typography & Hero Stat */}
          <div
            style={{
              width: '41%',
              borderLeft: `1.5px solid ${LIGHT.rule}`,
              padding: '44px 42px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: IBM_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: LIGHT.brandBlue,
                  letterSpacing: 1.4,
                  marginBottom: 14,
                  opacity: titleSpring,
                }}
              >
                01 // EDITORIAL CONCEPT SHEET
              </div>

              <h1
                style={{
                  margin: 0,
                  fontSize: 54,
                  fontWeight: 700,
                  lineHeight: 1.24,
                  transform: `translateY(${interpolate(titleSpring, [0, 1], [24, 0])}px)`,
                  opacity: titleSpring,
                }}
              >
                لماذا تفشل الصيانة
                <br />
                بالتقويم الزمني؟
              </h1>

              <div
                style={{
                  marginTop: 22,
                  height: 4,
                  width: `${interpolate(titleSpring, [0, 1], [0, 140])}px`,
                  backgroundColor: LIGHT.redline,
                }}
              />

              <p
                style={{
                  marginTop: 28,
                  fontSize: 25,
                  lineHeight: 1.65,
                  color: LIGHT.inkMuted,
                  fontWeight: 500,
                  opacity: interpolate(frame, [16, 40], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                أثبتت قياسات الطيران الصناعي أن الغالبية الساحقة من أعطال المعدات المعقدة لا ترتبط بتقدم العمر التشغيلي.
              </p>
            </div>

            {/* Typographic Poster Metric Block (No Rounded AI Cards!) */}
            <div
              style={{
                borderTop: `2px solid ${LIGHT.ink}`,
                paddingTop: 26,
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: IBM_MONO,
                    fontSize: 112,
                    fontWeight: 700,
                    lineHeight: 0.92,
                    color: LIGHT.redline,
                    letterSpacing: -3,
                  }}
                >
                  {counter89}%
                </div>
                <div style={{ fontSize: 23, fontWeight: 700, marginTop: 12 }}>
                  أعطال عشوائية غير مرتبطة بالعمر
                </div>
              </div>
              <div
                style={{
                  textAlign: 'left',
                  fontFamily: IBM_MONO,
                  fontSize: 18,
                  color: LIGHT.inkMuted,
                  direction: 'ltr',
                }}
              >
                <div>AGE-RELATED</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: LIGHT.brandBlue }}>11%</div>
              </div>
            </div>
          </div>

          {/* Left Column (RTL): Clean Architectural Technical Plot */}
          <div
            style={{
              flex: 1,
              padding: '38px 46px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700 }}>
                مقارنة معدل الفشل الشرطي <span style={{ fontFamily: IBM_MONO, color: LIGHT.brandBlue }}>λ(t)</span>
              </div>
              <div style={{ display: 'flex', gap: 24, fontSize: 18, fontWeight: 600 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 22, height: 4, background: LIGHT.brandBlue, display: 'inline-block' }} />
                  النمط A: حوض الاستحمام (4%)
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 22, height: 4, background: LIGHT.redline, display: 'inline-block' }} />
                  النمط F: وفيات الرضع (68%)
                </span>
              </div>
            </div>

            <svg width="100%" height="580" viewBox="0 0 940 540">
              {/* Fine Technical Grid */}
              {[80, 160, 240, 320, 400].map((y) => (
                <line
                  key={y}
                  x1="90"
                  y1={y}
                  x2="890"
                  y2={y}
                  stroke="rgba(15, 23, 42, 0.11)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
              ))}

              {/* Subtle Hatched Danger Zone for Infant Mortality */}
              {curveFProg > 0.15 && (
                <rect
                  x="92"
                  y="52"
                  width="210"
                  height="408"
                  fill="rgba(217, 72, 15, 0.08)"
                  opacity={curveFProg}
                />
              )}

              {/* Solid Ink Coordinate Axes */}
              <line x1="90" y1="460" x2="895" y2="460" stroke={LIGHT.ink} strokeWidth="2.5" />
              <line x1="90" y1="460" x2="90" y2="46" stroke={LIGHT.ink} strokeWidth="2.5" />

              {/* Axis Tick Marks */}
              {[220, 380, 540, 700, 860].map((x) => (
                <line key={x} x1={x} y1="460" x2={x} y2="470" stroke={LIGHT.ink} strokeWidth="2" />
              ))}

              {/* Axis Labels */}
              <text
                x="490"
                y="512"
                textAnchor="middle"
                fill={LIGHT.inkMuted}
                fontSize="20"
                fontWeight="600"
              >
                العمر التشغيلي للمعدة — OPERATING AGE (t)
              </text>
              <text
                x="42"
                y="260"
                textAnchor="middle"
                fill={LIGHT.ink}
                fontSize="20"
                fontFamily={IBM_MONO}
                fontWeight="700"
                transform="rotate(-90 42 260)"
              >
                CONDITIONAL PROBABILITY λ(t)
              </text>

              {/* Curve A: Bathtub (Brand Blue, sharp crisp stroke) */}
              <path
                d="M 102 150 C 145 340, 230 355, 340 355 L 650 355 C 750 355, 810 280, 870 95"
                fill="none"
                stroke={LIGHT.brandBlue}
                strokeWidth="4.5"
                strokeLinecap="square"
                strokeDasharray={PATH_LEN}
                strokeDashoffset={PATH_LEN * (1 - curveAProg)}
              />

              {/* Curve A Technical Leader Callout */}
              {curveAProg > 0.78 && (
                <g opacity={interpolate(curveAProg, [0.78, 1], [0, 1])}>
                  <polyline
                    points="828,175 765,115 620,115"
                    fill="none"
                    stroke={LIGHT.brandBlue}
                    strokeWidth="2"
                  />
                  <circle cx="828" cy="175" r="5" fill={LIGHT.brandBlue} />
                  <rect x="575" y="74" width="215" height="36" fill={LIGHT.paper} stroke={LIGHT.brandBlue} strokeWidth="1.5" />
                  <text x="682" y="98" textAnchor="middle" fill={LIGHT.brandBlue} fontSize="18" fontWeight="700">
                    Pattern A — 4% فقط
                  </text>
                </g>
              )}

              {/* Curve F: Infant Mortality (Engineering Redline) */}
              <path
                d="M 102 74 C 150 265, 230 295, 360 295 L 870 295"
                fill="none"
                stroke={LIGHT.redline}
                strokeWidth="5.5"
                strokeLinecap="square"
                strokeDasharray={PATH_LEN}
                strokeDashoffset={PATH_LEN * (1 - curveFProg)}
              />

              {/* Curve F Technical Leader Callout */}
              {curveFProg > 0.45 && (
                <g opacity={interpolate(curveFProg, [0.45, 0.8], [0, 1])}>
                  <polyline
                    points="146,188 210,118 485,118"
                    fill="none"
                    stroke={LIGHT.redline}
                    strokeWidth="2"
                  />
                  <circle cx="146" cy="188" r="6" fill={LIGHT.redline} />
                  <rect x="210" y="68" width="290" height="44" fill={LIGHT.redline} />
                  <text x="355" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700">
                    Pattern F: وفيات الرضع (68%)
                  </text>
                </g>
              )}
            </svg>

            {/* Bottom Technical Footnote */}
            <div
              style={{
                borderTop: `1px solid ${LIGHT.rule}`,
                paddingTop: 14,
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 17,
                color: LIGHT.inkMuted,
                fontWeight: 500,
              }}
            >
              <span>القاعدة الهندسية: التفكيك المجدول يعيد المعدة إلى ذروة «وفيات الرضع»</span>
              <span style={{ fontFamily: IBM_MONO, fontSize: 15 }}>REF: SMRP PILLAR 3 • RCM II</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ScadaDarkScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = Math.max(0, frame - 225);
  const enterSpring = spring({ frame: localFrame, fps, config: { damping: 22, stiffness: 120 } });

  const impellerDeg = (localFrame * 6) % 360;
  const gaugeVal = interpolate(localFrame, [15, 95], [48, 96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const needleAngle = interpolate(gaugeVal, [0, 100], [-110, 110]);

  const rmsVal = (2.1 + Math.sin(localFrame / 9) * 0.25).toFixed(2);
  const tempVal = (61.4 + Math.cos(localFrame / 14) * 0.6).toFixed(1);

  const wavePoints = Array.from({ length: 68 }, (_, i) => {
    const x = i * 10;
    const t = localFrame * 0.28 + i * 0.42;
    const y = 78 + Math.sin(t) * 26 + Math.sin(t * 2.7) * 11 + Math.cos(t * 5.1) * 4;
    return `${x},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SCADA.bg,
        color: SCADA.text,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        backgroundImage: `
          linear-gradient(to right, ${SCADA.grid} 1px, transparent 1px),
          linear-gradient(to bottom, ${SCADA.grid} 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 32,
          border: `1.5px solid ${SCADA.border}`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Industrial SCADA Bar (Matte, Crisp, Zero Glow) */}
        <div
          style={{
            height: 64,
            borderBottom: `1.5px solid ${SCADA.border}`,
            backgroundColor: SCADA.panel,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 28px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 12, height: 12, backgroundColor: SCADA.emerald }} />
            <span style={{ fontSize: 20, fontWeight: 700 }}>
              وضع غرفة التحكم والميدان — المراقبة المشروطة بالحالة (CBM)
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              gap: 24,
              fontFamily: IBM_MONO,
              fontSize: 15,
              fontWeight: 700,
              color: SCADA.muted,
              direction: 'ltr',
            }}
          >
            <span>UNIT: PUMP-P104</span>
            <span style={{ color: SCADA.emerald }}>STATUS: ISO ZONE A</span>
            <span style={{ color: SCADA.amber }}>SHEET 02 / 02</span>
          </div>
        </div>

        {/* Main SCADA Telemetry Grid */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1.15fr 1fr',
            gap: 24,
            padding: 28,
            opacity: enterSpring,
          }}
        >
          {/* Right Panel (RTL): Oscilloscope & Digital Readouts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div
              style={{
                backgroundColor: SCADA.panel,
                border: `1.5px solid ${SCADA.border}`,
                padding: '24px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: IBM_MONO, fontSize: 14, color: SCADA.brandBlue, fontWeight: 700 }}>
                    02 // LIVE FIELD TELEMETRY
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4 }}>
                    بدل التفكيك العشوائي: قِس حالة المعدة وهي تعمل
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: IBM_MONO,
                    fontSize: 15,
                    fontWeight: 700,
                    padding: '6px 12px',
                    backgroundColor: 'rgba(22, 163, 74, 0.16)',
                    border: `1px solid ${SCADA.emerald}`,
                    color: SCADA.emerald,
                  }}
                >
                  CBM ACTIVE
                </div>
              </div>
            </div>

            {/* Precision Vibration Oscilloscope */}
            <div
              style={{
                flex: 1,
                backgroundColor: '#0C0E12',
                border: `1.5px solid ${SCADA.border}`,
                padding: '22px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 20, fontWeight: 700 }}>طيف الاهتزازات اللحظي (Vibration Velocity)</span>
                <span style={{ fontFamily: IBM_MONO, fontSize: 16, color: SCADA.amber, fontWeight: 700 }}>
                  {rmsVal} mm/s RMS
                </span>
              </div>

              <svg width="100%" height="160" viewBox="0 0 670 160" style={{ direction: 'ltr' }}>
                {[32, 80, 128].map((y) => (
                  <line key={y} x1="0" y1={y} x2="670" y2={y} stroke="#1F2430" strokeWidth="1" />
                ))}
                {/* ISO Warning Threshold Line */}
                <line x1="0" y1="26" x2="670" y2="26" stroke={SCADA.red} strokeWidth="1.5" strokeDasharray="6 6" />
                <text x="12" y="20" textAnchor="start" fill={SCADA.red} fontSize="13" fontFamily={IBM_MONO}>
                  ALARM LIMIT: 4.5 mm/s
                </text>
                <polyline
                  fill="none"
                  stroke={SCADA.brandBlue}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                  points={wavePoints}
                />
              </svg>

              {/* 3 Industrial Instrument KPIs */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                {[
                  { label: 'حرارة المحمل', val: `${tempVal}°C`, color: SCADA.text },
                  { label: 'سرعة الاهتزاز', val: `${rmsVal} mm/s`, color: SCADA.amber },
                  { label: 'توصية النظام', val: 'لا تفك المعدة', color: SCADA.emerald },
                ].map((m) => (
                  <div
                    key={m.label}
                    style={{
                      backgroundColor: SCADA.panel,
                      border: `1px solid ${SCADA.border}`,
                      padding: '14px 16px',
                    }}
                  >
                    <div style={{ fontSize: 15, color: SCADA.muted }}>{m.label}</div>
                    <div
                      style={{
                        fontFamily: m.val.includes('°') || m.val.includes('mm') ? IBM_MONO : IBM_ARABIC,
                        fontSize: 24,
                        fontWeight: 700,
                        color: m.color,
                        marginTop: 6,
                      }}
                    >
                      {m.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Left Panel (RTL): Tactile 3D Machined Pump + 3D Steel-Bezel Analog Gauge */}
          <div
            style={{
              backgroundColor: SCADA.panel,
              border: `1.5px solid ${SCADA.border}`,
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 20, fontWeight: 700 }}>طلمبة التغذية الرئيسية P-104</span>
              <span style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.muted }}>1480 RPM</span>
            </div>

            {/* Tactile 3D Machined Centrifugal Pump Assembly */}
            <svg width="390" height="350" viewBox="0 0 390 350" style={{ direction: 'ltr' }}>
              <defs>
                {/* Cast-iron / Machined Steel Outer Casing Gradient */}
                <linearGradient id="casingMetal" x1="15%" y1="10%" x2="85%" y2="90%">
                  <stop offset="0%" stopColor="#4b5563" />
                  <stop offset="35%" stopColor="#262c36" />
                  <stop offset="75%" stopColor="#151921" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                {/* Industrial Blue Enamel Bevel */}
                <linearGradient id="enamelBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="30%" stopColor="#1482DB" />
                  <stop offset="80%" stopColor="#08467d" />
                  <stop offset="100%" stopColor="#042442" />
                </linearGradient>
                {/* Recessed Chamber Cavity */}
                <radialGradient id="chamberDepth" cx="42%" cy="38%" r="60%">
                  <stop offset="0%" stopColor="#1e2430" />
                  <stop offset="65%" stopColor="#0d1017" />
                  <stop offset="100%" stopColor="#05070a" />
                </radialGradient>
                {/* Brushed Steel Impeller Blade */}
                <linearGradient id="bladeMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="45%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                {/* Machined Brass Hub Cap */}
                <radialGradient id="brassHub" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="45%" stopColor="#eab308" />
                  <stop offset="100%" stopColor="#854d0e" />
                </radialGradient>
                {/* Metallic Discharge Pipe */}
                <linearGradient id="pipeCyl" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="32%" stopColor="#64748b" />
                  <stop offset="52%" stopColor="#94a3b8" />
                  <stop offset="82%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <filter id="softCast" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#000000" floodOpacity="0.65" />
                </filter>
              </defs>

              {/* Soft Floor Contact Shadow */}
              <ellipse cx="185" cy="322" rx="125" ry="14" fill="rgba(0,0,0,0.55)" />

              {/* Machined Steel Mounting Baseplate & Feet */}
              <path d="M 92 278 L 122 278 L 114 316 L 78 316 Z" fill="url(#casingMetal)" stroke="#0f172a" strokeWidth="1.5" />
              <path d="M 278 278 L 248 278 L 256 316 L 292 316 Z" fill="url(#casingMetal)" stroke="#0f172a" strokeWidth="1.5" />
              <rect x="64" y="312" width="242" height="12" rx="2" fill="url(#casingMetal)" stroke="#475569" strokeWidth="1" />

              {/* Vertical Discharge Pipe with 3D Cylindrical Shading + Flange */}
              <rect x="158" y="22" width="54" height="62" fill="url(#pipeCyl)" stroke="#0f172a" strokeWidth="1.5" />
              <rect x="142" y="16" width="86" height="13" rx="2" fill="url(#pipeCyl)" stroke="#64748b" strokeWidth="1" />
              {/* Subtle Upward Flow Chevron Indicators inside Pipe */}
              {[0, 1].map((i) => {
                const y = 66 - ((localFrame * 1.4 + i * 22) % 36);
                return (
                  <path
                    key={i}
                    d={`M 178 ${y} L 185 ${y - 7} L 192 ${y}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                );
              })}

              {/* Main 3D Cast-Iron Volute Housing */}
              <g filter="url(#softCast)">
                <circle cx="185" cy="182" r="126" fill="url(#casingMetal)" stroke="#64748b" strokeWidth="1.5" />
                {/* Industrial Enamel Machined Bevel Ring */}
                <circle cx="185" cy="182" r="110" fill="url(#enamelBlue)" stroke="#0f172a" strokeWidth="2" />
                {/* Inner Recessed Bolt Ring */}
                <circle cx="185" cy="182" r="96" fill="url(#casingMetal)" stroke="#0f172a" strokeWidth="2" />
                {/* 8 Recessed Hex Flange Bolts */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const bx = 185 + Math.cos(rad) * 118;
                  const by = 182 + Math.sin(rad) * 118;
                  return (
                    <g key={deg}>
                      <circle cx={bx} cy={by} r="6.5" fill="#0f172a" />
                      <circle cx={bx - 0.8} cy={by - 0.8} r="4.5" fill="url(#bladeMetal)" />
                    </g>
                  );
                })}
              </g>

              {/* Recessed Impeller Chamber */}
              <circle cx="185" cy="182" r="88" fill="url(#chamberDepth)" stroke="#020617" strokeWidth="3" />
              {/* Top-left Specular Rim Highlight */}
              <path
                d="M 110 135 A 88 88 0 0 1 240 112"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="2"
              />

              {/* Rotating 3D Shaded Metallic Impeller */}
              <g transform={`rotate(${impellerDeg} 185 182)`}>
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <g key={a} transform={`rotate(${a} 185 182)`}>
                    {/* Blade Shadow */}
                    <path
                      d="M 188 186 Q 214 146 258 140"
                      fill="none"
                      stroke="rgba(0,0,0,0.65)"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                    {/* Machined Metallic Blade */}
                    <path
                      d="M 185 182 Q 212 142 256 136"
                      fill="none"
                      stroke="url(#bladeMetal)"
                      strokeWidth="7.5"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
                {/* Center Shaft Hub + Machined Brass Nut */}
                <circle cx="185" cy="182" r="26" fill="url(#casingMetal)" stroke="#94a3b8" strokeWidth="2" />
                <circle cx="185" cy="182" r="14" fill="url(#brassHub)" stroke="#713f12" strokeWidth="1.5" />
                <circle cx="181" cy="178" r="3.5" fill="rgba(255,255,255,0.75)" />
              </g>

              {/* 3D Bolted Accelerometer Sensor Probe on Upper Right */}
              <g transform="translate(278, 102) rotate(-32)">
                <rect x="0" y="0" width="28" height="16" rx="2" fill="url(#brassHub)" stroke="#422006" strokeWidth="1.2" />
                <rect x="28" y="3" width="12" height="10" fill="url(#bladeMetal)" />
              </g>
              <line x1="306" y1="88" x2="342" y2="62" stroke={SCADA.amber} strokeWidth="1.8" />
              <text x="382" y="54" textAnchor="end" fill={SCADA.amber} fontSize="14" fontFamily={IBM_MONO} fontWeight="700">
                SENSOR #1
              </text>
            </svg>

            {/* 3D Brushed-Steel Bezel Analog Reliability Gauge */}
            <div
              style={{
                width: '100%',
                borderTop: `1.5px solid ${SCADA.border}`,
                paddingTop: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: 17, color: SCADA.muted }}>مؤشر الموثوقية التشغيلية</div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 700, color: SCADA.emerald }}>
                  {Math.round(gaugeVal)}%
                </div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 13, color: SCADA.muted }}>
                  RELIABILITY INDEX
                </div>
              </div>

              <svg width="210" height="156" viewBox="0 0 210 156" style={{ direction: 'ltr' }}>
                <defs>
                  <linearGradient id="steelBezel" x1="12%" y1="8%" x2="88%" y2="92%">
                    <stop offset="0%" stopColor="#e2e8f0" />
                    <stop offset="28%" stopColor="#64748b" />
                    <stop offset="68%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#94a3b8" />
                  </linearGradient>
                  <radialGradient id="dialFace" cx="45%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#1e232d" />
                    <stop offset="100%" stopColor="#090b0f" />
                  </radialGradient>
                  <linearGradient id="glassGloss" x1="0%" y1="0%" x2="60%" y2="80%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                    <stop offset="45%" stopColor="rgba(255,255,255,0.03)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                  </linearGradient>
                </defs>

                {/* Outer Machined Steel Bezel Ring */}
                <circle cx="105" cy="96" r="74" fill="url(#steelBezel)" stroke="#0f172a" strokeWidth="1.5" />
                {/* Inner Bevel Recess */}
                <circle cx="105" cy="96" r="64" fill="url(#dialFace)" stroke="#020617" strokeWidth="2.5" />

                {/* Colored Physical Scale Zones (Red -> Amber -> Emerald) */}
                <path d="M 55 124 A 56 56 0 0 1 68 54" fill="none" stroke="#991b1b" strokeWidth="7" />
                <path d="M 68 54 A 56 56 0 0 1 132 47" fill="none" stroke="#b45309" strokeWidth="7" />
                <path d="M 132 47 A 56 56 0 0 1 155 124" fill="none" stroke={SCADA.emerald} strokeWidth="7" />

                {/* Precision Radial Tick Marks */}
                {Array.from({ length: 19 }, (_, idx) => {
                  const deg = -110 + idx * (220 / 18);
                  const rad = ((deg - 90) * Math.PI) / 180;
                  const isMajor = idx % 3 === 0;
                  const r1 = isMajor ? 45 : 49;
                  const r2 = 57;
                  return (
                    <line
                      key={idx}
                      x1={105 + Math.cos(rad) * r1}
                      y1={96 + Math.sin(rad) * r1}
                      x2={105 + Math.cos(rad) * r2}
                      y2={96 + Math.sin(rad) * r2}
                      stroke={isMajor ? '#e2e8f0' : '#64748b'}
                      strokeWidth={isMajor ? 2 : 1.1}
                    />
                  );
                })}

                {/* Needle Cast Shadow on Dial */}
                <g transform={`translate(2, 4) rotate(${needleAngle} 105 96)`}>
                  <polygon points="103,96 107,96 105,42" fill="rgba(0,0,0,0.6)" />
                </g>

                {/* Machined Tapered Instrument Needle */}
                <g transform={`rotate(${needleAngle} 105 96)`}>
                  <polygon points="102.5,104 107.5,104 105,40" fill="#f8fafc" />
                  <polygon points="104,40 106,40 105,54" fill={SCADA.red} />
                </g>

                {/* Brushed Brass Center Pivot Cap */}
                <circle cx="105" cy="96" r="10" fill="url(#brassHub)" stroke="#422006" strokeWidth="1.5" />
                <circle cx="102" cy="93" r="2.5" fill="rgba(255,255,255,0.75)" />

                {/* Subtle Curved Glass Specular Reflection */}
                <path
                  d="M 48 86 A 60 60 0 0 1 154 62 Q 105 82 48 86 Z"
                  fill="url(#glassGloss)"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const GridFixBrandDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Sharp architectural shutter wipe from Light Editorial (0..225) to Matte SCADA Dark (225..450)
  const wipePct = interpolate(frame, [212, 236], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const progressPct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <EditorialLightScene frame={frame} fps={fps} />

      {/* Mechanical Wipe Layer revealing Matte SCADA Dark */}
      {wipePct > 0 && (
        <AbsoluteFill
          style={{
            clipPath: `inset(0 ${100 - wipePct}% 0 0)`,
          }}
        >
          <ScadaDarkScene frame={frame} fps={fps} />
        </AbsoluteFill>
      )}

      {/* Clean Precision Bottom Progress Hairline */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: 'rgba(15, 23, 42, 0.12)',
          zIndex: 40,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            backgroundColor: wipePct > 50 ? SCADA.amber : LIGHT.brandBlue,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
