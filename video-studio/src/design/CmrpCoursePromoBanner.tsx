import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { IBM_ARABIC, IBM_MONO, SCADA } from './tokens';

export const CmrpCoursePromoBanner: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070B10',
        fontFamily: IBM_ARABIC,
        overflow: 'hidden',
      }}
    >
      {/* 3D Industrial Cutaway Artwork Background */}
      <Img
        src={staticFile('promo-cmrp-bg.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Right-side contrast gradient for razor-sharp Arabic readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(7,11,16,0.10) 0%, rgba(7,11,16,0.72) 44%, rgba(7,11,16,0.94) 68%, rgba(7,11,16,0.98) 100%)',
        }}
      />

      {/* Top accent bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 5,
          background: 'linear-gradient(90deg, #38BDF8 0%, #F59E0B 50%, #EF4444 100%)',
        }}
      />

      {/* Main RTL Content Overlay (Right 62% of frame) */}
      <div
        dir="rtl"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: '63%',
          padding: '38px 46px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        {/* Top Row: Brand + Free YouTube Pill */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              border: '1.5px solid rgba(56, 189, 248, 0.5)',
              borderRadius: 10,
              padding: '7px 16px',
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 800, color: '#F8FAFC' }}>أكاديمية GridFix</span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 13, fontWeight: 700, color: '#38BDF8' }}>CMRP</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#DC2626',
              borderRadius: 999,
              padding: '7px 16px',
              boxShadow: '0 6px 20px rgba(220, 38, 38, 0.45)',
            }}
          >
            <span style={{ fontSize: 14, color: '#FFFFFF', fontWeight: 900 }}>▶</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>21 حلقة مجانية على يوتيوب</span>
          </div>
        </div>

        {/* Center Hook Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            dir="ltr"
            style={{
              display: 'inline-flex',
              alignSelf: 'flex-start',
              alignItems: 'center',
              gap: 10,
              backgroundColor: 'rgba(245, 158, 11, 0.14)',
              border: '1px solid rgba(245, 158, 11, 0.55)',
              borderRadius: 8,
              padding: '5px 14px',
            }}
          >
            <span style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 800, color: SCADA.amber }}>
              89% RANDOM FAILURES // SMRP 5 PILLARS
            </span>
          </div>

          <h1
            style={{
              fontSize: 52,
              fontWeight: 900,
              color: '#FFFFFF',
              margin: 0,
              lineHeight: 1.18,
              textShadow: '0 4px 24px rgba(0,0,0,0.65)',
            }}
          >
            أتقِن هندسة الموثوقية
            <br />
            <span style={{ color: '#38BDF8' }}>واحصل على شهادة CMRP</span>
          </h1>

          <p
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: '#CBD5E1',
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            من أنماط الأعطال وWeibull إلى الجدولة والتكلفة — بالعربية وبأدوات تفاعلية
          </p>
        </div>

        {/* Bottom CTA & Features */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {[
              '21 حلقة شرح عملي',
              'محاكيات تفاعلية بالأرقام',
              'محاكي امتحان 110 سؤالاً / 150 دقيقة',
            ].map((pill) => (
              <span
                key={pill}
                style={{
                  backgroundColor: 'rgba(30, 41, 59, 0.85)',
                  border: '1px solid rgba(148, 163, 184, 0.3)',
                  color: '#E2E8F0',
                  borderRadius: 8,
                  padding: '6px 14px',
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                ✓ {pill}
              </span>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'linear-gradient(90deg, rgba(14,165,233,0.22) 0%, rgba(15,23,42,0.92) 100%)',
              border: '1.5px solid rgba(56, 189, 248, 0.55)',
              borderRadius: 12,
              padding: '12px 20px',
            }}
          >
            <span style={{ fontSize: 19, fontWeight: 800, color: '#FFFFFF' }}>
              ابدأ التعلم مجاناً الآن
            </span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 17, fontWeight: 800, color: '#38BDF8' }}>
              academy.gridfix.net/cmrp
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
