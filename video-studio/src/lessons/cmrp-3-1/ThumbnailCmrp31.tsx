import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ThumbnailCmrp31: React.FC = () => {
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
          THEORY OF CONSTRAINTS
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 16, fontFamily: IBM_MONO, fontSize: 22, color: '#38BDF8', fontWeight: 800 }}>
            WASHING: 160 / MIN
          </div>
          <div style={{ backgroundColor: '#2A0E14', border: `3px solid ${SCADA.red}`, borderRadius: 10, padding: 16, fontFamily: IBM_MONO, fontSize: 24, color: '#FCA5A5', fontWeight: 900 }}>
            FILLING: 80 / MIN (BOTTLENECK!)
          </div>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 16, fontFamily: IBM_MONO, fontSize: 22, color: SCADA.emerald, fontWeight: 800 }}>
            OUTPUT = 80 / MIN
          </div>
        </div>

        <div style={{ fontFamily: IBM_MONO, fontSize: 20, fontWeight: 800, color: SCADA.red }}>
          LOSS = $24,000 / HR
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
            CMRP 3.1
          </span>
          <span style={{ fontSize: 26, fontWeight: 700, color: EDITORIAL.inkMuted }}>
            أكاديمية GridFix
          </span>
        </div>

        <div>
          <div style={{ fontSize: 74, fontWeight: 900, color: EDITORIAL.redline, fontFamily: IBM_MONO, lineHeight: 1 }}>
            TOC
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 900, color: EDITORIAL.ink, margin: '14px 0 0', lineHeight: 1.2 }}>
            سر نقاط الاختناق في المصانع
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
          الطبلة والمخزن والحبل (DBR)
        </div>
      </div>
    </AbsoluteFill>
  );
};
