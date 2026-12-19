import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const CLOSURE_STEPS = [
  { num: '01', title: 'تحديث إجراءات SOP', detail: 'كتابة خطوات التشحيم والمحاذاة بوضوح.' },
  { num: '02', title: 'تعديل بطاقات CMMS', detail: 'إضافة النقاط المخفية في خطة الصيانة الوقائية.' },
  { num: '03', title: 'التعميم على الماكينات المماثلة', detail: 'حماية كل المضخات المتشابهة في المصنع.' },
  { num: '04', title: 'القضاء على الهدر (Lean)', detail: 'تقليل الانتظار والعيوب والتوقفات المتكررة.' },
];

export const Ch05InstitutionalizeOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaIn = spring({ frame: frame - 140, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CMRP 3.3"
      chapterTitle="المأسسة والتحسين المستمر (Closing the Loop)"
      figureCode="FIG 3.3.3"
      sheetLabel="SHEET 05 / 05"
      referenceNote="INSTITUTIONALIZATION & LEAN"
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
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, color: EDITORIAL.brandBlue }}>
            التحقيق لا ينتهي بكتابة التقرير بل يبدأ بعده
          </div>
          <h2 style={{ margin: '6px 0 0', fontSize: 42, fontWeight: 900, color: EDITORIAL.ink }}>
            إغلاق الدائرة بمأسسة الدرس المستفاد
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {CLOSURE_STEPS.map((st, idx) => {
            const p = spring({ frame: frame - (15 + idx * 25), fps, config: { damping: 16 } });
            return (
              <div
                key={st.num}
                style={{
                  opacity: p,
                  transform: `translateY(${(1 - p) * 18}px)`,
                  padding: '22px 24px',
                  borderRadius: 14,
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${EDITORIAL.rule}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                }}
              >
                <div
                  style={{
                    minWidth: 58,
                    height: 58,
                    borderRadius: 12,
                    backgroundColor: EDITORIAL.brandBlue,
                    color: '#FFFFFF',
                    fontFamily: 'monospace',
                    fontSize: 26,
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {st.num}
                </div>
                <div>
                  <div style={{ fontSize: 24, fontWeight: 900, color: EDITORIAL.ink }}>{st.title}</div>
                  <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 4 }}>{st.detail}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            opacity: ctaIn,
            transform: `scale(${0.96 + 0.04 * ctaIn})`,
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
              جرّب «مستكشف عظمة السمكة» ومختبر تشريح الأعطال مجاناً
            </div>
            <div style={{ fontSize: 18, color: '#CBD5E1', marginTop: 4 }}>
              مع كويز السيناريوهات الكامل للدرس 3.3 على منصة GridFix Academy — الرابط في الوصف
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
