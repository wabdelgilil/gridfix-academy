import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from './tokens';

export const GridFixChannelBanner: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #F7F6F2 0%, #E9EEF5 100%)',
        fontFamily: IBM_ARABIC,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Full-bleed 2560x1440 Engineering Blueprint Grid (no black sidebars on desktop!) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(14,165,233,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,165,233,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Subtle architectural corner accents on outer desktop wings */}
      <div
        style={{
          position: 'absolute',
          left: -180,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 620,
          height: 620,
          borderRadius: '50%',
          border: '2px dashed rgba(14, 165, 233, 0.22)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: -180,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 620,
          height: 620,
          borderRadius: '50%',
          border: '2px dashed rgba(14, 165, 233, 0.22)',
        }}
      />

      {/* Top & Bottom subtle blue accent rules framing the 423px desktop strip */}
      <div
        style={{
          position: 'absolute',
          top: 508,
          left: 0,
          right: 0,
          height: 4,
          background: 'linear-gradient(90deg, transparent 0%, #0EA5E9 20%, #0EA5E9 80%, transparent 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 508,
          left: 0,
          right: 0,
          height: 4,
          background: 'linear-gradient(90deg, transparent 0%, #0EA5E9 20%, #0EA5E9 80%, transparent 100%)',
        }}
      />

      {/* YouTube Safe Center Band (1500 x 390 — Always visible on Mobile, Desktop & TV) */}
      <div
        dir="rtl"
        style={{
          position: 'relative',
          width: 1500,
          height: 390,
          padding: '24px 36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 44,
          boxSizing: 'border-box',
        }}
      >
        {/* Right: New GF Channel Logo inside Circular Precision Frame */}
        <div
          style={{
            width: 320,
            height: 320,
            borderRadius: '50%',
            overflow: 'hidden',
            border: `4px solid ${EDITORIAL.brandBlue}`,
            boxShadow: '0 14px 36px rgba(14, 165, 233, 0.22)',
            flexShrink: 0,
            backgroundColor: '#F7F6F2',
          }}
        >
          <Img
            src={staticFile('gridfix-gf-logo.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Center/Left: Channel Identity & Course Tracks */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
            padding: '8px 0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                fontFamily: IBM_MONO,
                fontSize: 20,
                fontWeight: 800,
                color: EDITORIAL.brandBlue,
                letterSpacing: '0.06em',
              }}
            >
              GRIDFIX ACADEMY // ARABIC ENGINEERING PLATFORM
            </span>
            <span
              style={{
                backgroundColor: SCADA.bg,
                color: SCADA.amber,
                fontFamily: IBM_MONO,
                fontSize: 18,
                fontWeight: 800,
                padding: '6px 16px',
                borderRadius: 8,
              }}
            >
              100% FREE
            </span>
          </div>

          <div>
            <h1
              style={{
                fontSize: 66,
                fontWeight: 900,
                color: EDITORIAL.ink,
                margin: 0,
                lineHeight: 1.15,
              }}
            >
              أكاديمية <span style={{ color: EDITORIAL.brandBlue }}>GridFix</span> الهندسية
            </h1>
            <p
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: EDITORIAL.inkMuted,
                margin: '10px 0 0',
              }}
            >
              شروحات هندسية تطبيقية بالعربية — الصيانة والموثوقية وإدارة المنشآت والأصول والمشاريع
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              {['CMRP', 'CFM', 'CAMA', 'PMP'].map((c) => (
                <span
                  key={c}
                  style={{
                    backgroundColor: SCADA.bg,
                    color: '#38BDF8',
                    fontFamily: IBM_MONO,
                    fontSize: 22,
                    fontWeight: 800,
                    padding: '8px 20px',
                    borderRadius: 10,
                    border: `1.5px solid ${EDITORIAL.brandBlue}`,
                  }}
                >
                  {c}
                </span>
              ))}
            </div>

            <div
              style={{
                backgroundColor: EDITORIAL.brandBlue,
                color: '#FFFFFF',
                fontFamily: IBM_MONO,
                fontSize: 24,
                fontWeight: 800,
                padding: '10px 24px',
                borderRadius: 12,
              }}
            >
              academy.gridfix.net
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
