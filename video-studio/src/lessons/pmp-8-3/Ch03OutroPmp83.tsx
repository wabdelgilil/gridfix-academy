import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03OutroPmp83: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="تطبيق عملي: نموذج الدروس المستفادة وكويز 8.3"
      statusLabel="PRACTICE & QUIZ"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 8.3 // 03 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={60} y1={345} x2={1140} y2={345} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={600} y={278} scale={1.04} role="pm" mood="happy" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={600} y={108} w={340} text="حوّل الدروس لقواعد عملية في الحوكمة!" color="#065F46" bg="#D1FAE5" />
            <rect x={280} y={372} width={640} height={66} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={600} y={401} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              جرّب نموذج الدروس المستفادة وكويز الدرس 8.3 مجاناً:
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
