import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

const TAKEAWAYS = [
  { code: '01', text: 'الخطر = الاحتمالية × العواقب (مصفوفة 5×5 من 1 إلى 25).' },
  { code: '02', text: 'السلامة والبيئة أولاً: عواقب مستوى 5 = فئة A تلقائياً.' },
  { code: '03', text: 'التصنيف الثلاثي: A (CBM + تأمينية) • B (PM + Min/Max) • C (RTF).' },
  { code: '04', text: 'الازدواجية تخفض الحرجية، وحرجية الأصل ثابتة بينما الأولوية ديناميكية.' },
];

export const Ch07SummaryOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <EditorialSheet
      courseCode="CMRP 2.1"
      chapterTitle="الخلاصة الذهبية وأداة مصفوفة الحرجية على منصة GridFix"
      figureCode="FIG 2.7"
      sheetLabel="SHEET 07 / 07"
      referenceNote="GRIDFIX.NET // FREE ARABIC CMRP"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          opacity: op,
          gap: 20,
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, flex: 1 }}>
          {TAKEAWAYS.map((item) => (
            <div
              key={item.code}
              style={{
                backgroundColor: '#FFFFFF',
                border: `2px solid ${EDITORIAL.rule}`,
                borderRadius: 12,
                padding: 28,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <div
                style={{
                  minWidth: 64,
                  height: 64,
                  borderRadius: 10,
                  backgroundColor: EDITORIAL.brandBlue,
                  color: '#FFFFFF',
                  fontFamily: IBM_MONO,
                  fontSize: 26,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.code}
              </div>
              <div style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.45 }}>{item.text}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: EDITORIAL.ink,
            color: '#FFFFFF',
            borderRadius: 12,
            padding: '24px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>
              جرّب «مصفوفة الحرجية» و«مختبر الازدواجية» مجاناً على المنصة
            </div>
            <div style={{ fontSize: 20, color: '#CBD5E1', marginTop: 4 }}>
              ذاكر الدرس كاملاً مع كويز السيناريوهات التفاعلي
            </div>
          </div>
          <div
            style={{
              fontFamily: IBM_MONO,
              fontSize: 24,
              fontWeight: 800,
              color: '#38BDF8',
              direction: 'ltr',
            }}
          >
            gridfix.net/cmrp/lesson-cmrp-2-1
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
