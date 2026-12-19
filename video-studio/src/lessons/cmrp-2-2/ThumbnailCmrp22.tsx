import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ThumbnailCmrp22: React.FC = () => {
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
      {/* Left Dark Boiler RPN Trap Panel */}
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
          THE RPN TRAP // FMEA
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              backgroundColor: '#171A21',
              border: `2px solid ${SCADA.emerald}`,
              borderRadius: 12,
              padding: '20px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 16, color: SCADA.emerald }}>OIL LEAK</div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 22, color: '#CBD5E1', marginTop: 4 }}>
                S = 3 (MINOR)
              </div>
            </div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 900, color: SCADA.emerald }}>
              180
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#2A0E14',
              border: `3px solid ${SCADA.red}`,
              borderRadius: 12,
              padding: '20px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 16, color: '#FCA5A5' }}>BOILER VALVE</div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 22, color: SCADA.red, fontWeight: 800, marginTop: 4 }}>
                S = 10 (LETHAL!)
              </div>
            </div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 900, color: '#FCA5A5' }}>
              60
            </div>
          </div>
        </div>

        <div style={{ fontFamily: IBM_MONO, fontSize: 20, fontWeight: 800, color: SCADA.red }}>
          RPN = S × O × D
        </div>
      </div>

      {/* Right Editorial Copy (Bottom-Right Safe Area Clear) */}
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
            CMRP 2.2
          </span>
          <span style={{ fontSize: 26, fontWeight: 700, color: EDITORIAL.inkMuted }}>
            أكاديمية GridFix
          </span>
        </div>

        <div>
          <div style={{ fontSize: 74, fontWeight: 900, color: EDITORIAL.redline, fontFamily: IBM_MONO, lineHeight: 1 }}>
            FMEA
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 900, color: EDITORIAL.ink, margin: '14px 0 0', lineHeight: 1.2 }}>
            فخ رقم RPN القاتل!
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
          الشدة 10 أولاً قبل أي حساب
        </div>
      </div>
    </AbsoluteFill>
  );
};
