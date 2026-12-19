import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch01HookEqualWeights: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 8, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CFM 0.3"
      chapterTitle="المجالات العشرة في مواصفة CFM (Rev 01-2026)"
      figureCode="FIG 0.3.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="OCT 2025 UPDATE"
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
        <div style={{ opacity: pop, transform: `translateY(${interpolate(pop, [0, 1], [16, 0])}px)` }}>
          <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 18, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
            EQUAL WEIGHTS // 10 × 10 = 100 SCORED QUESTIONS
          </div>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 44, fontWeight: 900, color: EDITORIAL.ink, margin: '8px 0 0' }}>
            وداعاً للأوزان المتفاوتة: كل مجال يساوي 10 أسئلة بالضبط!
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div
            style={{
              backgroundColor: EDITORIAL.surface,
              border: `2px solid ${EDITORIAL.rule}`,
              borderRadius: 12,
              padding: 26,
            }}
          >
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, color: EDITORIAL.inkMuted, fontWeight: 700 }}>
              LEGACY MODEL
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 28, fontWeight: 800, color: EDITORIAL.ink, marginTop: 10 }}>
              11 كفاية بأوزان متفاوتة
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 20, color: EDITORIAL.inkMuted, marginTop: 8 }}>
              كان المتقدمون يركزون على المجالات الثقيلة ويهملون الباقي.
            </div>
          </div>

          <div
            style={{
              backgroundColor: EDITORIAL.brandBlueSoft,
              border: `2px solid ${EDITORIAL.brandBlue}`,
              borderRadius: 12,
              padding: 26,
            }}
          >
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
              2026 MODEL // CURRENT
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 28, fontWeight: 800, color: EDITORIAL.ink, marginTop: 10 }}>
              10 مجالات متساوية الوزن (10% لكل مجال)
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 20, color: EDITORIAL.ink, marginTop: 8 }}>
              التوازن والتغطية الشاملة بلا ثغرات هما مفتاح النجاح.
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: EDITORIAL.emeraldSoft,
            border: `1.5px solid ${EDITORIAL.emerald}`,
            borderRadius: 10,
            padding: '16px 24px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 22,
            fontWeight: 700,
            color: EDITORIAL.ink,
          }}
        >
          120 سؤالاً في 3 ساعات بترتيب عشوائي بدون أقسام ثابتة (100 محسوب + 20 تجريبي).
        </div>
      </div>
    </EditorialSheet>
  );
};
