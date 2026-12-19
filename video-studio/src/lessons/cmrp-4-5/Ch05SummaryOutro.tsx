import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const TAKEAWAYS = [
  'زمن المفتاح للنخبة: 55%–65% (مقابل 25%–35% بدون تخطيط).',
  'الالتزام الوقائي (PM): 95%–99% ضمن نافذة ±10% من التردد.',
  'الالتزام بالجدول: 80%–85%+ | العمل الإضافي الصحي: 5%–10%.',
  'تنقية الأوامر المتقادمة (>90 يوماً) تحمي مصداقية الـ Backlog.',
];

export const Ch05SummaryOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctaIn = spring({ frame: frame - 100, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.5"
      chapterTitle="الخلاصة الذهبية وحاسبة زمن المفتاح"
      figureCode="FIG 4.5.3"
      sheetLabel="SHEET 05 / 05"
      referenceNote="WORK MANAGEMENT KPIs SUMMARY"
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
              جرّب «حاسبة زمن المفتاح» ولوحة مؤشرات الركن الخامس مجاناً
            </div>
            <div style={{ fontSize: 18, color: '#CBD5E1', marginTop: 4 }}>
              مع كويز السيناريوهات للدرس 4.5 على منصة GridFix Academy — الرابط في الوصف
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
