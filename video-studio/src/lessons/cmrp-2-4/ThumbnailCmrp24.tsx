import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ThumbnailCmrp24: React.FC = () => {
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
          WEIBULL // β & η
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ backgroundColor: '#2A0E14', border: `2px solid ${SCADA.red}`, borderRadius: 10, padding: 16 }}>
            <div style={{ fontFamily: IBM_MONO, fontSize: 24, fontWeight: 900, color: '#FCA5A5' }}>
              β &lt; 1 → INFANT
            </div>
          </div>
          <div style={{ backgroundColor: '#0F1E36', border: '2px solid #38BDF8', borderRadius: 10, padding: 16 }}>
            <div style={{ fontFamily: IBM_MONO, fontSize: 24, fontWeight: 900, color: '#7DD3FC' }}>
              β = 1 → RANDOM
            </div>
          </div>
          <div style={{ backgroundColor: '#0A2218', border: `2px solid ${SCADA.emerald}`, borderRadius: 10, padding: 16 }}>
            <div style={{ fontFamily: IBM_MONO, fontSize: 24, fontWeight: 900, color: '#6EE7B7' }}>
              β &gt; 1 → WEAR-OUT
            </div>
          </div>
        </div>

        <div style={{ fontFamily: IBM_MONO, fontSize: 20, fontWeight: 800, color: SCADA.emerald }}>
          Ai = 99.5% WORLD-CLASS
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
            CMRP 2.4
          </span>
          <span style={{ fontSize: 26, fontWeight: 700, color: EDITORIAL.inkMuted }}>
            أكاديمية GridFix
          </span>
        </div>

        <div>
          <div style={{ fontSize: 64, fontWeight: 900, color: EDITORIAL.brandBlue, fontFamily: IBM_MONO, lineHeight: 1 }}>
            WEIBULL
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 900, color: EDITORIAL.ink, margin: '14px 0 0', lineHeight: 1.2 }}>
            تحليل ويبول ورفع الإتاحة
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
          MTBF و MTTR والمزيج المثالي
        </div>
      </div>
    </AbsoluteFill>
  );
};
