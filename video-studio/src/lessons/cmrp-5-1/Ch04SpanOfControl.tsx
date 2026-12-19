import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch04SpanOfControl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      unitCode="SPAN OF CONTROL // 6–8 TECHS"
      title="معدل الإشراف الميداني الصحي (Span of Control)"
      statusLabel="MAX 10 TECHNICIANS"
      statusColor={SCADA.amber}
      sheetLabel="SHEET 04 / 05"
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
        <div style={{ opacity: p, padding: 30, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.emerald}` }}>
          <div style={{ fontFamily: IBM_MONO, fontSize: 48, fontWeight: 900, color: SCADA.emerald }}>6 – 8 TECHS</div>
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.text, marginTop: 8 }}>للمشرف الميداني الواحد (حد أقصى 10)</div>
          <div style={{ fontSize: 20, color: SCADA.muted, marginTop: 10, lineHeight: 1.6 }}>
            يسمح بالحضور الميداني والتحقق من العزل ومراجعة جودة التركيب.
          </div>
        </div>
        <div style={{ opacity: p, padding: 30, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.red}` }}>
          <div style={{ fontFamily: IBM_MONO, fontSize: 48, fontWeight: 900, color: SCADA.red }}>30+ TECHS ❌</div>
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.text, marginTop: 8 }}>تجاوز الحد الصحي</div>
          <div style={{ fontSize: 20, color: SCADA.muted, marginTop: 10, lineHeight: 1.6 }}>
            يحول الإشراف إلى توقيع أوراق شكلية ويهبط بـ Wrench Time والسلامة معاً!
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
