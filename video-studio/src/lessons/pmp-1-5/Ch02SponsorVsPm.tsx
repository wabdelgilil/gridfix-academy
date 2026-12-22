import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02SponsorVsPm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 26, fps, config: SPRING_CRISP });
  const coinY = interpolate((frame % 60) / 60, [0, 1], [155, 230]);

  return (
    <PmpDossierSheet
      title="الراعي (Sponsor) مقابل مدير المشروع (PM)"
      sectionTag="GOVERNANCE ROLES"
      sheetLabel="PMP 1.5 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={380} x2={1160} y2={380} stroke="#CBD5E1" strokeWidth={3} />

          {/* ================= LEFT: SPONSOR (VAULT, FUNDING & SHIELD) ================= */}
          <g opacity={leftEnter}>
            <rect x={85} y={135} width={135} height={95} rx={8} fill="#78350F" stroke={PMP_THEME.gold} strokeWidth={3.5} />
            <circle cx={152} cy={182} r={24} fill="none" stroke="#FCD34D" strokeWidth={4} />
            <text x={152} y={189} textAnchor="middle" fill="#FDE68A" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              $$$
            </text>
            <circle cx={152} cy={coinY} r={12} fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={2} />

            {/* Sponsor Character */}
            <CartoonCharacter x={320} y={310} scale={1.15} role="sponsor" mood="happy" facing="right" holding="key" />
            <CartoonSpeechBubble x={320} y={145} w={180} text="أموّل وأحمي المشروع!" color="#92400E" bg="#FEF3C7" />

            {/* Protective Shield */}
            <path d="M 415 240 L 455 256 V 288 C 455 312, 415 328, 415 328 C 415 328, 375 312, 375 288 V 256 Z" fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={2.5} />
            <text x={415} y={290} textAnchor="middle" fill="#78350F" fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
              PROTECT
            </text>

            <text x={280} y={422} textAnchor="middle" fill="#92400E" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              الراعي: يوقّع الميثاق ويموّل ويحمي المشروع سياسياً
            </text>
          </g>

          <line x1={590} y1={45} x2={590} y2={380} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="8,6" />

          {/* ================= RIGHT: PM CONDUCTOR LEADING TEAM EXECUTION ================= */}
          <g opacity={rightEnter}>
            <CartoonCharacter x={895} y={165} scale={1.05} role="pm" mood="focused" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={895} y={45} w={185} text="ننفّذ الخطة بتكامل!" color="#064E3B" bg="#ECFDF5" />

            {/* 3 Team Specialists */}
            <CartoonCharacter x={715} y={310} scale={0.9} role="worker" mood="happy" facing="right" holding="wrench" />
            <CartoonCharacter x={895} y={310} scale={0.9} role="dev" mood="happy" facing="right" holding="tablet" />
            <CartoonCharacter x={1075} y={310} scale={0.9} role="worker" mood="focused" facing="left" holding="clipboard" />

            <line x1={865} y1={225} x2={715} y2={250} stroke={PMP_THEME.emerald} strokeWidth={2.5} strokeDasharray="5,4" />
            <line x1={895} y1={230} x2={895} y2={250} stroke={PMP_THEME.emerald} strokeWidth={2.5} strokeDasharray="5,4" />
            <line x1={925} y1={225} x2={1075} y2={250} stroke={PMP_THEME.emerald} strokeWidth={2.5} strokeDasharray="5,4" />

            <text x={895} y={422} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              مدير المشروع: يدير التكامل والفريق والمهام اليومية
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
