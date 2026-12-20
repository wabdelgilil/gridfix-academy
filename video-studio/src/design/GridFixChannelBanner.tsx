import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from './tokens';

export const GridFixChannelBanner: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0E14',
        fontFamily: IBM_ARABIC,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Subtle 2560x1440 Full TV Background Grid & Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(56,189,248,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(14,165,233,0.18) 0%, rgba(10,14,20,0.92) 72%)',
        }}
      />

      {/* YouTube Safe Center Band (1546 x 423 — Always visible on Mobile, Desktop & TV) */}
      <div
        dir="rtl"
        style={{
          position: 'relative',
          width: 1500,
          height: 390,
          borderRadius: 24,
          background: 'linear-gradient(135deg, #F7F6F2 0%, #E9EEF5 100%)',
          border: `3px solid ${EDITORIAL.brandBlue}`,
          boxShadow: '0 24px 80px rgba(0, 0, 0, 0.55)',
          padding: '28px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 40,
          boxSizing: 'border-box',
        }}
      >
        {/* Right: New GF Channel Logo inside Circular Precision Frame */}
        <div
          style={{
            width: 310,
            height: 310,
            borderRadius: '50%',
            overflow: 'hidden',
            border: `4px solid ${EDITORIAL.brandBlue}`,
            boxShadow: '0 12px 32px rgba(14, 165, 233, 0.25)',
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
            padding: '6px 0',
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
                fontSize: 64,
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
