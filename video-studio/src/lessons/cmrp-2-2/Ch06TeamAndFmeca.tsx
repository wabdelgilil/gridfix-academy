import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch06TeamAndFmeca: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const fmecaStart = subBeats?.fmeca ?? 660;
  const fmecaOp = interpolate(frame, [fmecaStart, fmecaStart + 25], [0.25, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <EditorialSheet
      courseCode="CMRP 2.2"
      chapterTitle="الفريق متعدد التخصصات وFMECA الكمي (λ)"
      figureCode="FIG 2.2.6"
      sheetLabel="SHEET 06 / 07"
      referenceNote="CROSS-FUNCTIONAL TEAM • QUANTITATIVE FMECA"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 28,
        }}
      >
        {/* Cross-functional team */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
              MANDATORY REQUIREMENT // NO SOLO OFFICE FMEA
            </div>
            <h2 style={{ margin: '10px 0 18px', fontSize: 32, fontWeight: 800 }}>
              فريق العمل متعدد التخصصات
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                '1. مشغلو المعدات (يعرفون السلوك الحقيقي في التشغيل)',
                '2. فنيو الصيانة (يفككون المكونات ويرون التآكل)',
                '3. مهندسو السلامة والعمليات (تقييم مخاطر EHS)',
                '4. خبير الموثوقية (يدير الجلسة كـ Facilitator)',
              ].map((role) => (
                <div
                  key={role}
                  style={{
                    backgroundColor: EDITORIAL.paper,
                    border: `1px solid ${EDITORIAL.rule}`,
                    borderRadius: 8,
                    padding: '14px 18px',
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {role}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#FEE2E2',
              border: `1.5px solid ${EDITORIAL.redline}`,
              borderRadius: 8,
              padding: 16,
              fontSize: 19,
              fontWeight: 800,
              color: EDITORIAL.redline,
            }}
          >
            حكم الامتحان: مهندس يكتب FMEA بمفرده في مكتبه = إجراء مرفوض!
          </div>
        </div>

        {/* FMEA vs FMECA */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${frame >= fmecaStart ? EDITORIAL.amber : EDITORIAL.rule}`,
            borderRadius: 12,
            padding: 28,
            opacity: fmecaOp,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.amber, fontWeight: 700 }}>
              QUALITATIVE vs QUANTITATIVE
            </div>
            <h2 style={{ margin: '10px 0 18px', fontSize: 32, fontWeight: 800 }}>
              الفرق بين FMEA وFMECA
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div
                style={{
                  backgroundColor: EDITORIAL.paper,
                  borderRadius: 10,
                  padding: 20,
                }}
              >
                <div style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 800, color: EDITORIAL.brandBlue }}>
                  FMEA (نوعي تقديري / Qualitative)
                </div>
                <p style={{ margin: '8px 0 0', fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
                  يعتمد على تقدير الفريق لمؤشرات S وO وD وحساب RPN في الصناعات العامة.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: '#FFFBEB',
                  border: `1.5px solid ${EDITORIAL.amber}`,
                  borderRadius: 10,
                  padding: 20,
                }}
              >
                <div style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 800, color: EDITORIAL.amber }}>
                  FMECA (كمي دقيق / Quantitative + Criticality)
                </div>
                <p style={{ margin: '8px 0 0', fontSize: 20, color: EDITORIAL.ink, lineHeight: 1.55 }}>
                  يضيف حرف C لتحليل الحرجية باستخدام معدل الأعطال الفعلي (λ) ونسبة مساهمة كل نمط في
                  توقف المنظومة (الفضاء والطاقة والنفط).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
