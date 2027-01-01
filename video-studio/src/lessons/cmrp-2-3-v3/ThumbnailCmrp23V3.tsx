import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import type { VideoLang } from '../../v3/types';

export const ThumbnailCmrp23V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.paper,
        color: EDITORIAL.ink,
        fontFamily: IBM_ARABIC,
        direction: lang === 'ar' ? 'rtl' : 'ltr',
        backgroundImage: `
          linear-gradient(to right, ${EDITORIAL.grid} 1px, transparent 1px),
          linear-gradient(to bottom, ${EDITORIAL.grid} 1px, transparent 1px)
        `,
        backgroundSize: '36px 36px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 20,
          border: `2.5px solid ${EDITORIAL.ink}`,
          display: 'grid',
          gridTemplateColumns: '1.08fr 0.92fr',
          overflow: 'hidden',
        }}
      >
        {/* Right Half (RTL): Editorial Headline */}
        <div
          style={{
            padding: '34px 40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: EDITORIAL.paper,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                backgroundColor: EDITORIAL.brandBlue,
                color: '#FFFFFF',
                fontFamily: IBM_MONO,
                fontSize: 21,
                fontWeight: 800,
                padding: '6px 16px',
              }}
            >
              CMRP 2.3
            </span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 700, color: EDITORIAL.inkMuted }}>
              {BRAND_COPY.platformUrl}
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: IBM_MONO,
                fontSize: 88,
                fontWeight: 800,
                lineHeight: 0.98,
                letterSpacing: -2,
                direction: 'ltr',
                textAlign: lang === 'ar' ? 'right' : 'left',
              }}
            >
              <span style={{ color: '#0F766E' }}>2 mo</span>
              <span style={{ color: '#94A3B8', fontSize: 48 }}> vs </span>
              <span style={{ color: EDITORIAL.redline }}>12 mo</span>
            </div>
            <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15, marginTop: 14, color: EDITORIAL.ink }}>
              {lang === 'ar' ? 'سر الأعطال المخفية!' : 'Silent Failure Trap!'}
            </div>
          </div>

          <div
            style={{
              backgroundColor: EDITORIAL.ink,
              color: '#FFFFFF',
              padding: '15px 22px',
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            {lang === 'ar'
              ? 'صيانة الاعتمادية RCM + الأسئلة السبعة + معادلة FFI'
              : 'RCM Logic + SAE JA1011 7 Questions + FFI Math'}
          </div>
        </div>

        {/* Left Half (RTL): SCADA PRV-401 Graphic */}
        <div
          style={{
            backgroundColor: SCADA.bg,
            borderRight: lang === 'ar' ? `2.5px solid ${EDITORIAL.ink}` : undefined,
            borderLeft: lang === 'en' ? `2.5px solid ${EDITORIAL.ink}` : undefined,
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundImage: `
              linear-gradient(to right, ${SCADA.grid} 1px, transparent 1px),
              linear-gradient(to bottom, ${SCADA.grid} 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
          }}
        >
          <svg viewBox="0 0 540 620" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            <text x={270} y={42} textAnchor="middle" fill="#38BDF8" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
              FFI = 2 × (1 − A) × MTBF
            </text>

            {/* Safe FFT Card */}
            <g transform="translate(20, 74)">
              <rect x={0} y={0} width={500} height={198} rx={18} fill="#064E3B" stroke="#10B981" strokeWidth={4} />
              <rect x={20} y={20} width={144} height={42} rx={8} fill="#10B981" />
              <text x={92} y={49} textAnchor="middle" fill="#0F172A" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                FFT: 2 MO
              </text>
              <text x={480} y={52} textAnchor="end" fill="#A7F3D0" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                PRV-401
              </text>
              <SvgBiText lang={lang} x={480} y={114} textAnchor="end" fill="#FFFFFF" fontSize={31} fontWeight={800}>
                {lang === 'ar' ? 'تقريب للأسفل = أمان' : 'Round Down = Safe'}
              </SvgBiText>
              <text x={24} y={172} fill="#34D399" fontSize={34} fontWeight={800} fontFamily={IBM_MONO}>
                A = 99.17%
              </text>
              <SvgBiText lang={lang} x={480} y={170} textAnchor="end" fill="#D1FAE5" fontSize={22} fontWeight={700}>
                {lang === 'ar' ? 'أعلى من 99%' : 'ABOVE 99%'}
              </SvgBiText>
            </g>

            {/* VS Badge */}
            <g transform="translate(270, 312)">
              <circle cx={0} cy={0} r={28} fill="#1E293B" stroke="#FBBF24" strokeWidth={3} />
              <text x={0} y={9} textAnchor="middle" fill="#FBBF24" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                VS
              </text>
            </g>

            {/* Annual Trap Card */}
            <g transform="translate(20, 354)">
              <rect x={0} y={0} width={500} height={192} rx={18} fill="#171A21" stroke="#EF4444" strokeWidth={3.5} />
              <rect x={20} y={20} width={144} height={42} rx={8} fill="#475569" />
              <text x={92} y={49} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                FFT: 12 MO
              </text>
              <text x={480} y={52} textAnchor="end" fill="#94A3B8" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                ANNUAL
              </text>
              <SvgBiText lang={lang} x={480} y={96} textAnchor="end" fill="#CBD5E1" fontSize={30} fontWeight={800}>
                {lang === 'ar' ? 'اختبار سنوي فقط' : 'Annual Test Only'}
              </SvgBiText>
              <text x={24} y={162} fill="#F87171" fontSize={34} fontWeight={800} fontFamily={IBM_MONO}>
                A = 95.0%
              </text>

              <g transform="translate(366, 150) rotate(-6)">
                <rect x={-118} y={-26} width={236} height={52} rx={10} fill="rgba(190,18,60,0.95)" stroke="#FECDD3" strokeWidth={2.5} />
                <SvgBiText lang={lang} x={0} y={9} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? 'فشل مزدوج!' : 'HIGH RISK!'}
                </SvgBiText>
              </g>
            </g>

            <text x={270} y={596} textAnchor="middle" fill="#FBBF24" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
              SAE JA1011 • 89% RANDOM • 11% WEAR-OUT
            </text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
