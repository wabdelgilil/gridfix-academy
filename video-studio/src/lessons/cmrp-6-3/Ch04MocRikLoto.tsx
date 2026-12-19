import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch04MocRikLoto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame unitCode="MOC & LOTO // OSHA 1910.119" title="إدارة التغيير (MOC) وقواعد عزل الطاقة الصارمة (LOTO)" statusLabel="TEST BEFORE TOUCH" statusColor={SCADA.red} sheetLabel="SHEET 04 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.amber}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.amber }}>RIK مقابل دورة MOC الكاملة</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 12, lineHeight: 1.65 }}>
            استبدال صمام كروي بصمام فراشة «بنفس القطر» ليس RIK! أي اختلاف في النوع أو الخامة أو السعة يستلزم MOC وتحديث P&amp;ID.
          </div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.red}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.red }}>قواعد LOTO الثلاث الصارمة</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 12, lineHeight: 1.65 }}>
            1. قفل شخصي لكل فني<br />2. تفريغ الطاقة الكامنة (هيدروليك/مكثفات)<br />3. الاختبار قبل اللمس (Test before Touch)
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
