import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch03ComplianceByName: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.4"
      chapterTitle="الالتزام بالجدول (80–85%) والتخصيص بالاسم"
      figureCode="FIG 4.4.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="SCHEDULE COMPLIANCE & NAMED ASSIGNMENT"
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
        <div
          style={{
            opacity: p,
            padding: 30,
            borderRadius: 16,
            backgroundColor: '#FFFFFF',
            border: `2.5px solid ${EDITORIAL.emerald}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 800, color: EDITORIAL.emerald }}>معيار الالتزام بالجدول (Compliance)</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 900, color: EDITORIAL.emerald }}>80% – 85%+</div>
          <div style={{ fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.6 }}>
            = ساعات الأعمال المجدولة المنجزة ÷ إجمالي الساعات المجدولة × 100%. كل ساعة طارئة دخيلة تخفض هذه النسبة.
          </div>
        </div>

        <div
          style={{
            opacity: p,
            padding: 30,
            borderRadius: 16,
            backgroundColor: '#FFFFFF',
            border: `2.5px solid ${EDITORIAL.brandBlue}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: EDITORIAL.brandBlue }}>التخصيص لفني محدد بالاسم</div>
          <div style={{ fontSize: 21, color: EDITORIAL.ink, lineHeight: 1.7 }}>
            تخصيص العمل لفني محدد بالاسم لا لمجموعة مبهمة يرفع المسؤولية الفردية وجودة التسجيل، ويقضي على ضياع وقت الصباح في انتظار التوجيهات.
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
