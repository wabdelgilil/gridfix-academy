import React from 'react';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch04WorldClassBenchmark: React.FC<{ subBeats?: Record<string, number> }> = () => {
  return (
    <ScadaFrame
      title="المعيار العالمي للنخبة الصناعية (World-Class OEE ≥ 85%)"
      unitCode="BENCHMARK // WORLD-CLASS MANUFACTURING"
      statusLabel="90% × 95% × 99.9% = 85%"
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 04 / 05"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 20, flex: 1 }}>
          {[
            { k: 'AVAILABILITY', v: '≥ 90%', c: '#38BDF8' },
            { k: 'PERFORMANCE', v: '≥ 95%', c: SCADA.amber },
            { k: 'QUALITY', v: '≥ 99.9%', c: '#F472B6' },
            { k: 'WORLD-CLASS OEE', v: '≥ 85%', c: SCADA.emerald },
          ].map((b) => (
            <div
              key={b.k}
              style={{
                backgroundColor: SCADA.panel,
                border: `2.5px solid ${b.c}`,
                borderRadius: 12,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: b.c }}>{b.k}</div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 54, fontWeight: 900, color: b.c }}>{b.v}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: SCADA.panel,
            border: `1.5px solid ${SCADA.border}`,
            borderRadius: 10,
            padding: '20px 28px',
            fontSize: 24,
            fontWeight: 800,
            textAlign: 'center',
          }}
        >
          تحقيق 100% في العوامل الثلاثة مستحيل فيزيائياً — 85% فأكثر هو معيار التصنيع العالمي المستوى!
        </div>
      </div>
    </ScadaFrame>
  );
};
