import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MachinedPump3D } from '../../design/MachinedPump3D';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SteelGauge3D } from '../../design/SteelGauge3D';
import { IBM_MONO, SCADA, SPRING_CRISP } from '../../design/tokens';

export const Ch05ScadaCaseStudy: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Exact Whisper-aligned transition from Fault/Overhaul Shock to CBM Active
  const pivotFrame = subBeats?.cbm ?? Math.floor(durationInFrames * 0.48);
  const isCbm = frame >= pivotFrame;
  const pivotLocal = Math.max(0, frame - pivotFrame);

  const enterS = spring({ frame, fps, config: SPRING_CRISP });
  const impellerDeg = (frame * (isCbm ? 5.5 : 8.5)) % 360;

  const gaugeVal = isCbm
    ? interpolate(pivotLocal, [0, 75], [54, 96], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : interpolate(frame, [15, 70], [82, 54], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const rmsVal = isCbm
    ? (2.2 + Math.sin(frame / 10) * 0.18).toFixed(2)
    : (6.4 + Math.sin(frame / 5) * 0.65).toFixed(2);
  const tempVal = isCbm
    ? (60.8 + Math.cos(frame / 14) * 0.4).toFixed(1)
    : (94.2 + Math.sin(frame / 7) * 1.4).toFixed(1);

  const amp = isCbm ? 22 : 52;
  const wavePoints = Array.from({ length: 68 }, (_, i) => {
    const x = i * 10;
    const t = frame * (isCbm ? 0.25 : 0.45) + i * 0.42;
    const y = 84 + Math.sin(t) * amp + Math.sin(t * 2.9) * (amp * 0.4);
    return `${x},${Math.max(12, Math.min(148, y)).toFixed(1)}`;
  }).join(' ');

  return (
    <ScadaFrame
      title="وضع غرفة التحكم والميدان — لغز وفيات الرضع ودراسة حالة الطلمبة P-104"
      unitCode="UNIT: PUMP-P104"
      statusLabel={isCbm ? 'STATUS: CBM ISO ZONE A' : 'ALARM: OVERHAUL SHOCK'}
      statusColor={isCbm ? SCADA.emerald : SCADA.red}
      sheetLabel="SHEET 05 / 07"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1.15fr 1fr',
          gap: 24,
          padding: 26,
          opacity: enterS,
        }}
      >
        {/* Right Panel (RTL): Case Study Financial + Root Causes + Live Oscilloscope */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Mode Banner */}
          <div
            style={{
              backgroundColor: SCADA.panel,
              border: `1.5px solid ${isCbm ? SCADA.emerald : SCADA.red}`,
              padding: '20px 26px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: IBM_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: isCbm ? SCADA.emerald : SCADA.red,
                }}
              >
                {isCbm ? 'PHASE 2 // CONDITION-BASED MONITORING (CBM)' : 'PHASE 1 // MAINTENANCE-INDUCED FAILURE (68%)'}
              </div>
              <div style={{ fontSize: 27, fontWeight: 700, marginTop: 4 }}>
                {isCbm
                  ? 'بعد التحول للمراقبة بالحالة: توفير 92% وموثوقية 96%'
                  : 'قبل CBM: فك طلمبة سليمة بعمرة زمنية ← عطل محمل بعد 11 يوماً!'}
              </div>
            </div>
            <div style={{ textAlign: 'left', fontFamily: IBM_MONO, direction: 'ltr' }}>
              <div style={{ fontSize: 13, color: SCADA.muted }}>ANNUAL COST</div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 700,
                  color: isCbm ? SCADA.emerald : SCADA.red,
                }}
              >
                {isCbm ? '14,000 EGP' : '185,000 EGP'}
              </div>
            </div>
          </div>

          {/* 3 Human-Induced Causes OR 3 CBM Wins */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
            {(isCbm
              ? [
                  { code: '01', title: 'توقف غير مخطط', val: '0 ساعة', col: SCADA.emerald },
                  { code: '02', title: 'تكلفة القياس السنوي', val: '14 ألف ج.م', col: SCADA.brandBlue },
                  { code: '03', title: 'نسبة التوفير الفعلي', val: '92% توفير', col: SCADA.amber },
                ]
              : [
                  { code: '01', title: 'خطأ المحاذاة بالليزر', val: '0.35 mm', col: SCADA.red },
                  { code: '02', title: 'تشحيم زائد وخنق محامل', val: '94.2°C', col: SCADA.amber },
                  { code: '03', title: 'توقف العمرة غير المبرر', val: '36 ساعة', col: SCADA.red },
                ]
            ).map((card) => (
              <div
                key={card.code}
                style={{
                  backgroundColor: SCADA.panel,
                  border: `1px solid ${SCADA.border}`,
                  padding: '14px 16px',
                }}
              >
                <div style={{ fontFamily: IBM_MONO, fontSize: 13, color: SCADA.muted }}>FACTOR {card.code}</div>
                <div style={{ fontSize: 17, fontWeight: 700, marginTop: 4 }}>{card.title}</div>
                <div
                  style={{
                    fontFamily: IBM_MONO,
                    fontSize: 22,
                    fontWeight: 700,
                    color: card.col,
                    marginTop: 6,
                  }}
                >
                  {card.val}
                </div>
              </div>
            ))}
          </div>

          {/* Live Vibration Velocity Oscilloscope */}
          <div
            style={{
              flex: 1,
              backgroundColor: SCADA.recess,
              border: `1.5px solid ${SCADA.border}`,
              padding: '18px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 19, fontWeight: 700 }}>طيف الاهتزازات اللحظي (ISO 10816)</span>
              <span
                style={{
                  fontFamily: IBM_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: isCbm ? SCADA.emerald : SCADA.red,
                }}
              >
                {rmsVal} mm/s RMS • BEARING {tempVal}°C
              </span>
            </div>

            <svg width="100%" height="160" viewBox="0 0 670 160" style={{ direction: 'ltr' }}>
              {[32, 84, 134].map((y) => (
                <line key={y} x1="0" y1={y} x2="670" y2={y} stroke="#1F2430" strokeWidth="1" />
              ))}
              <line x1="0" y1="30" x2="670" y2="30" stroke={SCADA.red} strokeWidth="1.5" strokeDasharray="6 6" />
              <text x="12" y="22" textAnchor="start" fill={SCADA.red} fontSize="13" fontFamily={IBM_MONO}>
                ISO ALARM LIMIT: 4.5 mm/s
              </text>
              <polyline
                fill="none"
                stroke={isCbm ? SCADA.brandBlue : SCADA.red}
                strokeWidth="2.8"
                strokeLinejoin="round"
                points={wavePoints}
              />
            </svg>
          </div>
        </div>

        {/* Left Panel (RTL): Tactile 3D Machined Pump + 3D Steel-Bezel Gauge */}
        <div
          style={{
            backgroundColor: SCADA.panel,
            border: `1.5px solid ${SCADA.border}`,
            padding: '22px 26px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 19, fontWeight: 700 }}>طلمبة التغذية الرئيسية P-104</span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.muted }}>1480 RPM</span>
          </div>

          <MachinedPump3D
            impellerDeg={impellerDeg}
            flowOffset={frame * 1.5}
            mode={isCbm ? 'healthy' : 'fault'}
            width={380}
            height={340}
            sensorLabel={isCbm ? 'CBM SENSOR OK' : 'VIBRATION FAULT'}
          />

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
              <div style={{ fontSize: 16, color: SCADA.muted }}>مؤشر الموثوقية التشغيلية</div>
              <div
                style={{
                  fontFamily: IBM_MONO,
                  fontSize: 44,
                  fontWeight: 700,
                  color: isCbm ? SCADA.emerald : SCADA.red,
                }}
              >
                {Math.round(gaugeVal)}%
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: isCbm ? SCADA.emerald : SCADA.amber }}>
                {isCbm ? 'القرار: استمر في التشغيل' : 'تحذير: فشل مستحث بالصيانة'}
              </div>
            </div>
            <SteelGauge3D value={gaugeVal} size={185} idSuffix="ch05" />
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
