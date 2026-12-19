import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch02PlannerFuture: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      unitCode="PLANNER // 80-90% FUTURE WORK"
      title="فلسفة التخطيط: المخطط مهندس المستقبل"
      statusLabel="PROTECT PLANNER TIME"
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 02 / 05"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        <div
          style={{
            opacity: p,
            padding: 30,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.emerald}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 900, color: SCADA.emerald }}>80% – 90%</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: SCADA.text }}>من وقت المخطط للأسبوع القادم وما بعده</div>
          <div style={{ fontSize: 21, color: SCADA.muted, lineHeight: 1.6 }}>
            يحدد المشكلة بدقة ويكتب خطوات الحل الآمن بجودة من أول مرة، ويُحضر حزمة العمل قبل نزول الفني للميدان.
          </div>
        </div>

        <div
          style={{
            opacity: p,
            padding: 30,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.red}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 900, color: SCADA.red }}>القاعدة الذهبية للتخطيط</div>
          <div style={{ fontSize: 22, color: SCADA.text, lineHeight: 1.7 }}>
            لا ترسل فنيين إلى الموقع ليفكروا في طريقة الفك أو ليبحثوا عن القطع! كل شيء يجب أن يكون محلولاً ومكتوباً ومحجوزاً مسبقاً داخل حزمة العمل.
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
