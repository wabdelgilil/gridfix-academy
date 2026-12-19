import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

const STEPS = [
  { n: '01', ar: 'تحديد القيد (Identify)', note: 'أبطأ معدة أو تكدس WIP أمامها' },
  { n: '02', ar: 'استغلال القيد (Exploit)', note: 'عدم توقفها في الاستراحات والورديات' },
  { n: '03', ar: 'الإخضاع للقيد (Subordinate)', note: 'ضبط سرعة الخط على إيقاع الخانقة' },
  { n: '04', ar: 'رفع طاقة القيد (Elevate)', note: 'استثمار مالي أو تعديل هندسي' },
  { n: '05', ar: 'التكرار والحذر من القصور الذاتي', note: 'كسر القيد ينقله للمحطة التالية!' },
];

export const Ch02FiveSteps: React.FC<{ subBeats?: Record<string, number> }> = () => {
  const frame = useCurrentFrame();

  return (
    <EditorialSheet
      courseCode="CMRP 3.1"
      chapterTitle="خطوات التركيز الخمس (Five Focusing Steps)"
      figureCode="FIG 3.1.2"
      sheetLabel="SHEET 02 / 06"
      referenceNote="FIVE FOCUSING STEPS // TOC"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 16,
          justifyContent: 'space-between',
        }}
      >
        {STEPS.map((st, idx) => {
          const start = idx * 180;
          const active = frame >= start;
          const op = interpolate(frame, [start, start + 25], [0.25, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={st.n}
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${active ? EDITORIAL.brandBlue : EDITORIAL.rule}`,
                borderRadius: 10,
                padding: '0 28px',
                opacity: op,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 10,
                    backgroundColor: active ? EDITORIAL.brandBlue : EDITORIAL.surface,
                    color: active ? '#FFFFFF' : EDITORIAL.inkMuted,
                    fontFamily: IBM_MONO,
                    fontSize: 24,
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {st.n}
                </div>
                <div style={{ fontSize: 28, fontWeight: 800 }}>{st.ar}</div>
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: EDITORIAL.inkMuted }}>{st.note}</div>
            </div>
          );
        })}
      </div>
    </EditorialSheet>
  );
};
