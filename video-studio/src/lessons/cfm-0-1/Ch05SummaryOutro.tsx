import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch05SummaryOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: frame - 8, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CFM 0.1"
      chapterTitle="التحول الحديث: من مدير ممتلكات إلى مدير أداء"
      figureCode="SUMMARY"
      sheetLabel="SHEET 05 / 05"
      referenceNote="GRIDFIX ACADEMY"
    >
      <div
        dir="rtl"
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            opacity: cardIn,
            backgroundColor: EDITORIAL.surface,
            border: `2px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 14,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 18, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
            KEY TAKEAWAYS // CFM 0.1
          </div>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 38, fontWeight: 900, color: EDITORIAL.ink, margin: 0 }}>
            خلاصة الدرس الأول من كورس CFM
          </h2>
          <ul style={{ fontFamily: 'Cairo, sans-serif', fontSize: 24, color: EDITORIAL.ink, lineHeight: 1.8, margin: 0, paddingRight: 28 }}>
            <li>إدارة المنشآت تنسّق المكان والناس والأعمال والتقنية معاً.</li>
            <li>دور مدير المنشأة استراتيجي يشمل الماليات والطاقة والمخاطر والعقود.</li>
            <li>الإدارة العليا تقيس النجاح بمؤشرات الأداء (KPIs) لا بعدد البلاغات.</li>
          </ul>
        </div>

        <div
          style={{
            backgroundColor: EDITORIAL.brandBlueSoft,
            border: `1.5px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 10,
            padding: '18px 24px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 24,
            fontWeight: 800,
            color: EDITORIAL.ink,
            textAlign: 'center',
          }}
        >
          جرّب دليل مهام مدير المنشأة والاختبار التفاعلي مجاناً على GridFix Academy — الرابط في الوصف!
        </div>
      </div>
    </EditorialSheet>
  );
};
