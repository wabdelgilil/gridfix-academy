import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import type { VideoLang } from '../../v3/types';

export const ThumbnailCmrp22V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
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
          gridTemplateColumns: '1.06fr 0.94fr',
          overflow: 'hidden',
        }}
      >
        {/* Right Half (RTL): Editorial Typography */}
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
              CMRP 2.2
            </span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 700, color: EDITORIAL.inkMuted }}>
              {BRAND_COPY.platformUrl}
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: IBM_MONO,
                fontSize: 100,
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: -3,
                direction: 'ltr',
                textAlign: lang === 'ar' ? 'right' : 'left',
              }}
            >
              <span style={{ color: EDITORIAL.redline }}>60</span>
              <span style={{ color: '#94A3B8', fontSize: 54 }}> vs </span>
              <span style={{ color: '#0F766E' }}>180</span>
            </div>
            <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15, marginTop: 14, color: EDITORIAL.ink }}>
              {lang === 'ar' ? 'فخ رقم RPN!' : 'The RPN Trap!'}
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
              ? 'FMEA & FMECA + معيار AIAG-VDA AP'
              : 'FMEA & FMECA + AIAG-VDA AP Matrix'}
          </div>
        </div>

        {/* Left Half (RTL): Matte SCADA Ticket Duel */}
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
              RPN = S × O × D  |  AP (H / M / L)
            </text>

            {/* #1 Winner: Boiler PSV */}
            <g transform="translate(20, 74)">
              <rect x={0} y={0} width={500} height={198} rx={18} fill="#4C0519" stroke="#F43F5E" strokeWidth={4} />
              <rect x={20} y={20} width={142} height={42} rx={8} fill="#F43F5E" />
              <text x={91} y={49} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                AP = HIGH
              </text>
              <text x={480} y={52} textAnchor="end" fill="#FECDD3" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                PSV • S = 10
              </text>
              <SvgBiText lang={lang} x={480} y={114} textAnchor="end" fill="#FFFFFF" fontSize={32} fontWeight={800}>
                {lang === 'ar' ? 'صمام أمان الغلاية' : 'Boiler Safety Valve'}
              </SvgBiText>
              <text x={24} y={172} fill="#FB7185" fontSize={32} fontWeight={800} fontFamily={IBM_MONO}>
                10×2×3 = 60
              </text>
              <SvgBiText lang={lang} x={480} y={170} textAnchor="end" fill="#FFE4E6" fontSize={22} fontWeight={700}>
                {lang === 'ar' ? 'يتصدر فوراً!' : 'PRIORITY #1!'}
              </SvgBiText>
            </g>

            {/* VS Badge */}
            <g transform="translate(270, 312)">
              <circle cx={0} cy={0} r={28} fill="#1E293B" stroke="#FBBF24" strokeWidth={3} />
              <text x={0} y={9} textAnchor="middle" fill="#FBBF24" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                VS
              </text>
            </g>

            {/* #2 Oil Cover Gasket */}
            <g transform="translate(20, 354)">
              <rect x={0} y={0} width={500} height={192} rx={18} fill="#171A21" stroke="#10B981" strokeWidth={3.5} />
              <rect x={20} y={20} width={142} height={42} rx={8} fill="#0F766E" />
              <text x={91} y={49} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                AP = LOW
              </text>
              <text x={480} y={52} textAnchor="end" fill="#A7F3D0" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                GASKET • S = 3
              </text>
              <SvgBiText lang={lang} x={480} y={102} textAnchor="end" fill="#CBD5E1" fontSize={30} fontWeight={800}>
                {lang === 'ar' ? 'تسريب جوان زيت خفيف' : 'Minor Oil Drip'}
              </SvgBiText>
              <text x={24} y={160} fill="#34D399" fontSize={26} fontWeight={800} fontFamily={IBM_MONO}>
                3×10×6 = 180
              </text>

              <g transform="translate(384, 150) rotate(-5)">
                <rect x={-107} y={-24} width={214} height={48} rx={10} fill="rgba(6,78,59,0.95)" stroke="#6EE7B7" strokeWidth={2.2} />
                <SvgBiText lang={lang} x={0} y={8} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                  {lang === 'ar' ? 'مؤجل بالعمرة' : 'PLANNED PM'}
                </SvgBiText>
              </g>
            </g>

            {/* Bottom Note */}
            <text x={270} y={596} textAnchor="middle" fill="#FBBF24" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
              S = 9–10 FIRST • REDESIGN → O → D
            </text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
