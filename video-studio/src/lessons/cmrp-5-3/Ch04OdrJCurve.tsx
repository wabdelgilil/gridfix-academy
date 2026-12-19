import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch04OdrJCurve: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame unitCode="ODR & J-CURVE // UNIFIED KPIs" title="الموثوقية بقيادة المشغل (ODR) ومنحنى التحول المالي" statusLabel="ALIGN OPS & MAINT KPIs" statusColor={SCADA.emerald} sheetLabel="SHEET 04 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.emerald}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.emerald }}>الموثوقية بقيادة المشغل (ODR)</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 12, lineHeight: 1.65 }}>
            المشغل خط الدفاع الأول بالحواس الخمس والإدارة البصرية (نطاقات خضراء وحمراء على العدادات) كمالك السيارة الذي يتفقد الزيت والحرارة.
          </div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.amber}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.amber }}>منحنى J وتضارب المؤشرات</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 12, lineHeight: 1.65 }}>
            في البداية ترتفع التكاليف قليلاً، والمكاسب السريعة (60–90 يوماً) تشتري صبر الإدارة، مع توحيد المؤشرات حول OEE وصحة الأصل.
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
