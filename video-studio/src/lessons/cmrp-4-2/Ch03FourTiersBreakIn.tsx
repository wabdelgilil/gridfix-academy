import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const TIERS = [
  { range: '72 فأعلى', label: 'طوارئ حتمية', action: 'يجوز معها كسر الجدول الأسبوعي', color: EDITORIAL.redline, delay: 10 },
  { range: '48 – 71', label: 'أولوية عليا', action: 'تدخل خطة الأسبوع القادم مباشرة', color: EDITORIAL.amber, delay: 40 },
  { range: '24 – 47', label: 'أولوية متوسطة', action: 'تُجدول خلال الأسابيع القادمة', color: EDITORIAL.brandBlue, delay: 70 },
  { range: 'أقل من 24', label: 'أعمال تجميلية', action: 'تُؤجل للعمرات الكبرى (Turnarounds)', color: EDITORIAL.inkMuted, delay: 100 },
];

export const Ch03FourTiersBreakIn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const warnIn = spring({ frame: frame - 140, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.2"
      chapterTitle="فئات الأولوية الأربع وحوكمة كسر الجدول"
      figureCode="FIG 4.2.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="RIME PRIORITY TIERS & BREAK-IN GOVERNANCE"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          direction: 'rtl',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
          {TIERS.map((t) => {
            const p = spring({ frame: frame - t.delay, fps, config: { damping: 16 } });
            return (
              <div
                key={t.range}
                style={{
                  opacity: p,
                  padding: 22,
                  borderRadius: 14,
                  backgroundColor: '#FFFFFF',
                  borderTop: `6px solid ${t.color}`,
                  border: `1.5px solid ${EDITORIAL.rule}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ fontSize: 30, fontWeight: 900, color: t.color }}>{t.range}</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.ink }}>{t.label}</div>
                <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, lineHeight: 1.5 }}>{t.action}</div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            opacity: warnIn,
            padding: '22px 28px',
            borderRadius: 14,
            backgroundColor: EDITORIAL.redlineSoft,
            border: `2px solid ${EDITORIAL.redline}`,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 900, color: EDITORIAL.redline }}>
            قاعدة كسر الجدول (Break-in Rule)
          </div>
          <div style={{ fontSize: 21, color: EDITORIAL.ink, marginTop: 6, lineHeight: 1.6 }}>
            لا يزيح أي عمل دخيل عملاً مجدولاً إلا لخطر وشيك على الأرواح أو البيئة أو توقف كامل للمصنع — وبموافقة كتابية مشتركة من مديري الإنتاج والصيانة!
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
