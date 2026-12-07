import React from 'react';
import { AbsoluteFill } from 'remotion';
import { MachinedPump3D } from '../../design/MachinedPump3D';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ThumbnailCmrp11: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.paper,
        color: EDITORIAL.ink,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        backgroundImage: `
          linear-gradient(to right, ${EDITORIAL.grid} 1px, transparent 1px),
          linear-gradient(to bottom, ${EDITORIAL.grid} 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 22,
          border: `2px solid ${EDITORIAL.ink}`,
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          overflow: 'hidden',
        }}
      >
        {/* Right Half (RTL): High-CTR Editorial Typography */}
        <div
          style={{
            padding: '38px 42px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: EDITORIAL.paper,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                backgroundColor: EDITORIAL.brandBlue,
                color: '#FFFFFF',
                fontFamily: IBM_MONO,
                fontSize: 22,
                fontWeight: 700,
                padding: '6px 16px',
              }}
            >
              CMRP 1.1
            </span>
            <span style={{ fontSize: 22, fontWeight: 700, color: EDITORIAL.inkMuted }}>
              أكاديمية GridFix
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: IBM_MONO,
                fontSize: 132,
                fontWeight: 700,
                color: EDITORIAL.redline,
                lineHeight: 0.9,
                letterSpacing: -4,
              }}
            >
              89%
            </div>
            <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.15, marginTop: 12 }}>
              من الأعطال عشوائية!
            </div>
          </div>

          <div
            style={{
              backgroundColor: EDITORIAL.ink,
              color: '#FFFFFF',
              padding: '16px 24px',
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            لماذا تفشل العمرة الوقائية بالزمن؟
          </div>
        </div>

        {/* Left Half (RTL): Matte SCADA Panel + 3D Machined Pump */}
        <div
          style={{
            backgroundColor: SCADA.bg,
            borderRight: `2px solid ${EDITORIAL.ink}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '28px 24px',
            backgroundImage: `
              linear-gradient(to right, ${SCADA.grid} 1px, transparent 1px),
              linear-gradient(to bottom, ${SCADA.grid} 1px, transparent 1px)
            `,
            backgroundSize: '32px 32px',
          }}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: IBM_MONO,
              fontSize: 16,
              fontWeight: 700,
              direction: 'ltr',
            }}
          >
            <span style={{ color: SCADA.amber }}>NOWLAN &amp; HEAP</span>
            <span style={{ color: SCADA.red }}>68% INFANT MORTALITY</span>
          </div>

          <MachinedPump3D
            impellerDeg={24}
            flowOffset={12}
            mode="fault"
            width={410}
            height={365}
            sensorLabel="OVERHAUL RISK"
          />

          {/* Mini Curve F vs A Comparison Strip */}
          <div
            style={{
              width: '100%',
              borderTop: `1.5px solid ${SCADA.border}`,
              paddingTop: 14,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: IBM_MONO,
              fontSize: 18,
              fontWeight: 700,
              direction: 'ltr',
            }}
          >
            <span style={{ color: SCADA.brandBlue }}>BATHTUB: 4%</span>
            <span style={{ color: SCADA.emerald }}>CBM SAVINGS: 92%</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
