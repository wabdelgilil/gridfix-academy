import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import type { VideoLang } from '../../v3/types';

export const ThumbnailCmrp24V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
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
        {/* Right Half (RTL): Editorial High-CTR Headline */}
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
              CMRP 2.4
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
                lineHeight: 0.96,
                letterSpacing: -3,
                direction: 'ltr',
                textAlign: lang === 'ar' ? 'right' : 'left',
              }}
            >
              <span style={{ color: '#0F766E' }}>β</span>
              <span style={{ color: '#94A3B8', fontSize: 56 }}> & </span>
              <span style={{ color: EDITORIAL.redline }}>η</span>
              <span style={{ color: '#94A3B8', fontSize: 44 }}> = 63.2%</span>
            </div>
            <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.15, marginTop: 14, color: EDITORIAL.ink }}>
              {lang === 'ar' ? 'تحليل ويبول ببساطة!' : 'Weibull Made Clear!'}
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
              ? 'الـ 10 طلمبات + عمر B10 + الإتاحة Ai/Ao + المزيج المثالي'
              : '10-Pump Lab + B10 + Ai/Ao + Optimal Mix'}
          </div>
        </div>

        {/* Left Half (RTL): Matte SCADA Weibull Survival Pin + Stamp */}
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
            <text x={270} y={44} textAnchor="middle" fill="#38BDF8" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
              R(η) = 36.8%  •  F(η) = 63.2%
            </text>

            {/* Dark Chart Box */}
            <g transform="translate(24, 72)">
              <rect x={0} y={0} width={492} height={360} rx={16} fill="#0F172A" stroke="#334155" strokeWidth={3} />
              {[90, 180, 270].map((gy) => (
                <line key={gy} x1={24} y1={gy} x2={468} y2={gy} stroke="#1E293B" strokeDasharray="5 5" />
              ))}

              {/* Fixed Pin Dashed Crosshair */}
              <line x1={24} y1={226} x2={316} y2={226} stroke="#FB7185" strokeWidth={2.5} strokeDasharray="7 5" />
              <line x1={316} y1={226} x2={316} y2={336} stroke="#FB7185" strokeWidth={2.5} strokeDasharray="7 5" />

              {/* Three Curves */}
              <path d="M 24 36 C 140 50, 210 150, 316 226 C 390 280, 440 315, 468 330" fill="none" stroke="#10B981" strokeWidth={6} strokeLinecap="round" />
              <path d="M 24 36 Q 170 120 316 226 Q 400 285 468 310" fill="none" stroke="#38BDF8" strokeWidth={4.5} strokeLinecap="round" />
              <path d="M 24 36 Q 110 185 316 226 Q 410 250 468 268" fill="none" stroke="#F59E0B" strokeWidth={4} strokeLinecap="round" />

              {/* Anchor Pin Dot */}
              <circle cx={316} cy={226} r={18} fill="#E11D48" opacity={0.35} />
              <circle cx={316} cy={226} r={9} fill="#FB7185" stroke="#FFFFFF" strokeWidth={2.5} />

              <text x={32} y={214} fill="#FB7185" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                F(η) = 63.2%
              </text>
              <text x={316} y={352} textAnchor="middle" fill="#FCA5A5" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                t = η
              </text>
            </g>

            {/* Bottom Callout Pill + Stamp */}
            <g transform="translate(24, 462)">
              <rect x={0} y={0} width={492} height={116} rx={16} fill="#171A21" stroke="#10B981" strokeWidth={3} />
              <SvgBiText lang={lang} x={464} y={48} textAnchor="end" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                {lang === 'ar' ? 'ليست 50% أبداً — بدّل عند B10!' : 'Never 50% — Replace at B10!'}
              </SvgBiText>
              <text x={28} y={90} fill="#34D399" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                SMRP: 90% PROACTIVE
              </text>

              <g transform="translate(384, 82) rotate(-5)">
                <rect x={-96} y={-22} width={192} height={44} rx={8} fill="rgba(190,18,60,0.95)" stroke="#FECDD3" strokeWidth={2} />
                <SvgBiText lang={lang} x={0} y={8} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                  {lang === 'ar' ? 'η ≠ 50%' : 'η ≠ 50%'}
                </SvgBiText>
              </g>
            </g>

            <text x={270} y={604} textAnchor="middle" fill="#FBBF24" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
              WORLD-CLASS AVAILABILITY ≥ 98%
            </text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
