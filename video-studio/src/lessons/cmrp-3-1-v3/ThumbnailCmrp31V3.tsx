import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import type { VideoLang } from '../../v3/types';

export const ThumbnailCmrp31V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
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
              CMRP 3.1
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
              <span style={{ color: '#0284C7' }}>160</span>
              <span style={{ color: '#94A3B8', fontSize: 56 }}> → </span>
              <span style={{ color: '#D97706' }}>80</span>
            </div>
            <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15, marginTop: 14, color: EDITORIAL.ink }}>
              {lang === 'ar' ? 'فخ نقطة الاختناق!' : 'The Bottleneck Trap!'}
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
              ? 'نظرية القيود TOC + خطوات التركيز الـ 5 + DBR'
              : 'TOC + 5 Focusing Steps + DBR Control'}
          </div>
        </div>

        {/* Left Half (RTL): Matte SCADA Bottleneck Bar Chart */}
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
              T = min(160, 80, 110, 130) = 80
            </text>

            {/* Ceiling Line */}
            <line x1={30} y1={314} x2={510} y2={314} stroke="#FBBF24" strokeWidth={3.5} strokeDasharray="12 8" />

            {[
              { lbl: lang === 'ar' ? 'غسيل' : 'Wash', val: 160, col: '#F43F5E' },
              { lbl: lang === 'ar' ? 'تعبئة' : 'Fill', val: 80, col: '#D97706' },
              { lbl: lang === 'ar' ? 'تغطية' : 'Cap', val: 110, col: '#0284C7' },
              { lbl: lang === 'ar' ? 'تغليف' : 'Pack', val: 130, col: '#0284C7' },
            ].map((b, i) => {
              const bx = 42 + i * 118;
              const bh = b.val * 2.05;
              const by = 478 - bh;
              return (
                <g key={i}>
                  <rect x={bx} y={by} width={96} height={bh} rx={10} fill={b.col} stroke="#F8FAFC" strokeWidth={2.5} />
                  <text x={bx + 48} y={by + 36} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                    {b.val}
                  </text>
                  <SvgBiText lang={lang} x={bx + 48} y={512} textAnchor="middle" fill="#E2E8F0" fontSize={20} fontWeight={800}>
                    {b.lbl}
                  </SvgBiText>
                </g>
              );
            })}

            {/* Ceiling Pill rendered AFTER bars cleanly above Bar 2 (80) */}
            <rect x={144} y={266} width={128} height={34} rx={8} fill="#0F172A" stroke="#FBBF24" strokeWidth={2} />
            <text x={208} y={289} textAnchor="middle" fill="#FBBF24" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
              MAX: 80 BPM
            </text>

            {/* Rotated Stamp */}
            <g transform="translate(362, 130) rotate(-6)">
              <rect x={-152} y={-28} width={304} height={56} rx={10} fill="rgba(190,18,60,0.95)" stroke="#FECDD3" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={0} y={9} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                {lang === 'ar' ? 'عائد الـ 200 ألف = صفر!' : '$200k = $0 ROI!'}
              </SvgBiText>
            </g>

            {/* Bottom Revenue Highlight */}
            <rect x={30} y={540} width={480} height={60} rx={12} fill="#064E3B" stroke="#10B981" strokeWidth={2.5} />
            <text x={270} y={578} textAnchor="middle" fill="#34D399" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
              1 LOST HR AT FILLER = $24,000
            </text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
