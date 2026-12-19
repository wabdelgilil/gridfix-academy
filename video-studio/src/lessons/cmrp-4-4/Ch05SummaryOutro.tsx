import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const TAKEAWAYS = [
  'الجدول الأسبوعي عقد ملزم بين الصيانة والإنتاج، لا قائمة أمنيات.',
  'صافي الطاقة = الإجمالي − (إجازات + تدريب + اجتماعات).',
  'نجدول 100% من صافي الطاقة لتجنب قانون باركنسون.',
  'الالتزام المستهدف 80–85%+ مع تخصيص كل عمل لفني بالاسم.',
];

export const Ch05SummaryOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctaIn = spring({ frame: frame - 100, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.4"
      chapterTitle="الخلاصة الذهبية ومحاكي الجدولة الأسبوعية"
      figureCode="FIG 4.4.3"
      sheetLabel="SHEET 05 / 05"
      referenceNote="SCHEDULING SUMMARY"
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
              جرّب «محاكي الجدولة الأسبوعية» ومختبر صافي الطاقة مجاناً
            </div>
            <div style={{ fontSize: 18, color: '#CBD5E1', marginTop: 4 }}>
              مع كويز السيناريوهات للدرس 4.4 على منصة GridFix Academy — الرابط في الوصف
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
