import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch03AlarpRiskMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <EditorialSheet courseCode="CMRP 6.3" chapterTitle="مصفوفة تقييم المخاطر ومبدأ ALARP" figureCode="FIG 6.3.2" sheetLabel="SHEET 03 / 05" referenceNote="RISK = LIKELIHOOD × SEVERITY">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 26, borderRadius: 16, backgroundColor: EDITORIAL.emeraldSoft, border: `2px solid ${EDITORIAL.emerald}` }}>
          <div style={{ fontSize: 25, fontWeight: 900, color: EDITORIAL.emerald }}>منطقة منخفضة مقبولة</div>
          <div style={{ fontSize: 19, color: EDITORIAL.ink, marginTop: 10, lineHeight: 1.6 }}>تُدار بالإجراءات القياسية (SOPs).</div>
        </div>
        <div style={{ opacity: p, padding: 26, borderRadius: 16, backgroundColor: '#FEF3C7', border: `2px solid ${EDITORIAL.amber}` }}>
          <div style={{ fontSize: 25, fontWeight: 900, color: EDITORIAL.amber }}>منطقة متوسطة (ALARP)</div>
          <div style={{ fontSize: 19, color: EDITORIAL.ink, marginTop: 10, lineHeight: 1.6 }}>تُخفض لأدنى مستوى ممكن عملياً بالتفتيش التنبؤي وJSA وLOTO.</div>
        </div>
        <div style={{ opacity: p, padding: 26, borderRadius: 16, backgroundColor: EDITORIAL.redlineSoft, border: `2px solid ${EDITORIAL.redline}` }}>
          <div style={{ fontSize: 25, fontWeight: 900, color: EDITORIAL.redline }}>منطقة حرجة حمراء</div>
          <div style={{ fontSize: 19, color: EDITORIAL.ink, marginTop: 10, lineHeight: 1.6 }}>احتمال منخفض + عواقب كارثية (انفجار) = يُحظر التشغيل حتى التحكم الهندسي!</div>
        </div>
      </div>
    </EditorialSheet>
  );
};
