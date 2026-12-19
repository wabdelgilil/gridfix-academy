import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch02EliminationPacing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame unitCode="STRATEGY // ELIMINATION & 3 ROUNDS" title="استراتيجيات النجاح: الإقصاء وإدارة الوقت على 3 جولات" statusLabel="25% → 50% ODDS INSTANTLY" statusColor={SCADA.emerald} sheetLabel="SHEET 02 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.brandBlue}` }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: '#38BDF8' }}>1. الإقصاء قبل الاختيار</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 12, lineHeight: 1.7 }}>
            احذف المستحيلتين أولاً (التفاعلي والمتطرف) لترفع احتمالك فوراً من 25% إلى 50% قبل التفكير الجاد!
          </div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.emerald}` }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: SCADA.emerald }}>2. إدارة الوقت (3 جولات)</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 12, lineHeight: 1.7 }}>
            الأولى: الفوري (60%) أقل من دقيقة.<br />الثانية: المحجوبة بعلامة.<br />الثالثة: خمّن الباقي — لا تترك فراغاً!
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
