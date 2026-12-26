import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01TimeboxRescue: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const left = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const right = spring({ frame: frame - 42, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame title="Scrum Timebox: إنقاذ 5 ساعات في السبرنت بتقنين الـ Stand-up" statusLabel="SCRUM TIMEBOX" statusColor={PMP_THEME.gold} sheetLabel="PMP 10.2 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <line x1={595} y1={45} x2={595} y2={365} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />
          <g opacity={left}>
            <text x={295} y={48} textAnchor="middle" fill="#FCA5A5" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>وقفة 45 دقيقة (3.75 ساعة/أسبوع)</text>
            <CartoonCharacter x={295} y={298} scale={0.94} role="dev" mood="worried" facing="right" holding="none" />
            <CartoonSpeechBubble x={295} y={132} w={235} text="نناقش تفاصيل التصميم في الوقفة!" color="#991B1B" bg="#FEE2E2" />
          </g>
          <g opacity={right}>
            <text x={900} y={48} textAnchor="middle" fill="#A7F3D0" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>Timebox 15 دقيقة = وفر 5 ساعات/سبرنت</text>
            <CartoonCharacter x={900} y={298} scale={0.96} role="pm" mood="happy" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={900} y={132} w={245} text="15 دقيقة وقفة + جلسة تقنية منفصلة!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الحدث الذي لا ينتهي في وقته يحتاج تحسين المحتوى لا تمديد الـ Timebox!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
