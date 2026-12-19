import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch02LeadingVsLagging: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame unitCode="KPIs // LEADING vs LAGGING" title="المؤشرات القيادية (Leading) مقابل التأخيرية (Lagging)" statusLabel="STEER THE FUTURE, DON'T JUST NARRATE" statusColor={SCADA.emerald} sheetLabel="SHEET 02 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.emerald}` }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: SCADA.emerald }}>القيادية (Leading — عداد السرعة)</div>
          <div style={{ fontSize: 21, color: SCADA.text, marginTop: 12, lineHeight: 1.7 }}>
            مدخلات نتحكم فيها اليوم: الالتزام بالوقائية، مسارات PdM، ساعات التدريب، وتجهيز القطع Kitting.
          </div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.red}` }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: SCADA.red }}>التأخيرية (Lagging — المرآة الخلفية)</div>
          <div style={{ fontSize: 21, color: SCADA.text, marginTop: 12, lineHeight: 1.7 }}>
            نتائج بعد وقوعها لا تتغير رجعياً: ساعات التوقف، التكلفة الإجمالية، الحوادث، وMTTR.
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
