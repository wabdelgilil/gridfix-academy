import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch03MtbfMttrAvail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <EditorialSheet courseCode="CMRP 6.2" chapterTitle="حسابات الموثوقية: MTBF و MTTR والإتاحة التشغيلية" figureCode="FIG 6.2.2" sheetLabel="SHEET 03 / 05" referenceNote="1000 HRS SCHEDULED • 4 STOPS • 20 HRS REPAIR">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 26, borderRadius: 16, backgroundColor: '#FFFFFF', border: `2px solid ${EDITORIAL.brandBlue}` }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.brandBlue }}>MTBF = 980 ÷ 4</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 900, color: EDITORIAL.ink, marginTop: 10 }}>245 hrs</div>
          <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 8 }}>يقيس الموثوقية (Reliability)</div>
        </div>
        <div style={{ opacity: p, padding: 26, borderRadius: 16, backgroundColor: '#FFFFFF', border: `2px solid ${EDITORIAL.amber}` }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.amber }}>MTTR = 20 ÷ 4</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 900, color: EDITORIAL.ink, marginTop: 10 }}>5.0 hrs</div>
          <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 8 }}>يقيس قابلية الصيانة (Maintainability)</div>
        </div>
        <div style={{ opacity: p, padding: 26, borderRadius: 16, backgroundColor: EDITORIAL.emeraldSoft, border: `2px solid ${EDITORIAL.emerald}` }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.emerald }}>الإتاحة = 245 ÷ 250</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 900, color: EDITORIAL.emerald, marginTop: 10 }}>98.0%</div>
          <div style={{ fontSize: 18, color: EDITORIAL.ink, marginTop: 8 }}>MTBF ÷ (MTBF + MTTR)</div>
        </div>
      </div>
    </EditorialSheet>
  );
};
