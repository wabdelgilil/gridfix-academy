import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const TAKEAWAYS = [
  '110 أسئلة في 150 دقيقة (~82 ثانية/سؤال) ولا خصم على الخطأ.',
  'استبعد المستحيلتين أولاً لرفع فرصتك إلى 50%.',
  'اختر دائماً الحل الاستباقي لا إطفاء الحرائق.',
  'حقق 70%+ في كل ركيزة قبل حجز الامتحان الرسمي.',
];

export const Ch05SummaryOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctaIn = spring({ frame: frame - 100, fps, config: { damping: 16 } });

  return (
    <EditorialSheet courseCode="CMRP 7.1" chapterTitle="الخلاصة الذهبية ومحاكي الامتحان النهائي" figureCode="FIG 7.1.3" sheetLabel="SHEET 05 / 05" referenceNote="FINAL CMRP MOCK EXAM">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', direction: 'rtl' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {TAKEAWAYS.map((txt, idx) => {
            const p = spring({ frame: frame - (12 + idx * 20), fps, config: { damping: 16 } });
            return (
              <div key={idx} style={{ opacity: p, padding: '20px 22px', borderRadius: 12, backgroundColor: '#FFFFFF', border: `2px solid ${EDITORIAL.rule}`, fontSize: 22, fontWeight: 800, color: EDITORIAL.ink, lineHeight: 1.55 }}>
                {txt}
              </div>
            );
          })}
        </div>
        <div style={{ opacity: ctaIn, padding: '22px 30px', borderRadius: 14, backgroundColor: '#0F172A', color: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 900, color: '#38BDF8' }}>ابدأ «محاكي الامتحان النهائي (110 أسئلة)» مجاناً الآن</div>
            <div style={{ fontSize: 18, color: '#CBD5E1', marginTop: 4 }}>مع التقرير التشخيصي الكامل على منصة GridFix Academy — بالتوفيق في شهادة CMRP!</div>
          </div>
          <div style={{ fontFamily: 'monospace', fontSize: 22, fontWeight: 900, color: '#10B981' }}>gridfix.net</div>
        </div>
      </div>
    </EditorialSheet>
  );
};
