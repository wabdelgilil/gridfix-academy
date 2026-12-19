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
      courseCode="CFM 0.3"
      chapterTitle="خريطة الطريق الدائمة لممارسة الـ FM والنجاح في CFM"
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
            gap: 16,
          }}
        >
          <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 18, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
            KEY TAKEAWAYS // CFM 0.3
          </div>
          <ul style={{ fontFamily: 'Cairo, sans-serif', fontSize: 24, color: EDITORIAL.ink, lineHeight: 1.8, margin: 0, paddingRight: 28 }}>
            <li>مواصفة 2026 تمنح كل مجال من المجالات العشرة وزناً متساوياً (10 أسئلة).</li>
            <li>رتّب دراستك بالحرجية العملية وترابط المعرفة، لا بالتحيز لمجال واحد.</li>
            <li>منهج GridFix مبني بالكامل محطة بمحطة على خريطة IFMA المعتمدة.</li>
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
          تصفح مستكشف المجالات العشرة التفاعلي على GridFix Academy — الرابط في الوصف!
        </div>
      </div>
    </EditorialSheet>
  );
};
