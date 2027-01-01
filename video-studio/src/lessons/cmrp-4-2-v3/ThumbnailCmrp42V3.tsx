import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import type { VideoLang } from '../../v3/types';

export const ThumbnailCmrp42V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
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
              CMRP 4.2
            </span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 700, color: EDITORIAL.inkMuted }}>
              {BRAND_COPY.platformUrl}
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: IBM_MONO,
                fontSize: 108,
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: -3,
                direction: 'ltr',
                textAlign: lang === 'ar' ? 'right' : 'left',
              }}
            >
              <span style={{ color: '#0F766E' }}>81</span>
              <span style={{ color: '#94A3B8', fontSize: 58 }}> vs </span>
              <span style={{ color: EDITORIAL.redline }}>6</span>
            </div>
            <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.15, marginTop: 14, color: EDITORIAL.ink }}>
              {lang === 'ar' ? 'وداعاً للصوت الأعلى!' : 'Stop Loudest Voice!'}
            </div>
          </div>

          <div
            style={{
              backgroundColor: EDITORIAL.ink,
              color: '#FFFFFF',
              padding: '15px 22px',
              fontSize: 27,
              fontWeight: 800,
            }}
          >
            {lang === 'ar'
              ? 'مصفوفة RIME + بوابة الفرز + التراكم بالأسابيع'
              : 'RIME Matrix + 15-Min Triage + Crew-Weeks'}
          </div>
        </div>

        {/* Left Half (RTL): Matte SCADA Live Ticket Duel Graphic */}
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
              RIME = ECR × WCR (1..100)
            </text>

            {/* #1 Winner Ticket: Boiler Pump */}
            <g transform="translate(20, 74)">
              <rect x={0} y={0} width={500} height={198} rx={18} fill="#064E3B" stroke="#10B981" strokeWidth={4} />
              <rect x={20} y={20} width={116} height={42} rx={8} fill="#10B981" />
              <text x={78} y={49} textAnchor="middle" fill="#0F172A" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                #1 • P1
              </text>
              <text x={480} y={52} textAnchor="end" fill="#A7F3D0" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                BLR-P101
              </text>
              <SvgBiText lang={lang} x={480} y={114} textAnchor="end" fill="#FFFFFF" fontSize={32} fontWeight={800}>
                {lang === 'ar' ? 'طلمبة الغلاية الرئيسية' : 'Boiler Feed Pump'}
              </SvgBiText>
              <text x={24} y={172} fill="#34D399" fontSize={34} fontWeight={800} fontFamily={IBM_MONO}>
                9 × 9 = 81
              </text>
              <SvgBiText lang={lang} x={480} y={170} textAnchor="end" fill="#D1FAE5" fontSize={22} fontWeight={700}>
                {lang === 'ar' ? 'أولوية قصوى فوراً' : 'DISPATCH FIRST'}
              </SvgBiText>
            </g>

            {/* Arrow Flip Indicator */}
            <g transform="translate(270, 312)">
              <circle cx={0} cy={0} r={28} fill="#1E293B" stroke="#FBBF24" strokeWidth={3} />
              <text x={0} y={9} textAnchor="middle" fill="#FBBF24" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                VS
              </text>
            </g>

            {/* #4 Blocked Ticket: Office AC */}
            <g transform="translate(20, 354)">
              <rect x={0} y={0} width={500} height={192} rx={18} fill="#171A21" stroke="#EF4444" strokeWidth={3.5} />
              <rect x={20} y={20} width={116} height={42} rx={8} fill="#475569" />
              <text x={78} y={49} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                #4 • P4
              </text>
              <text x={480} y={52} textAnchor="end" fill="#94A3B8" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                ADM-AC02
              </text>
              <SvgBiText lang={lang} x={480} y={96} textAnchor="end" fill="#CBD5E1" fontSize={30} fontWeight={800}>
                {lang === 'ar' ? 'تكييف مكتب المدير' : 'Executive Office AC'}
              </SvgBiText>
              <text x={24} y={162} fill="#F87171" fontSize={34} fontWeight={800} fontFamily={IBM_MONO}>
                2 × 3 = 6
              </text>

              {/* Rotated Crimson Stamp positioned cleanly right of score */}
              <g transform="translate(366, 150) rotate(-6)">
                <rect x={-118} y={-26} width={236} height={52} rx={10} fill="rgba(190,18,60,0.95)" stroke="#FECDD3" strokeWidth={2.5} />
                <SvgBiText lang={lang} x={0} y={9} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? 'مرفوض القفز!' : 'DEFERRED P4!'}
                </SvgBiText>
              </g>
            </g>

            {/* Bottom Benchmark Strip */}
            <text x={270} y={596} textAnchor="middle" fill="#FBBF24" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
              SMRP TARGET: 2–4 WEEKS BACKLOG • 85% PROACTIVE
            </text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
