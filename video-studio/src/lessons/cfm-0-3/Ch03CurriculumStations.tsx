import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const GROUPS = [
  { stations: 'محطة 1 و4', domain: 'B عمليات المنشأة', detail: 'التشغيل والصيانة + الإشغال والعوامل البشرية', color: EDITORIAL.brandBlue },
  { stations: 'محطة 5 و6', domain: 'C إدارة المخاطر', detail: 'السلامة والطوارئ واستمرارية الأعمال', color: EDITORIAL.redline },
  { stations: 'محطة 8', domain: 'A القيادة + F التواصل', detail: 'التخطيط وأصحاب المصلحة والتغيير', color: EDITORIAL.emerald },
  { stations: 'محطات 2، 3، 7، 9، 10، 12', domain: 'H، D، E، I، G، J', detail: 'العقارات، الماليات، الاستدامة، البيانات، الجودة، المشاريع', color: EDITORIAL.amber },
];

export const Ch03CurriculumStations: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <EditorialSheet
      courseCode="CFM 0.3"
      chapterTitle="ربط المجالات العشرة بمحطات المنهج"
      figureCode="FIG 0.3.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="CURRICULUM ARCHITECTURE"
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
          {GROUPS.map((g, idx) => {
            const gIn = spring({ frame: frame - (10 + idx * 12), fps, config: { damping: 16 } });
            return (
              <div
                key={g.domain}
                style={{
                  opacity: gIn,
                  backgroundColor: EDITORIAL.surface,
                  border: `2px solid ${EDITORIAL.rule}`,
                  borderTop: `8px solid ${g.color}`,
                  borderRadius: 12,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 18, fontWeight: 700, color: g.color }}>
                  {g.stations}
                </span>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 28, fontWeight: 900, color: EDITORIAL.ink }}>
                  {g.domain}
                </div>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 20, color: EDITORIAL.inkMuted }}>
                  {g.detail}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: EDITORIAL.brandBlueSoft,
            border: `1.5px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 10,
            padding: '16px 24px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 22,
            fontWeight: 700,
            color: EDITORIAL.ink,
          }}
        >
          بعض المجالات الحيوية (كالعمليات والمخاطر) يُدرّس على محطتين لعمق تطبيقي أكبر.
        </div>
      </div>
    </EditorialSheet>
  );
};
