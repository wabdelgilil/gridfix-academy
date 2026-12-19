import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ThumbnailCmrp23: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.paper,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        display: 'grid',
        gridTemplateColumns: '0.9fr 1.1fr',
      }}
    >
      <div
        style={{
          backgroundColor: SCADA.bg,
          padding: 40,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          direction: 'ltr',
        }}
      >
        <div style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 800, color: SCADA.amber }}>
          SAE JA1011 // 7 QUESTIONS
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {['01 FUNCTIONS', '02 FAILURES', '03 MODES', '04 EFFECTS', '05 CONSEQUENCES', '06 PROACTIVE', '07 DEFAULT'].map(
            (q, i) => (
              <div
                key={q}
                style={{
                  backgroundColor: i === 6 ? '#1E3A8A' : '#171A21',
                  border: `1.5px solid ${i === 6 ? '#38BDF8' : SCADA.border}`,
                  borderRadius: 8,
                  padding: '10px 16px',
                  fontFamily: IBM_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: '#F1F5F9',
                }}
              >
                {q}
              </div>
            ),
          )}
        </div>

        <div style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 800, color: SCADA.emerald }}>
          HIDDEN → FFT TASK
        </div>
      </div>

      <div
        style={{
          padding: '48px 54px 100px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              backgroundColor: EDITORIAL.brandBlue,
              color: '#FFFFFF',
              fontFamily: IBM_MONO,
              fontSize: 24,
              fontWeight: 800,
              padding: '8px 20px',
              borderRadius: 6,
            }}
          >
            CMRP 2.3
          </span>
          <span style={{ fontSize: 26, fontWeight: 700, color: EDITORIAL.inkMuted }}>
            أكاديمية GridFix
          </span>
        </div>

        <div>
          <div style={{ fontSize: 78, fontWeight: 900, color: EDITORIAL.brandBlue, fontFamily: IBM_MONO, lineHeight: 1 }}>
            RCM
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 900, color: EDITORIAL.ink, margin: '14px 0 0', lineHeight: 1.2 }}>
            صيانة الاعتمادية وشجرة القرار
          </h1>
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: EDITORIAL.ink,
            color: '#FFFFFF',
            padding: '14px 26px',
            borderRadius: 8,
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          الأسئلة السبعة والأعطال المخفية
        </div>
      </div>
    </AbsoluteFill>
  );
};
