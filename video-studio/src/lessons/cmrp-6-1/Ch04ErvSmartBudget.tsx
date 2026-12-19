import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch04ErvSmartBudget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame unitCode="ERV BENCHMARK // 2%–3%" title="مؤشر التكلفة إلى القيمة الاستبدالية (ERV) والأهداف الذكية SMART" statusLabel="WORLD-CLASS ERV = 2%–3%" statusColor={SCADA.emerald} sheetLabel="SHEET 04 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.emerald}` }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: '#38BDF8' }}>تكلفة الصيانة ÷ قيمة ERV × 100</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 38, fontWeight: 900, color: SCADA.emerald, marginTop: 12 }}>2% – 3% WORLD-CLASS</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 10, lineHeight: 1.6 }}>
            • 3.5%–5%: متوسط تفاعلي<br />• +6%: إطفاء حرائق وهدر (مثال 40M ÷ 500M = 8%)
          </div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.amber}` }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: SCADA.amber }}>الأهداف الذكية (SMART)</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 12, lineHeight: 1.65 }}>
            محددة، مقاسة، قابلة للتحقيق، مرتبطة بالاستراتيجية، ومحددة بزمن: «خفض توقف خط 1 من 6% لأقل من 2.5% بنهاية Q4».
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
