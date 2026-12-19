import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const KIRK = [
  { num: '1', title: 'رد الفعل (Reaction)', desc: 'استبيان السعادة فقط — مؤشر شكلي لا يثبت المهارة!', color: EDITORIAL.inkMuted },
  { num: '2', title: 'التعلم (Learning)', desc: 'اختبار المعرفة والمفاهيم بعد الدورة مباشرة', color: EDITORIAL.amber },
  { num: '3', title: 'السلوك (Behavior)', desc: 'هل يطبق الفني المهارة فعلياً في الورشة؟', color: EDITORIAL.brandBlue },
  { num: '4', title: 'النتائج والعائد (Results & ROI)', desc: 'انخفاض الأعطال وتراجع MTTR وتوفير القطع', color: EDITORIAL.emerald },
];

export const Ch03Kirkpatrick4Levels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <EditorialSheet courseCode="CMRP 5.2" chapterTitle="نموذج كيركباتريك لتقييم أثر التدريب (4 مستويات)" figureCode="FIG 5.2.2" sheetLabel="SHEET 03 / 05" referenceNote="KIRKPATRICK EVALUATION MODEL">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, alignItems: 'center', direction: 'rtl' }}>
        {KIRK.map((k, idx) => {
          const p = spring({ frame: frame - (12 + idx * 25), fps, config: { damping: 16 } });
          return (
            <div key={k.num} style={{ opacity: p, padding: 22, borderRadius: 14, backgroundColor: '#FFFFFF', border: `2px solid ${EDITORIAL.rule}`, borderTop: `6px solid ${k.color}`, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontFamily: 'monospace', fontSize: 34, fontWeight: 900, color: k.color }}>L{k.num}</div>
              <div style={{ fontSize: 23, fontWeight: 900, color: EDITORIAL.ink }}>{k.title}</div>
              <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>{k.desc}</div>
            </div>
          );
        })}
      </div>
    </EditorialSheet>
  );
};
