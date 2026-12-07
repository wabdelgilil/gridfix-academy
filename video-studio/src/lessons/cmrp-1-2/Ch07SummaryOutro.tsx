import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

export const Ch07SummaryOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctaS = spring({ frame: Math.max(0, frame - 36), fps, config: SPRING_CRISP });

  const rules = [
    { num: 'P → F', label: 'الانهيار الوظيفي (F) يبدأ فور عجز المعدة عن معيارها حتى لو ما زالت تدور.' },
    { num: '÷ 2', label: 'تردد التفتيش يجب أن يكون نصف الفاصل الزمني (P-F) أو أقل دائماً.' },
    { num: '100x', label: 'الكشف المبكر يشتري الوقت ويحمي المصنع من مضاعف التكلفة الطارئة.' },
  ];

  return (
    <EditorialSheet
      courseCode="CMRP 1.2"
      chapterTitle="الخلاصة الذهبية ومحاكي منحنى P-F على منصة GridFix"
      figureCode="FIG 2.5"
      sheetLabel="SHEET 07 / 07"
      referenceNote="SMRP PILLAR 3 • SUMMARY"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '44px 56px',
        }}
      >
        <div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.brandBlue }}>
            EXECUTIVE TAKEAWAYS // 3 GOLDEN RULES
          </div>
          <h2 style={{ margin: '8px 0 0', fontSize: 48, fontWeight: 700 }}>
            خلاصة الدرس الثاني في ثلاث قواعد ذهبية
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {rules.map((r, idx) => {
            const s = spring({ frame: Math.max(0, frame - idx * 12), fps, config: SPRING_CRISP });
            const col = idx === 2 ? EDITORIAL.redline : EDITORIAL.brandBlue;
            return (
              <div
                key={r.num}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: `1.5px solid ${EDITORIAL.rule}`,
                  borderTop: `5px solid ${col}`,
                  padding: '28px 30px',
                  opacity: s,
                  transform: `translateY(${interpolate(s, [0, 1], [22, 0])}px)`,
                }}
              >
                <div style={{ fontFamily: IBM_MONO, fontSize: 60, fontWeight: 700, color: col, lineHeight: 1 }}>
                  {r.num}
                </div>
                <p style={{ marginTop: 18, fontSize: 23, fontWeight: 600, lineHeight: 1.55 }}>{r.label}</p>
              </div>
            );
          })}
        </div>

        <div
          style={{
            border: `2px solid ${EDITORIAL.ink}`,
            backgroundColor: EDITORIAL.ink,
            color: '#FFFFFF',
            padding: '26px 38px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: ctaS,
          }}
        >
          <div>
            <div style={{ fontSize: 30, fontWeight: 700 }}>
              جرّب «محاكي منحنى P-F التفاعلي» وكويز السيناريوهات للدرس مجاناً
            </div>
            <div style={{ fontSize: 20, color: '#CBD5E1', marginTop: 6 }}>
              الرابط المباشر للدرس والأداة التفاعلية في صندوق الوصف أسفل الفيديو
            </div>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 28, fontWeight: 700, backgroundColor: EDITORIAL.brandBlue, padding: '14px 30px' }}>
            gridfix.net
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
