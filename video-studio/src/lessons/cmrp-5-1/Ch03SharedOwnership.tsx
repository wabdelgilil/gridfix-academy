import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch03SharedOwnership: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CMRP 5.1"
      chapterTitle="شراكة الصيانة والتشغيل وملكية الأصل المشتركة"
      figureCode="FIG 5.1.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="SHARED ASSET OWNERSHIP & CROSS-FUNCTIONAL TEAMS"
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
        <div style={{ opacity: p, padding: 28, borderRadius: 16, backgroundColor: EDITORIAL.redlineSoft, border: `2px solid ${EDITORIAL.redline}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: EDITORIAL.redline }}>❌ الثقافة القديمة: «أنا أشغّل وأنت تصلح»</div>
          <div style={{ fontSize: 21, color: EDITORIAL.ink, marginTop: 12, lineHeight: 1.65 }}>
            نزاعات مستمرة بين الإنتاج والصيانة، ولوم متبادل عند كل توقف مفاجئ.
          </div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 16, backgroundColor: EDITORIAL.emeraldSoft, border: `2px solid ${EDITORIAL.emerald}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: EDITORIAL.emerald }}>✅ ملكية الأصل المشتركة (Shared Ownership)</div>
          <div style={{ fontSize: 21, color: EDITORIAL.ink, marginTop: 12, lineHeight: 1.65 }}>
            التشغيل والصيانة يتشاركان صحة الأصل والسلامة، عبر فرق متعددة التخصصات في FMEA وRCA.
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
