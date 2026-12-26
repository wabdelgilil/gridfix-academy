import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03WorkedVelocityDrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="مثال محسوب: السرعة الحقيقية 5 نقاط/يوم لا 10 بسبب +20 نقطة غير معتمدة!" statusLabel="TRUE VELOCITY" statusColor={PMP_THEME.gold} sheetLabel="PMP 10.5 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={180} y={295} bob={bob} scale={0.96} role="pm" mood="focused" facing="right" holding="tablet" />
          <CartoonSpeechBubble x={185} y={125} w={230} text="70 نقطة متبقية بدل 50!" color="#991B1B" bg="#FEE2E2" />
          <g opacity={enter}>
            <rect x={360} y={105} width={760} height={195} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={740} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>DAY 5: 100 → 120 PTS (+20 UNAPPROVED)</text>
            <text x={740} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>المتوقع المتبقي 50 نقطة، لكن الفعلي 70 نقطة</text>
            <text x={740} y={245} textAnchor="middle" fill="#FCA5A5" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>Burnup يكشف الحقيقة: السرعة الصافية 5 نقاط/يوم فقط!</text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            مخطط التراجع (Burndown) وحده يخفي زحف النطاق؛ اقرأه دائماً مع Burnup
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
