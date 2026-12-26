import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04OutroPmp55: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.08) * 2;

  return (
    <ExecutiveBoardFrame
      title="قاعدة الامتحان في 2026: الميثاق للراعي، والتكامل يحمي القيمة"
      statusLabel="GOVERNANCE & CTA"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 5.5 // 05 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <rect x={60} y={32} width={1080} height={315} rx={16} fill="#0F172A" stroke="#1E293B" strokeWidth={3} />
          <line x1={60} y1={345} x2={1140} y2={345} stroke="#334155" strokeWidth={4} />

          <g opacity={enter}>
            {/* Charter Seal Pedestal */}
            <rect x={235} y={295} width={170} height={50} rx={8} fill="#1E293B" stroke={PMP_THEME.gold} strokeWidth={2} />
            <CartoonCharacter x={320} y={258} bob={bob} scale={0.98} role="sponsor" mood="happy" facing="right" holding="key" />
            <CartoonSpeechBubble x={320} y={100} w={265} text="الميثاق (Charter): صلاحية الراعي!" color="#92400E" bg="#FEF3C7" />

            {/* Golden Connection Bridge */}
            <line x1={430} y1={240} x2={760} y2={240} stroke={PMP_THEME.gold} strokeWidth={4} strokeDasharray="10,6" />

            {/* Unified Plan Pedestal */}
            <rect x={785} y={295} width={170} height={50} rx={8} fill="#1E293B" stroke={PMP_THEME.emerald} strokeWidth={2} />
            <CartoonCharacter x={870} y={258} bob={bob} scale={0.98} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={870} y={100} w={280} text="التكامل (Integration): قرار مدير المشروع!" color="#065F46" bg="#D1FAE5" />

            <rect x={280} y={372} width={640} height={66} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={600} y={401} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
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
