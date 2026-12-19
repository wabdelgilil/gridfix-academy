import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch02ModeCauseEffect: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const causeStart = subBeats?.cause ?? 420;
  const effectStart = subBeats?.effect ?? 840;

  const op1 = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const op2 = interpolate(frame, [causeStart, causeStart + 25], [0.25, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op3 = interpolate(frame, [effectStart, effectStart + 25], [0.25, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <EditorialSheet
      courseCode="CMRP 2.2"
      chapterTitle="تشريح العطل: النمط والسبب والأثر (محلي / نظامي / نهائي)"
      figureCode="FIG 2.2.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="FAILURE ANATOMY // MODE → CAUSE → EFFECT"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFF5F5',
            border: `1.5px solid ${EDITORIAL.redline}`,
            borderRadius: 10,
            padding: '14px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 22, fontWeight: 700, color: EDITORIAL.redline }}>
            خطأ شائع: كتابة "المحرك لا يعمل بسبب إهمال المشغل" في خانة النمط!
          </span>
          <span style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: EDITORIAL.redline }}>
            INVALID ENTRY
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.2fr', gap: 24, flex: 1 }}>
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: `2px solid ${EDITORIAL.brandBlue}`,
              borderTop: `8px solid ${EDITORIAL.brandBlue}`,
              borderRadius: 12,
              padding: 26,
              opacity: op1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 14, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
                01 // FAILURE MODE (كيف؟)
              </div>
              <h2 style={{ margin: '12px 0 8px', fontSize: 30, fontWeight: 800 }}>نمط الفشل</h2>
              <p style={{ margin: 0, fontSize: 21, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
                المظهر الفيزيائي المرصود على المكون نفسه.
              </p>
            </div>
            <div
              style={{
                backgroundColor: EDITORIAL.paper,
                borderRadius: 8,
                padding: 18,
                fontSize: 22,
                fontWeight: 800,
                color: EDITORIAL.brandBlue,
              }}
            >
              مثال: احتراق ملفات العضو الثابت / كسر العمود
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: `2px solid ${frame >= causeStart ? EDITORIAL.amber : EDITORIAL.rule}`,
              borderTop: `8px solid ${EDITORIAL.amber}`,
              borderRadius: 12,
              padding: 26,
              opacity: op2,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 14, color: EDITORIAL.amber, fontWeight: 700 }}>
                02 // FAILURE CAUSE (لماذا؟)
              </div>
              <h2 style={{ margin: '12px 0 8px', fontSize: 30, fontWeight: 800 }}>سبب الفشل</h2>
              <p style={{ margin: 0, fontSize: 21, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
                الجذر الفيزيائي أو البشري الذي أطلق العطل.
              </p>
            </div>
            <div
              style={{
                backgroundColor: EDITORIAL.paper,
                borderRadius: 8,
                padding: 18,
                fontSize: 22,
                fontWeight: 800,
                color: EDITORIAL.amber,
              }}
            >
              مثال: عدم محاذاة العمود / تلوث الزيت بالأتربة
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: `2px solid ${frame >= effectStart ? EDITORIAL.redline : EDITORIAL.rule}`,
              borderTop: `8px solid ${EDITORIAL.redline}`,
              borderRadius: 12,
              padding: 26,
              opacity: op3,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 14, color: EDITORIAL.redline, fontWeight: 700 }}>
                03 // FAILURE EFFECT (3 LEVELS)
              </div>
              <h2 style={{ margin: '12px 0 12px', fontSize: 30, fontWeight: 800 }}>أثر الفشل</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ backgroundColor: EDITORIAL.paper, padding: 14, borderRadius: 8, fontSize: 20 }}>
                <strong>1. محلي:</strong> سخونة المحمل
              </div>
              <div style={{ backgroundColor: EDITORIAL.paper, padding: 14, borderRadius: 8, fontSize: 20 }}>
                <strong>2. نظامي:</strong> توقف المضخة بالكامل
              </div>
              <div
                style={{
                  backgroundColor: '#FEE2E2',
                  border: `1.5px solid ${EDITORIAL.redline}`,
                  padding: 14,
                  borderRadius: 8,
                  fontSize: 20,
                  color: EDITORIAL.redline,
                }}
              >
                <strong>3. نهائي:</strong> توقف الخط بخسارة $50,000 / ساعة!
              </div>
            </div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
