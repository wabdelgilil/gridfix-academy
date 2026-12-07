import React from 'react';
import { AbsoluteFill } from 'remotion';
import { SteelGauge3D } from '../../design/SteelGauge3D';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

/**
 * 1280x720 YouTube Thumbnail for CMRP 1.2.
 * Bottom-right corner intentionally kept clean so YouTube's duration badge never overlaps text.
 */
export const ThumbnailCmrp12: React.FC = () => {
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
        {/* Right Half (RTL): High-CTR Editorial Copy (Bottom-right kept clear for YT timestamp!) */}
        <div
          style={{
            padding: '36px 42px 72px',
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
              CMRP 1.2
            </span>
            <span style={{ fontSize: 22, fontWeight: 700, color: EDITORIAL.inkMuted }}>
              أكاديمية GridFix
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: IBM_MONO,
                fontSize: 118,
                fontWeight: 700,
                color: EDITORIAL.redline,
                lineHeight: 0.92,
                letterSpacing: -3,
              }}
            >
              100x
            </div>
            <div style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.18, marginTop: 12 }}>
              تكلفة التأخر عن النقطة P!
            </div>
          </div>

          <div
            style={{
              backgroundColor: EDITORIAL.ink,
              color: '#FFFFFF',
              padding: '15px 24px',
              fontSize: 28,
              fontWeight: 700,
              alignSelf: 'flex-start',
            }}
          >
            منحنى P-F وقاعدة نصف الفاصل
          </div>
        </div>

        {/* Left Half (RTL): Matte SCADA P-F Curve + 3D Steel Gauge */}
        <div
          style={{
            backgroundColor: SCADA.bg,
            borderRight: `2px solid ${EDITORIAL.ink}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '26px 26px',
            backgroundImage: `
              linear-gradient(to right, ${SCADA.grid} 1px, transparent 1px),
              linear-gradient(to bottom, ${SCADA.grid} 1px, transparent 1px)
            `,
            backgroundSize: '32px 32px',
          }}
        >
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', fontFamily: IBM_MONO, fontSize: 16, fontWeight: 700, direction: 'ltr' }}>
            <span style={{ color: SCADA.emerald }}>POINT P: 1x</span>
            <span style={{ color: SCADA.red }}>POINT F: 100x</span>
          </div>

          {/* Crisp Mini P-F Curve Visual */}
          <svg width="420" height="230" viewBox="0 0 420 230" style={{ direction: 'ltr' }}>
            <line x1="24" y1="205" x2="395" y2="205" stroke="#475569" strokeWidth="2" />
            <line x1="24" y1="205" x2="24" y2="20" stroke="#475569" strokeWidth="2" />
            <path d="M 30 48 L 130 48 C 225 50, 300 95, 375 198" fill="none" stroke="#F1F5F9" strokeWidth="5" />
            <circle cx="140" cy="50" r="10" fill={SCADA.emerald} stroke="#FFFFFF" strokeWidth="3" />
            <text x="140" y="30" textAnchor="middle" fill={SCADA.emerald} fontSize="16" fontFamily={IBM_MONO} fontWeight="700">
              P (1x)
            </text>
            <circle cx="348" cy="166" r="10" fill={SCADA.red} stroke="#FFFFFF" strokeWidth="3" />
            <text x="348" y="144" textAnchor="middle" fill={SCADA.red} fontSize="16" fontFamily={IBM_MONO} fontWeight="700">
              F (100x)
            </text>
          </svg>

          <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1.5px solid ${SCADA.border}`, paddingTop: 14 }}>
            <div style={{ fontFamily: IBM_MONO, direction: 'ltr' }}>
              <div style={{ fontSize: 14, color: SCADA.muted }}>INSPECTION RULE</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: SCADA.amber }}>≤ (P-F) / 2</div>
            </div>
            <SteelGauge3D value={95} size={135} idSuffix="thumb12" />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
