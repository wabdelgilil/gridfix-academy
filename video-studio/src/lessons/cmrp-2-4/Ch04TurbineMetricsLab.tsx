import React from 'react';
import { Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch04TurbineMetricsLab: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const calcStart = subBeats?.calc ?? 480;
  const showCalc = frame >= calcStart;

  return (
    <ScadaFrame
      title="معمل التوربينة الغازية: حساب MTBF وMTTR والإتاحة الذاتية (Ai)"
      unitCode="GT-01 // 6,000 HRS • 3 FAILURES • 30 REPAIR HRS"
      statusLabel={showCalc ? 'Ai = 99.5% WORLD-CLASS (>98%)' : 'TELEMETRY DATA'}
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 04 / 07"
    >
      {frame >= calcStart && frame < calcStart + 45 && (
        <Audio src={staticFile('sfx/chime.wav')} volume={0.16} />
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: SCADA.panel,
            border: `2px solid #38BDF8`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: '#38BDF8', fontWeight: 700 }}>
              1. RELIABILITY // MTBF
            </div>
            <h2 style={{ margin: '10px 0 8px', fontSize: 28, fontWeight: 800 }}>
              متوسط الوقت بين الأعطال
            </h2>
            <div style={{ fontFamily: IBM_MONO, fontSize: 20, color: SCADA.muted, marginTop: 12 }}>
              6,000 hrs ÷ 3 failures
            </div>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 52, fontWeight: 900, color: '#38BDF8' }}>
            2,000 h
          </div>
        </div>

        <div
          style={{
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.amber}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.amber, fontWeight: 700 }}>
              2. MAINTAINABILITY // MTTR
            </div>
            <h2 style={{ margin: '10px 0 8px', fontSize: 28, fontWeight: 800 }}>
              متوسط وقت الإصلاح
            </h2>
            <div style={{ fontFamily: IBM_MONO, fontSize: 20, color: SCADA.muted, marginTop: 12 }}>
              30 repair hrs ÷ 3 failures
            </div>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 52, fontWeight: 900, color: SCADA.amber }}>
            10 h
          </div>
        </div>

        <div
          style={{
            backgroundColor: showCalc ? '#0A2218' : SCADA.panel,
            border: `2.5px solid ${SCADA.emerald}`,
            borderRadius: 12,
            padding: 28,
            opacity: interpolate(frame, [20, 45], [0.4, 1], { extrapolateRight: 'clamp' }),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.emerald, fontWeight: 700 }}>
              3. INHERENT AVAILABILITY (Ai)
            </div>
            <h2 style={{ margin: '10px 0 8px', fontSize: 28, fontWeight: 800 }}>
              الإتاحة الذاتية
            </h2>
            <div style={{ fontFamily: IBM_MONO, fontSize: 19, color: SCADA.muted, marginTop: 12, direction: 'ltr' }}>
              2000 ÷ (2000 + 10) × 100%
            </div>
          </div>
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 56, fontWeight: 900, color: SCADA.emerald }}>
              99.5%
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: SCADA.emerald }}>
              مستوى عالمي (&gt; 98% World-Class)
            </div>
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
