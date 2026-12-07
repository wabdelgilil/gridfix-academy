import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

export const Ch02NowlanAndLambda: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Exact Whisper-aligned timestamps for all 3 acts
  const act2Start = subBeats?.act2 ?? Math.floor(durationInFrames * 0.33);
  const act3Start = subBeats?.act3 ?? Math.floor(durationInFrames * 0.64);
  const activeAct = frame < act2Start ? 1 : frame < act3Start ? 2 : 3;

  // Act 1: Myth vs Reality animated graph (0% .. 33%)
  const act1Local = frame;
  const mythProg = interpolate(act1Local, [20, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const realityProg = interpolate(act1Local, [160, 320], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const act1S = spring({ frame: act1Local, fps, config: SPRING_CRISP });

  // Act 2: 1978 FAA Aviation Fleet Blueprint Scan (33% .. 64%)
  const act2Local = Math.max(0, frame - act2Start);
  const act2S = spring({ frame: act2Local, fps, config: SPRING_CRISP });
  const scanX = interpolate((act2Local * 4.5) % 680, [0, 680], [60, 740]);
  const compCount = Math.round(
    interpolate(act2Local, [15, 110], [0, 10000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }),
  );

  // Act 3: Visual Proof of Conditional Probability λ(t) = f(t) / R(t) (64% .. 100%)
  const act3Local = Math.max(0, frame - act3Start);
  const act3S = spring({ frame: act3Local, fps, config: SPRING_CRISP });
  const timeScannerX = interpolate(act3Local, [40, 260], [180, 580], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const survivalPct = Math.round(interpolate(timeScannerX, [180, 580], [92, 54]));

  const PATH_LEN = 1100;

  return (
    <EditorialSheet
      courseCode="CMRP 1.1"
      chapterTitle="دراسة نولان وهيب والاحتمالية الشرطية λ(t)"
      figureCode={`FIG 1.1.${activeAct}`}
      sheetLabel="SHEET 02 / 07"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '26px 46px',
          gap: 20,
        }}
      >
        {/* Top 3-Act Chapter Progress Indicator */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
          {[
            { num: '01', label: 'الافتراض القديم مقابل صدمة الواقع (قبل 1978)' },
            { num: '02', label: 'دراسة الطيران الفيدرالي FAA — نولان وهيب (1978)' },
            { num: '03', label: 'التفسير البصري للاحتمالية الشرطية λ(t)' },
          ].map((step, i) => {
            const isNow = activeAct === i + 1;
            return (
              <div
                key={step.num}
                style={{
                  borderTop: `${isNow ? 4 : 1.5}px solid ${isNow ? EDITORIAL.brandBlue : EDITORIAL.rule}`,
                  paddingTop: 10,
                  opacity: isNow ? 1 : 0.45,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.brandBlue }}>
                  {step.num}
                </span>
                <span style={{ fontSize: 17, fontWeight: isNow ? 700 : 500 }}>{step.label}</span>
              </div>
            );
          })}
        </div>

        {/* FULL-STAGE VISUAL ACT 1: Myth vs Reality Live Graph */}
        {activeAct === 1 && (
          <div style={{ flex: 1, display: 'flex', gap: 36, opacity: act1S }}>
            <div
              style={{
                width: '38%',
                borderLeft: `1.5px solid ${EDITORIAL.rule}`,
                paddingLeft: 30,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.inkMuted }}>
                  PRE-1978 // THE PARADOX
                </div>
                <h2 style={{ margin: '10px 0 0', fontSize: 44, fontWeight: 700, lineHeight: 1.25 }}>
                  الافتراض القديم:
                  <br />
                  «التقادم الحتمي»
                </h2>
                <p style={{ marginTop: 20, fontSize: 23, color: EDITORIAL.inkMuted, lineHeight: 1.6 }}>
                  اعتقد المهندسون أن زيادة العمرات الوقائية المجدولة ستخفض الأعطال تلقائياً...
                </p>
              </div>

              <div
                style={{
                  borderRight: `5px solid ${EDITORIAL.redline}`,
                  backgroundColor: EDITORIAL.redlineSoft,
                  padding: '20px 24px',
                  opacity: interpolate(act1Local, [150, 185], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 700, color: EDITORIAL.redline }}>
                  المفاجأة الميدانية الصادمة:
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, marginTop: 6, lineHeight: 1.45 }}>
                  كلما زادت العمرات الوقائية... ارتفعت الأعطال والتوقفات المفاجئة!
                </div>
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${EDITORIAL.rule}`,
                padding: '24px 30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 22, fontWeight: 700 }}>
                  العلاقة بين تكرار العمرات الوقائية ومعدل الأعطال المفاجئة
                </span>
                <div style={{ display: 'flex', gap: 20, fontSize: 16, fontWeight: 700 }}>
                  <span style={{ color: EDITORIAL.brandBlue }}>--- المتوقع نظرياً</span>
                  <span style={{ color: EDITORIAL.redline }}>─── الواقع الفعلي</span>
                </div>
              </div>

              <svg width="100%" height="520" viewBox="0 0 920 480" style={{ direction: 'ltr' }}>
                {[90, 175, 260, 345].map((y) => (
                  <line key={y} x1="90" y1={y} x2="870" y2={y} stroke="rgba(15,23,42,0.09)" strokeDasharray="4 6" />
                ))}
                <line x1="90" y1="415" x2="880" y2="415" stroke={EDITORIAL.ink} strokeWidth="2.5" />
                <line x1="90" y1="415" x2="90" y2="45" stroke={EDITORIAL.ink} strokeWidth="2.5" />

                <text x="485" y="462" textAnchor="middle" fill={EDITORIAL.inkMuted} fontSize="18" fontFamily={IBM_MONO} fontWeight="700">
                  FREQUENCY OF SCHEDULED OVERHAULS →
                </text>
                <text
                  x="38"
                  y="230"
                  textAnchor="middle"
                  fill={EDITORIAL.ink}
                  fontSize="18"
                  fontFamily={IBM_MONO}
                  fontWeight="700"
                  transform="rotate(-90 38 230)"
                >
                  UNPLANNED FAILURES
                </text>

                {/* Assumed Myth Curve (Going Down) */}
                <path
                  d="M 110 130 Q 420 260 850 375"
                  fill="none"
                  stroke={EDITORIAL.brandBlue}
                  strokeWidth="4.5"
                  strokeDasharray="12 10"
                  opacity={mythProg}
                />
                {mythProg > 0.7 && (
                  <text x="640" y="340" fill={EDITORIAL.brandBlue} fontSize="18" fontWeight="700">
                    الافتراض النظري: أعطال أقل
                  </text>
                )}

                {/* Actual Field Reality Curve (Spiking UP with every overhaul!) */}
                <path
                  d="M 110 340 L 230 330 L 270 210 L 350 285 L 430 160 L 520 235 L 620 115 L 720 185 L 850 75"
                  fill="none"
                  stroke={EDITORIAL.redline}
                  strokeWidth="5.5"
                  strokeDasharray={PATH_LEN}
                  strokeDashoffset={PATH_LEN * (1 - realityProg)}
                />
                {realityProg > 0.75 && (
                  <g opacity={interpolate(realityProg, [0.75, 1], [0, 1])}>
                    <rect x="545" y="55" width="295" height="44" fill={EDITORIAL.redline} />
                    <text x="692" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="700">
                      الواقع: كل عمرة تُدخل أعطالاً جديدة!
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>
        )}

        {/* FULL-STAGE VISUAL ACT 2: 1978 FAA Aircraft Fleet Blueprint Scan */}
        {activeAct === 2 && (
          <div style={{ flex: 1, display: 'flex', gap: 36, opacity: act2S }}>
            <div
              style={{
                width: '38%',
                borderLeft: `1.5px solid ${EDITORIAL.rule}`,
                paddingLeft: 30,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.brandBlue }}>
                  1978 // UNITED AIRLINES &amp; US FAA
                </div>
                <h2 style={{ margin: '10px 0 0', fontSize: 42, fontWeight: 700, lineHeight: 1.25 }}>
                  ثورة ستانلي نولان
                  <br />
                  وتوماس هيب
                </h2>
                <p style={{ marginTop: 18, fontSize: 22, color: EDITORIAL.inkMuted, lineHeight: 1.65 }}>
                  كلّفت إدارة الطيران الفيدرالية الأمريكية العالمَين بتحليل سجلات آلاف المكونات الميكانيكية والإلكترونية في أساطيل الطائرات التجارية.
                </p>
              </div>

              <div style={{ borderTop: `2.5px solid ${EDITORIAL.ink}`, paddingTop: 22 }}>
                <div style={{ fontFamily: IBM_MONO, fontSize: 78, fontWeight: 700, color: EDITORIAL.brandBlue, lineHeight: 1 }}>
                  +{compCount.toLocaleString('en-US')}
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, marginTop: 8 }}>
                  مكوّن ونظام طيران تم تحليل سلوك أعطاله بدقة إحصائية
                </div>
              </div>
            </div>

            {/* Technical Aircraft Cutaway Schematic with Live Vertical Scanner */}
            <div
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${EDITORIAL.rule}`,
                padding: '24px 30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, direction: 'ltr' }}>
                <span style={{ color: EDITORIAL.brandBlue }}>FLEET TELEMETRY AUDIT // BOEING 747 / DC-10</span>
                <span style={{ color: EDITORIAL.inkMuted }}>RELIABILITY-CENTERED MAINTENANCE (RCM)</span>
              </div>

              <svg width="100%" height="500" viewBox="0 0 840 440" style={{ direction: 'ltr' }}>
                {/* Technical Blueprint Aircraft Top-View Vector */}
                <g stroke={EDITORIAL.ink} strokeWidth="2.2" fill="rgba(20, 130, 219, 0.05)">
                  {/* Fuselage */}
                  <path d="M 110 220 C 110 190, 190 185, 250 185 L 660 185 C 710 185, 745 205, 760 220 C 745 235, 710 255, 660 255 L 250 255 C 190 255, 110 250, 110 220 Z" />
                  {/* Main Swept Wings */}
                  <path d="M 330 185 L 480 42 L 540 42 L 455 185 Z" />
                  <path d="M 330 255 L 480 398 L 540 398 L 455 255 Z" />
                  {/* Tail Stabilizers */}
                  <path d="M 640 185 L 725 112 L 765 112 L 705 185 Z" />
                  <path d="M 640 255 L 725 328 L 765 328 L 705 255 Z" />
                </g>

                {/* Twin Turbofan Engine Pods */}
                {[118, 302].map((ey, i) => (
                  <rect key={i} x="365" y={ey} width="76" height="24" rx="4" fill={EDITORIAL.surface} stroke={EDITORIAL.brandBlue} strokeWidth="2.5" />
                ))}

                {/* Subsystem Diagnostic Callout Nodes */}
                {[
                  { x: 195, y: 220, label: 'AVIONICS (RANDOM)', lx: 120, ly: 95, col: EDITORIAL.redline },
                  { x: 403, y: 130, label: 'TURBOFAN ENGINE', lx: 340, ly: 32, col: EDITORIAL.brandBlue },
                  { x: 520, y: 220, label: 'HYDRAULICS (INFANT MORTALITY)', lx: 560, ly: 82, col: EDITORIAL.redline },
                  { x: 403, y: 314, label: 'LANDING GEAR / TIRES (AGE)', lx: 190, ly: 392, col: EDITORIAL.emerald },
                ].map((n) => {
                  const isScanned = Math.abs(scanX - n.x) < 120;
                  return (
                    <g key={n.label}>
                      <line x1={n.x} y1={n.y} x2={n.lx} y2={n.ly} stroke={n.col} strokeWidth="1.5" strokeDasharray="4 4" />
                      <circle cx={n.x} cy={n.y} r={isScanned ? 11 : 7} fill={n.col} opacity={isScanned ? 1 : 0.75} />
                      <rect x={n.lx - 10} y={n.ly - 16} width={n.label.length * 9 + 18} height="26" fill={EDITORIAL.paper} stroke={n.col} strokeWidth="1.5" />
                      <text x={n.lx} y={n.ly + 2} fill={n.col} fontSize="13" fontFamily={IBM_MONO} fontWeight="700">
                        {n.label}
                      </text>
                    </g>
                  );
                })}

                {/* Live Moving Diagnostic Scan Beam */}
                <line x1={scanX} y1="20" x2={scanX} y2="420" stroke={EDITORIAL.brandBlue} strokeWidth="2" opacity="0.65" />
                <rect x={scanX - 24} y="20" width="24" height="400" fill="rgba(20, 130, 219, 0.08)" />
              </svg>
            </div>
          </div>
        )}

        {/* FULL-STAGE VISUAL ACT 3: Live Visual Proof of λ(t) = f(t) / R(t) */}
        {activeAct === 3 && (
          <div style={{ flex: 1, display: 'flex', gap: 36, opacity: act3S }}>
            <div
              style={{
                width: '44%',
                borderLeft: `1.5px solid ${EDITORIAL.rule}`,
                paddingLeft: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.brandBlue }}>
                  THE MATHEMATICAL BREAKTHROUGH
                </div>
                <h2 style={{ margin: '10px 0 0', fontSize: 42, fontWeight: 700 }}>
                  الاحتمالية الشرطية للفشل <span style={{ fontFamily: IBM_MONO, color: EDITORIAL.redline }}>λ(t)</span>
                </h2>
                <p style={{ marginTop: 14, fontSize: 22, color: EDITORIAL.inkMuted, lineHeight: 1.6 }}>
                  احتمال تعطل المعدة في الفترة القادمة <span style={{ fontFamily: IBM_MONO }}>Δt</span>، <strong>بشرط</strong> أنها عملت بنجاح حتى اللحظة الحالية <span style={{ fontFamily: IBM_MONO }}>t</span>.
                </p>
              </div>

              {/* Crisp Color-Coded Formula Box */}
              <div
                style={{
                  direction: 'ltr',
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${EDITORIAL.ink}`,
                  padding: '26px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <div style={{ fontFamily: IBM_MONO, fontSize: 46, fontWeight: 700, display: 'flex', gap: 14 }}>
                  <span style={{ color: EDITORIAL.redline }}>λ(t)</span>
                  <span style={{ color: EDITORIAL.inkMuted }}>=</span>
                  <span style={{ color: EDITORIAL.brandBlue }}>f(t)</span>
                  <span style={{ color: EDITORIAL.inkMuted }}>/</span>
                  <span style={{ color: EDITORIAL.emerald }}>R(t)</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', direction: 'rtl', fontSize: 18, fontWeight: 700 }}>
                  <div style={{ color: EDITORIAL.redline }}>• λ(t): معدل الخطر الشرطي اللحظي</div>
                  <div style={{ color: EDITORIAL.brandBlue }}>• f(t): نسبة الأعطال في الشريحة الزمنية القادمة</div>
                  <div style={{ color: EDITORIAL.emerald }}>• R(t): نسبة المعدات السليمة الباقية حتى اللحظة t</div>
                </div>
              </div>
            </div>

            {/* Live Moving Survival Curve R(t) + Conditional Window Δt Visualizer */}
            <div
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${EDITORIAL.rule}`,
                padding: '24px 30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 21, fontWeight: 700 }}>محاكاة حية لمنحنى البقاء R(t) ونافذة الخطر Δt</span>
                <span style={{ fontFamily: IBM_MONO, fontSize: 17, fontWeight: 700, color: EDITORIAL.emerald }}>
                  SURVIVING R(t) = {survivalPct}%
                </span>
              </div>

              <svg width="100%" height="480" viewBox="0 0 820 440" style={{ direction: 'ltr' }}>
                <line x1="80" y1="380" x2="770" y2="380" stroke={EDITORIAL.ink} strokeWidth="2.5" />
                <line x1="80" y1="380" x2="80" y2="40" stroke={EDITORIAL.ink} strokeWidth="2.5" />

                {/* Survival Curve R(t) Area */}
                <path
                  d="M 80 70 C 260 95, 480 185, 740 320 L 740 380 L 80 380 Z"
                  fill="rgba(21, 128, 61, 0.1)"
                />
                <path
                  d="M 80 70 C 260 95, 480 185, 740 320"
                  fill="none"
                  stroke={EDITORIAL.emerald}
                  strokeWidth="5"
                />

                {/* Moving Conditional Time Window [t, t + Δt] */}
                <rect
                  x={timeScannerX}
                  y="45"
                  width="56"
                  height="335"
                  fill="rgba(217, 72, 15, 0.16)"
                  stroke={EDITORIAL.redline}
                  strokeWidth="2"
                />
                <text x={timeScannerX + 28} y="34" textAnchor="middle" fill={EDITORIAL.redline} fontSize="16" fontFamily={IBM_MONO} fontWeight="700">
                  [t, t+Δt]
                </text>

                <text x="425" y="424" textAnchor="middle" fill={EDITORIAL.inkMuted} fontSize="17" fontFamily={IBM_MONO} fontWeight="700">
                  OPERATING TIME (t) →
                </text>
                <text x="34" y="210" textAnchor="middle" fill={EDITORIAL.emerald} fontSize="17" fontFamily={IBM_MONO} fontWeight="700" transform="rotate(-90 34 210)">
                  RELIABILITY R(t)
                </text>
              </svg>
            </div>
          </div>
        )}
      </div>
    </EditorialSheet>
  );
};
