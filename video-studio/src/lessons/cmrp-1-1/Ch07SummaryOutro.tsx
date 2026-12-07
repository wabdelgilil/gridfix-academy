import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

export const Ch07SummaryOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rules = [
    { num: '89%', label: 'من أعطال المعدات الحديثة عشوائية لا ترتبط بالعمر الزمني.' },
    { num: '68%', label: 'وفيات رضع بسبب التدخل البشري والتفكيك غير المبرر.' },
    { num: 'λ(t)', label: 'فيزياء الفشل — لا التقويم ولا السعر — هي التي تحدد استراتيجية الصيانة.' },
  ];

  const ctaS = spring({ frame: Math.max(0, frame - 42), fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="CMRP 1.1"
      chapterTitle="الملخص التنفيذي ومنصة GridFix Academy"
      figureCode="FIG 1.5"
      sheetLabel="SHEET 07 / 07"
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
            خلاصة الدرس الأول في ثلاث قواعد ذهبية
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {rules.map((r, idx) => {
            const s = spring({ frame: Math.max(0, frame - idx * 12), fps, config: SPRING_CRISP });
            return (
              <div
                key={r.num}
                style={{
                  borderTop: `4px solid ${idx === 2 ? EDITORIAL.brandBlue : EDITORIAL.redline}`,
                  backgroundColor: '#FFFFFF',
                  border: `1.5px solid ${EDITORIAL.rule}`,
                  borderTopWidth: 5,
                  borderTopColor: idx === 2 ? EDITORIAL.brandBlue : EDITORIAL.redline,
                  padding: '28px 30px',
                  opacity: s,
                  transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: IBM_MONO,
                    fontSize: 64,
                    fontWeight: 700,
                    color: idx === 2 ? EDITORIAL.brandBlue : EDITORIAL.redline,
                    lineHeight: 1,
                  }}
                >
                  {r.num}
                </div>
                <p style={{ marginTop: 18, fontSize: 23, fontWeight: 600, lineHeight: 1.55 }}>
                  {r.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Clean Editorial CTA Footer Band */}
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
            transform: `translateY(${interpolate(ctaS, [0, 1], [20, 0])}px)`,
          }}
        >
          <div>
            <div style={{ fontSize: 30, fontWeight: 700 }}>
              ذاكر الشرح وجرّب «مستكشف المنحنيات الستة التفاعلي» وكويز السيناريوهات مجاناً
            </div>
            <div style={{ fontSize: 20, color: '#CBD5E1', marginTop: 6 }}>
              الرابط المباشر للدرس والأداة التفاعلية في صندوق الوصف أسفل الفيديو
            </div>
          </div>
          <div
            style={{
              fontFamily: IBM_MONO,
              fontSize: 28,
              fontWeight: 700,
              backgroundColor: EDITORIAL.brandBlue,
              color: '#FFFFFF',
              padding: '14px 30px',
            }}
          >
            gridfix.net
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
