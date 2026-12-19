import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch03ExamStructure: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardsIn = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CFM 0.2"
      chapterTitle="هيكل امتحان CFM الرسمي (Rev 01-2026)"
      figureCode="FIG 0.2.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="PROMETRIC CBT"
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, opacity: cardsIn }}>
          {[
            { num: '120', label: 'إجمالي الأسئلة', sub: '100 محسوب + 20 تجريبي (Pretest)', color: EDITORIAL.brandBlue },
            { num: '10 × 10', label: 'توزيع متساوٍ', sub: '10 أسئلة لكل مجال من المجالات الـ 10', color: EDITORIAL.emerald },
            { num: '3 OPTIONS', label: 'ثلاثة خيارات', sub: 'ترتيب عشوائي بدون أقسام ثابتة', color: EDITORIAL.amber },
          ].map((b) => (
            <div
              key={b.num}
              style={{
                backgroundColor: EDITORIAL.surface,
                border: `2px solid ${EDITORIAL.rule}`,
                borderTop: `8px solid ${b.color}`,
                borderRadius: 12,
                padding: 26,
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 48, fontWeight: 900, color: b.color }}>
                {b.num}
              </div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 28, fontWeight: 800, color: EDITORIAL.ink, marginTop: 10 }}>
                {b.label}
              </div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 20, color: EDITORIAL.inkMuted, marginTop: 8 }}>
                {b.sub}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: EDITORIAL.brandBlueSoft,
            border: `1.5px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 10,
            padding: '18px 24px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 22,
            fontWeight: 700,
            color: EDITORIAL.ink,
          }}
        >
          الامتحان محوسب (CBT) في مراكز Prometric المعتمدة، والنتيجة نجاح أو رسوب (Pass / Fail).
        </div>
      </div>
    </EditorialSheet>
  );
};
