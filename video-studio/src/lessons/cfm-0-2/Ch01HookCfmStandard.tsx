import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch01HookCfmStandard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: frame - 8, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CFM 0.2"
      chapterTitle="شهادة CFM: الخريطة الرسمية للأهلية والامتحان والتجديد"
      figureCode="FIG 0.2.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="IFMA CANDIDATE HANDBOOK"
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
        <div style={{ opacity: cardIn, transform: `translateY(${interpolate(cardIn, [0, 1], [16, 0])}px)` }}>
          <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 18, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
            CERTIFIED FACILITY MANAGER (CFM)
          </div>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 44, fontWeight: 900, color: EDITORIAL.ink, margin: '8px 0 0' }}>
            أعلى شهادة احترافية في إدارة المنشآت عالمياً
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div
            style={{
              backgroundColor: EDITORIAL.redlineSoft,
              border: `2px solid ${EDITORIAL.redline}`,
              borderRadius: 12,
              padding: 26,
            }}
          >
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, fontWeight: 700, color: EDITORIAL.redline }}>
              MYTH // أسطورة شائعة
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 28, fontWeight: 800, color: EDITORIAL.ink, marginTop: 10 }}>
              «شهادة CFM تُكتسب بإنهاء مقرر دراسي»
            </div>
          </div>

          <div
            style={{
              backgroundColor: EDITORIAL.emeraldSoft,
              border: `2px solid ${EDITORIAL.emerald}`,
              borderRadius: 12,
              padding: 26,
            }}
          >
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, fontWeight: 700, color: EDITORIAL.emerald }}>
              FACT // الحقيقة الرسمية
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 28, fontWeight: 800, color: EDITORIAL.ink, marginTop: 10 }}>
              الأهلية من الخبرة + التعليم ثم اجتياز امتحان Prometric
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: EDITORIAL.surface,
            border: `1.5px solid ${EDITORIAL.rule}`,
            borderRadius: 10,
            padding: '16px 24px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 22,
            color: EDITORIAL.ink,
          }}
        >
          التحضير والدورات اختيارية تماماً، وعضوية IFMA أيضاً اختيارية ولا تؤثر على أهليتك.
        </div>
      </div>
    </EditorialSheet>
  );
};
