import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import type { VideoLang } from '../../v3/types';

export const ThumbnailCmrp21V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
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
        {/* Right Half (RTL): High-CTR Editorial Typography */}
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
              CMRP 2.1
            </span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 700, color: EDITORIAL.inkMuted }}>
              {BRAND_COPY.platformUrl}
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: IBM_MONO,
                fontSize: 102,
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: -3,
                direction: 'ltr',
                textAlign: lang === 'ar' ? 'right' : 'left',
              }}
            >
              <span style={{ color: EDITORIAL.redline }}>1×5</span>
              <span style={{ color: '#94A3B8', fontSize: 64 }}> = </span>
              <span style={{ color: '#0F766E' }}>A!</span>
            </div>
            <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15, marginTop: 14, color: EDITORIAL.ink }}>
              {lang === 'ar' ? 'تحليل الحرجية وتجاوز السلامة' : 'Asset Criticality & EHS Override'}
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
              ? 'باريتو 80/20 + مصفوفة الخطر + الازدواجية 1+1'
              : 'Pareto 80/20 + Risk Matrix + 1+1 Redundancy'}
          </div>
        </div>

        {/* Left Half (RTL): Matte SCADA PSV Override & Redundancy Proof */}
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
              PSV-101 // SAFETY OVERRIDE
            </text>

            {/* PSV Override Card */}
            <g transform="translate(20, 74)">
              <rect x={0} y={0} width={500} height={198} rx={18} fill="#7F1D1D" stroke="#EF4444" strokeWidth={4} />
              <rect x={20} y={20} width={136} height={42} rx={8} fill="#EF4444" />
              <text x={88} y={49} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                EHS = 5
              </text>
              <text x={480} y={52} textAnchor="end" fill="#FECACA" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                P = 1 (RARE)
              </text>
              <SvgBiText lang={lang} x={480} y={114} textAnchor="end" fill="#FFFFFF" fontSize={32} fontWeight={800}>
                {lang === 'ar' ? 'صمام الأمان (PSV)' : 'Pressure Safety Valve'}
              </SvgBiText>
              <text x={24} y={172} fill="#FCA5A5" fontSize={32} fontWeight={800} fontFamily={IBM_MONO}>
                1 × 5 ≠ C
              </text>
              <SvgBiText lang={lang} x={480} y={170} textAnchor="end" fill="#34D399" fontSize={26} fontWeight={800}>
                {lang === 'ar' ? 'فئة A تلقائياً!' : 'AUTO TIER A!'}
              </SvgBiText>
            </g>

            {/* Divider VS */}
            <g transform="translate(270, 312)">
              <circle cx={0} cy={0} r={28} fill="#1E293B" stroke="#FBBF24" strokeWidth={3} />
              <text x={0} y={9} textAnchor="middle" fill="#FBBF24" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                1+1
              </text>
            </g>

            {/* Redundancy Math Card */}
            <g transform="translate(20, 354)">
              <rect x={0} y={0} width={500} height={192} rx={18} fill="#064E3B" stroke="#10B981" strokeWidth={3.5} />
              <rect x={20} y={20} width={152} height={42} rx={8} fill="#10B981" />
              <text x={96} y={49} textAnchor="middle" fill="#0F172A" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                STANDBY
              </text>
              <text x={480} y={52} textAnchor="end" fill="#A7F3D0" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                P-101 A / B
              </text>
              <text x={480} y={108} textAnchor="end" fill="#FFFFFF" fontSize={30} fontWeight={800} fontFamily={IBM_MONO}>
                95.0% → 99.75%
              </text>
              <text x={24} y={162} fill="#34D399" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                TIER A → B
              </text>
              <SvgBiText lang={lang} x={480} y={162} textAnchor="end" fill="#D1FAE5" fontSize={22} fontWeight={700}>
                {lang === 'ar' ? 'توفير 1.04M$/سنة' : 'Saves $1.04M/yr'}
              </SvgBiText>
            </g>

            <text x={270} y={596} textAnchor="middle" fill="#FBBF24" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
              PARETO 80/20 • INSURANCE SPARES • RIME
            </text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
