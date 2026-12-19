import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

const NODES = [
  {
    code: 'STEP 01',
    q: 'هل العطل ظاهر أم مخفي؟',
    a: 'تحديد مسار السلامة المزدوج (Evident vs Hidden + FFT).',
    color: '#38BDF8',
    start: 0,
  },
  {
    code: 'STEP 02',
    q: 'هل يمس السلامة أو البيئة؟',
    a: 'المنع حتمي (CBM / PM)، وإن تعذر فـ إعادة التصميم الإلزامية (Mandatory Redesign)!',
    color: SCADA.red,
    start: 420,
  },
  {
    code: 'STEP 03',
    q: 'هل يسبب خسائر إنتاجية؟',
    a: 'تطبق الصيانة الاستباقية فقط إذا كانت تكلفتها أقل من تكلفة التوقف.',
    color: SCADA.amber,
    start: 780,
  },
  {
    code: 'STEP 04',
    q: 'غير مؤثر ولا يمس السلامة؟',
    a: 'التشغيل حتى العطل (Run to Failure) قرار هندسي اقتصادي واعٍ.',
    color: SCADA.emerald,
    start: 1020,
  },
];

export const Ch05DecisionTreeLogic: React.FC<{ subBeats?: Record<string, number> }> = () => {
  const frame = useCurrentFrame();

  return (
    <ScadaFrame
      title="منطق شجرة قرار RCM المتدرج وإعادة التصميم الإلزامية"
      unitCode="RCM // DECISION LOGIC TREE"
      statusLabel="ZERO COMPROMISE ON SAFETY"
      statusColor={SCADA.red}
      sheetLabel="SHEET 05 / 07"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        {NODES.map((n) => {
          const active = frame >= n.start;
          const op = interpolate(frame, [n.start, n.start + 25], [0.25, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={n.code}
              style={{
                backgroundColor: SCADA.panel,
                border: `2px solid ${active ? n.color : SCADA.border}`,
                borderRadius: 12,
                padding: 28,
                opacity: op,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: n.color, fontWeight: 700 }}>
                  {n.code}
                </div>
                <h2 style={{ margin: '10px 0 10px', fontSize: 30, fontWeight: 800 }}>{n.q}</h2>
              </div>
              <div
                style={{
                  backgroundColor: SCADA.recess,
                  borderRadius: 8,
                  padding: 18,
                  fontSize: 21,
                  fontWeight: 700,
                  color: SCADA.text,
                  lineHeight: 1.5,
                }}
              >
                {n.a}
              </div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
