import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch03ProactiveMindset: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <EditorialSheet courseCode="CMRP 7.1" chapterTitle="العقلية الاستباقية: كيف يفكر امتحان CMRP؟" figureCode="FIG 7.1.2" sheetLabel="SHEET 03 / 05" referenceNote="PROACTIVE vs REACTIVE MINDSET">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 28, borderRadius: 16, backgroundColor: EDITORIAL.emeraldSoft, border: `2px solid ${EDITORIAL.emerald}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: EDITORIAL.emerald }}>✅ يكافئ الامتحان العقلية الاستباقية</div>
          <div style={{ fontSize: 21, color: EDITORIAL.ink, marginTop: 12, lineHeight: 1.7 }}>
            التحليل الجذري (RCA)، المراقبة المشروطة (CBM)، التخطيط المسبق، وحزم العمل الجاهزة.
          </div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 16, backgroundColor: EDITORIAL.redlineSoft, border: `2px solid ${EDITORIAL.redline}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: EDITORIAL.redline }}>❌ ويعاقب العقلية التفاعلية</div>
          <div style={{ fontSize: 21, color: EDITORIAL.ink, marginTop: 12, lineHeight: 1.7 }}>
            إطفاء الحرائق، الاستبدال الدوري بالزمن لعيوب عشوائية، أو خفض الميزانية العشوائي.
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
