import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch04MultiSkilling: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame unitCode="MULTI-SKILLING // CROSS-SKILLING" title="تعدد المهارات وأثره المباشر على زمن المفتاح" statusLabel="REMOVE CRAFT BARRIERS" statusColor={SCADA.emerald} sheetLabel="SHEET 04 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.red}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.red }}>❌ حواجز التخصص الضيقة</div>
          <div style={{ fontSize: 21, color: SCADA.text, marginTop: 12, lineHeight: 1.65 }}>
            انتظار الميكانيكي ساعتين لوصول كهربائي لفصل سلكين يدمّر زمن المفتاح (Wrench Time)!
          </div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.emerald}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.emerald }}>✅ برنامج تعدد المهارات (Multi-Skilling)</div>
          <div style={{ fontSize: 21, color: SCADA.text, marginTop: 12, lineHeight: 1.65 }}>
            تدريب الميكانيكي على مهام كهربائية بسيطة معتمدة (فصل المحرك وLOTO) والعكس لرفع الإنتاجية فوراً.
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
