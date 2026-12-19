import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch02EligibilityPaths: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftIn = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const rightIn = spring({ frame: frame - 24, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      title="طريقا الأهلية الرسميان لـ CFM"
      unitCode="IFMA // ELIGIBILITY CHECK"
      statusLabel="2 OFFICIAL PATHS"
      statusColor={SCADA.brandBlue}
      sheetLabel="SHEET 02 / 05"
    >
      <div
        dir="rtl"
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div
            style={{
              opacity: leftIn,
              transform: `translateY(${interpolate(leftIn, [0, 1], [24, 0])}px)`,
              backgroundColor: SCADA.panel,
              border: `2px solid ${SCADA.brandBlue}`,
              borderRadius: 12,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, color: SCADA.brandBlue, fontWeight: 700 }}>
              OPTION 01 // FM DEGREE
            </span>
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 52, fontWeight: 900, color: SCADA.emerald }}>
              3 YEARS
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 26, fontWeight: 800, color: SCADA.text }}>
              بكالوريوس أو ماجستير في إدارة المنشآت تحديداً
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 20, color: SCADA.muted }}>
              إذا كانت شهادتك الهندسية في تخصص آخر (كهرباء/ميكانيكا/مدني) تنتقل تلقائياً للخيار الثاني.
            </div>
          </div>

          <div
            style={{
              opacity: rightIn,
              transform: `translateY(${interpolate(rightIn, [0, 1], [24, 0])}px)`,
              backgroundColor: SCADA.panel,
              border: `2px solid ${SCADA.amber}`,
              borderRadius: 12,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, color: SCADA.amber, fontWeight: 700 }}>
              OPTION 02 // ANY EDUCATION
            </span>
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 52, fontWeight: 900, color: SCADA.amber }}>
              5 YEARS
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 26, fontWeight: 800, color: SCADA.text }}>
              أي مستوى تعليمي آخر + 5 سنوات خبرة FM
            </div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 20, color: SCADA.muted }}>
              تُقاس الخبرة في معظم مجالات الـ FM وليس في نشاط واحد فقط.
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: SCADA.recess,
            border: `1.5px solid ${SCADA.red}`,
            borderRadius: 10,
            padding: '16px 24px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 22,
            fontWeight: 700,
            color: SCADA.text,
          }}
        >
          تنبيه حاسم: التدريب الداخلي (Internship) لا يُحتسب ضمن سنوات الخبرة عند التقديم.
        </div>
      </div>
    </ScadaFrame>
  );
};
