import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const TAKEAWAYS = [
  'التخطيط يرفع Wrench Time من 25–35% إلى فوق 55%.',
  'المخطط يخصص 80–90% من وقته للأسبوع القادم وما بعده.',
  'حزمة العمل (RTS): SOP + LOTO + Kitting + أدوات + ساعات + رسومات.',
  'لا جدولة لأمر شغل قبل وصول كل قطعه إلى صندوق المستودع.',
];

export const Ch05SummaryOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctaIn = spring({ frame: frame - 100, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.3"
      chapterTitle="الخلاصة الذهبية وباني حزمة العمل"
      figureCode="FIG 4.3.3"
      sheetLabel="SHEET 05 / 05"
      referenceNote="JOB PACKAGE SUMMARY"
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
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {TAKEAWAYS.map((txt, idx) => {
            const p = spring({ frame: frame - (12 + idx * 20), fps, config: { damping: 16 } });
            return (
              <div
                key={idx}
                style={{
                  opacity: p,
                  padding: '20px 22px',
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${EDITORIAL.rule}`,
                  fontSize: 22,
                  fontWeight: 800,
                  color: EDITORIAL.ink,
                  lineHeight: 1.55,
                }}
              >
                {txt}
              </div>
            );
          })}
        </div>

        <div
          style={{
            opacity: ctaIn,
            padding: '22px 30px',
            borderRadius: 14,
            backgroundColor: '#0F172A',
            color: '#FFFFFF',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontSize: 24, fontWeight: 900, color: '#38BDF8' }}>
              جرّب «باني حزمة العمل» ومختبر Wrench Time مجاناً
            </div>
            <div style={{ fontSize: 18, color: '#CBD5E1', marginTop: 4 }}>
              مع كويز السيناريوهات للدرس 4.3 على منصة GridFix Academy — الرابط في الوصف
            </div>
          </div>
          <div style={{ fontFamily: 'monospace', fontSize: 22, fontWeight: 900, color: '#10B981' }}>
            gridfix.net
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
