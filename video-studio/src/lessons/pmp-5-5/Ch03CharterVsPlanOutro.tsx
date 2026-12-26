import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03CharterVsPlanOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const ctaEnter = spring({ frame: frame - 35, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="الميثاق مقابل خطة إدارة المشروع — وتطبيقك العملي"
      statusLabel="GOVERNANCE & CTA"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 5.5 // 03 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={60} y1={345} x2={1140} y2={345} stroke="#334155" strokeWidth={4} />

          {/* Left: Sponsor owns Charter */}
          <g opacity={enter}>
            <CartoonCharacter x={320} y={278} scale={0.98} role="sponsor" mood="happy" facing="right" holding="key" />
            <CartoonSpeechBubble x={320} y={115} w={260} text="الميثاق (Charter): صلاحية الراعي!" color="#92400E" bg="#FEF3C7" />
          </g>

          {/* Right: PM owns Integrated Plan */}
          <g opacity={enter}>
            <CartoonCharacter x={870} y={278} scale={0.98} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={870} y={115} w={275} text="خطة المشروع (Plan): توحيد كل الخطوط!" color="#065F46" bg="#D1FAE5" />
          </g>

          {/* Platform CTA */}
          <g opacity={ctaEnter}>
            <rect x={280} y={372} width={640} height={66} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text
              x={600}
              y={401}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize={18}
              fontWeight={900}
              fontFamily={IBM_ARABIC}
              style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
            >
              جرّب باني خطة المشروع وكويز الدرس 5.5 مجاناً الآن:
            </text>
            <text x={600} y={426} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              academy.gridfix.net
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
