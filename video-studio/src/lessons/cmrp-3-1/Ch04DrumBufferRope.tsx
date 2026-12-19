import React from 'react';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

const DBR = [
  {
    code: 'DRUM',
    ar: 'الطبلة',
    desc: 'إيقاع نقطة الاختناق؛ يسير المصنع كله على دقاتها دون تجاوز.',
    color: SCADA.red,
  },
  {
    code: 'BUFFER',
    ar: 'المخزن المؤقت',
    desc: 'مخزون زمني قبل الخانقة يحميها من الجوع (Starvation) عند تعطل ما قبلها.',
    color: SCADA.amber,
  },
  {
    code: 'ROPE',
    ar: 'الحبل',
    desc: 'قناة تمنع إدخال خامات جديدة إلا بقدر استهلاك الخانقة لمنع تكدس WIP.',
    color: SCADA.emerald,
  },
];

export const Ch04DrumBufferRope: React.FC<{ subBeats?: Record<string, number> }> = () => {
  return (
    <ScadaFrame
      title="آلية الطبلة والمخزن المؤقت والحبل (Drum-Buffer-Rope)"
      unitCode="FLOW CONTROL // DBR MECHANISM"
      statusLabel="SYNCHRONIZED FLOW"
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 04 / 06"
    >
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
        {DBR.map((d) => (
          <div
            key={d.code}
            style={{
              backgroundColor: SCADA.panel,
              border: `2px solid ${d.color}`,
              borderRadius: 12,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 22, fontWeight: 900, color: d.color }}>
                {d.code}
              </div>
              <h2 style={{ margin: '12px 0 12px', fontSize: 34, fontWeight: 800 }}>{d.ar}</h2>
            </div>
            <p style={{ margin: 0, fontSize: 22, color: SCADA.text, lineHeight: 1.6 }}>{d.desc}</p>
          </div>
        ))}
      </div>
    </ScadaFrame>
  );
};
